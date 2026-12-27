// Copies the declarations that the Math & Proofs pages (/blog/math/) show with
// {{< source-code >}} from the companion repositories into data/companion_code.json.
// Run `npm run sync:code` after a companion repository changes.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const pages = {
    'kempe-1877': {
        path: 'blog/math', repo: 'yuhangzang/classics-lean4', language: 'lean4', dir: 'ClassicsLean4/Kempe1877/',
        files: ['Statements.lean', 'Main.lean', 'Examples.lean', 'Trisector.lean']
    },
    'kruppa-1913': {
        path: 'blog/math', repo: 'yuhangzang/classics-sim', language: 'python', dir: '',
        files: ['equations.py', 'sextics.py', 'essential.py'].map(f => 'classics_sim/kruppa1913/' + f)
            .concat('tests/test_kruppa1913.py', 'tests/test_kruppa1913_equations.py')
    },
    'kruppa-demazure': {
        path: 'blog/math', repo: 'yuhangzang/classics-lean4', language: 'lean4', dir: 'ClassicsLean4/KruppaDemazure/',
        files: ['Statements.lean', 'Main.lean', 'Equations.lean', 'Tangency.lean', 'GramBridge.lean',
            'Examples.lean', 'Decic1990.lean', 'LowerBound.lean', 'UpperBound.lean']
    }
};

async function get(url) {
    const res = await fetch(url, { headers: { 'User-Agent': 'yuhangzang-academic-site/1.0' } });
    assert(res.ok, `HTTP ${res.status} for ${url}`);
    return res;
}

/** Names used by the shortcode in one page. */
export function usedNames(markdown) {
    return [...markdown.matchAll(/\{\{< source-code ([^>]*)>\}\}/g)]
        .flatMap(m => [...m[1].matchAll(/"([^"]*)"/g)].flatMap(a => a[1].split(' ')));
}

/** One declaration: from its first line (decorators included) to the next line at the same indent. */
export function extract(source, name) {
    const lines = source.split('\n');
    const head = new RegExp(`^( *)(?:noncomputable |private )*(?:structure|def|theorem|lemma|abbrev|class) ${name}(?![\\w'.])`);
    const found = lines.findIndex(line => head.test(line));
    if (found < 0) return null;
    const indent = lines[found].match(head)[1];
    let end = found + 1;
    while (end < lines.length && (!lines[end].trim() || lines[end].startsWith(indent + ' ') || lines[end].startsWith(indent + ')'))) end++;
    while (!lines[end - 1].trim()) end--;
    let start = found;
    while (start && lines[start - 1].startsWith(indent + '@')) start--;
    return { start: start + 1, end, code: lines.slice(start, end).map(l => l.slice(indent.length)).join('\n') };
}

if (import.meta.main) {
    const data = {};
    for (const [slug, { path: dirPath, repo, language, dir, files }] of Object.entries(pages)) {
        const names = new Set();
        for (const lang of ['zh', 'en']) {
            usedNames(await readFile(`content/${lang}/${dirPath}/${slug}.md`, 'utf8')).forEach(n => names.add(n));
        }
        const localRoot = repo === 'yuhangzang/classics-lean4' ? process.env.LOCAL_CLASSICS_LEAN4 : '';
        if (localRoot && execFileSync('git', ['-C', localRoot, 'status', '--porcelain'], { encoding: 'utf8' }).trim()) {
            console.warn(`warning: ${localRoot} has uncommitted changes; commit/push classics-lean4 and re-run without LOCAL_CLASSICS_LEAN4 before publishing`);
        }
        const sha = localRoot
            ? execFileSync('git', ['-C', localRoot, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
            : (await (await get(`https://api.github.com/repos/${repo}/commits/main`)).json()).sha;
        const sources = await Promise.all(files.map(async file =>
            [dir + file, localRoot
                ? await readFile(join(localRoot, dir + file), 'utf8')
                : await (await get(`https://raw.githubusercontent.com/${repo}/${sha}/${dir}${file}`)).text()]));
        const items = {};
        for (const name of names) {
            const hits = sources.flatMap(([path, text]) => { const hit = extract(text, name); return hit ? [{ path, ...hit }] : []; });
            assert.equal(hits.length, 1, `${slug}: ${name} is declared ${hits.length} times`);
            items[name] = hits[0];
        }
        data[slug] = { repo, commit: sha, language, items };
        console.log(`${slug}: ${names.size} declarations at ${sha.slice(0, 7)}`);
    }
    await writeFile('data/companion_code.json', JSON.stringify(data, null, 2) + '\n');
}
