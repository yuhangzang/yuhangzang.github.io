// Hugo emits HTML aliases only. Old Markdown clients and RSS readers request
// these files directly, so serve the canonical bytes at the old paths too.
import assert from 'node:assert/strict';
import { copyFileSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';

const { books } = JSON.parse(readFileSync('data/translations.json', 'utf8'));
for (const book of books) {
    const legacy = join('public/zh/translation', book.id);
    if (!existsSync(legacy)) continue; // Books added after the move have no legacy URLs.
    for (const file of readdirSync(legacy, { recursive: true })) {
        if (basename(file) !== 'index.html') continue;
        const alias = join(legacy, file);
        // layouts/alias.html is the source of truth for renamed chapters.
        const canonical = readFileSync(alias, 'utf8').match(/<link rel="?canonical"? href="?([^">\s]+)/);
        assert(canonical, 'Missing canonical URL in ' + alias);
        const target = new URL(canonical[1]).pathname;
        assert(target.startsWith(book.url), 'Unexpected book URL in ' + alias);
        for (const name of target === book.url ? ['index.md', 'index.xml'] : ['index.md']) {
            copyFileSync(join('public', target, name), join(dirname(alias), name));
        }
    }
}
