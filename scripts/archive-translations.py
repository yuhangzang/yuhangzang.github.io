"""After npm run build, write a local review copy. Never uploads or assigns a DOI."""
from pathlib import Path
import hashlib
import json
import re
import sys
import zipfile

root = Path(__file__).resolve().parents[1]
site = root / "public"
meta = json.loads((root / "data/translation_meta.json").read_text())
edition = meta["research"]
output = Path(sys.argv[1]) / f"translations-{edition['version']}.zip"
files = {}


def collect(name, data):
    files[name] = data.encode() if isinstance(data, str) else data


for url, page in meta["pages"].items():
    folder = url.strip("/")
    if page["kind"] == "study":
        html = (site / folder / "index.html").read_text()
        article = re.search(r"<article data-study[^>]*>.*?</article>", html, re.S)[0]
        collect("research/" + page["slug"] + ".html",
                '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>' +
                page["title"] + '</title><base href="' + page["csl"]["URL"] +
                '"><style>body{max-width:44em;margin:3em auto;padding:1em;line-height:1.8}'
                'td,th{padding:.3em;border-bottom:1px solid #aaa}a{color:#185786}</style>' +
                article + "</html>")
    elif page["kind"] != "work":
        parts = ["", "copyright/", "toc/"] if page["kind"] == "volume" else [""]
        for part in parts:
            name = folder + "/" + part + "index.md"
            text = (site / name).read_text()
            prefix = "../" * (name.count("/"))
            text = re.sub(r'(?<=\()(?:(?:https://yuhangzang.github.io)?/imgs/translation/)',
                          prefix + "imgs/translation/", text)
            text = re.sub(r'(\]\(|(?:src|href)=")/(?!/)', r'\1https://yuhangzang.github.io/', text)
            collect(name, text)

for folder in ["data/translations", "imgs/translation"]:
    for file in (site / folder).rglob("*"):
        if file.is_file() and not file.name.startswith("."):
            collect(file.relative_to(site).as_posix(), file.read_bytes())
for filename in ["translations.json", "translation_research.json"]:
    collect("metadata/" + filename, (root / "data" / filename).read_bytes())
collect("README.txt", f"""译丛校勘记 · 中文译丛
{meta['zh']}（{meta['en']}）译注。{meta['orcid']}
v{edition['version']} · {edition['date']}
research 收录译丛校勘记，zh/translations 收录各卷正文与版权说明。
正文中的导航、参考文献和交互演示链接指向在线页面。各卷使用条件见各自的 copyright/index.md。
""")
collect("SHA256SUMS", "".join(f"{hashlib.sha256(files[n]).hexdigest()}  {n}\n" for n in sorted(files)))
with zipfile.ZipFile(output, "x") as z:
    for name, body in sorted(files.items()):
        z.writestr(zipfile.ZipInfo(name), body, compress_type=zipfile.ZIP_DEFLATED)
print(output)
