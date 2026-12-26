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
origin = meta["siteURL"]
output = Path(sys.argv[1]) / f"translations-{edition['version']}.zip"
files = {}


def collect(name, data):
    files[name] = data.encode() if isinstance(data, str) else data


for url, page in meta["pages"].items():
    folder = url.strip("/")
    if page["kind"] != "work":
        parts = ["", "copyright/", "toc/"] if page["kind"] == "volume" else [""]
        for part in parts:
            name = folder + "/" + part + "index.md"
            text = (site / name).read_text()
            prefix = "../" * (name.count("/"))
            # Covers use HTML img tags, while chapter illustrations use Markdown.
            text = re.sub(rf"""(\]\(|\bsrc=["'])(?:{re.escape(origin)})?/imgs/translation/""",
                          r'\1' + prefix + "imgs/translation/", text)
            text = re.sub(r'(\]\(|(?:src|href)=")/(?!/)', r'\1' + origin + '/', text)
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
zh/translations 与 translations 分别收录中文、英文各卷正文与版权说明，其下 notes、formalization、simulations 收录校勘记、定理形式化与算法复现。
正文中的导航、参考文献和交互演示链接指向在线页面。各卷使用条件见各自的 copyright/index.md。
""")
collect("SHA256SUMS", "".join(f"{hashlib.sha256(files[n]).hexdigest()}  {n}\n" for n in sorted(files)))
with zipfile.ZipFile(output, "x") as z:
    for name, body in sorted(files.items()):
        z.writestr(zipfile.ZipInfo(name), body, compress_type=zipfile.ZIP_DEFLATED)
print(output)
