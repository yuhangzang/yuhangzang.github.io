// Hugo emits HTML aliases only. Old Markdown clients, RSS readers, citation
// links, and cover embeds request these files directly, so serve the canonical
// bytes at the old paths too.
import assert from 'node:assert/strict';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';

function mirror(src, dst) {
    assert(existsSync(src), 'Missing canonical asset ' + src);
    mkdirSync(dirname(dst), { recursive: true });
    copyFileSync(src, dst);
}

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
            mirror(join('public', target, name), join(dirname(alias), name));
        }
    }
}

// Legacy non-HTML endpoints for formalization & simulations moved to /blog/math/.
for (const root of ['public', 'public/zh']) {
    for (const oldSection of ['translations/formalization', 'translations/simulations']) {
        for (const name of ['index.md', 'index.xml']) {
            mirror(join(root, 'blog/math', name), join(root, oldSection, name));
        }
    }
    mirror(join(root, 'blog/math/kempe-1877/index.md'), join(root, 'translations/formalization/kempe-1877/index.md'));
    mirror(join(root, 'blog/math/kruppa-1913/index.md'), join(root, 'translations/simulations/kruppa-1913/index.md'));
}

// Legacy citation export files (.bib, .ris, .json) for moved study pages.
for (const [oldBase, newBase] of [
    ['formal-kempe-1877', 'math-kempe-1877'],
    ['en-formal-kempe-1877', 'en-math-kempe-1877'],
    ['sim-kruppa-1913', 'math-kruppa-1913'],
    ['en-sim-kruppa-1913', 'en-math-kruppa-1913'],
]) {
    for (const ext of ['bib', 'ris', 'json']) {
        mirror(join('public/data/translations', `${newBase}.${ext}`), join('public/data/translations', `${oldBase}.${ext}`));
    }
}

// Legacy series cover SVGs for moved formalization & simulations sections.
for (const oldSection of ['formalization', 'simulations']) {
    for (const name of ['cover.svg', 'cover-en.svg']) {
        mirror(join('public/imgs/translation/math', name), join('public/imgs/translation', oldSection, name));
    }
}
