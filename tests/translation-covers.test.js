import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { renderCover } from '../scripts/translation-covers.mjs';

const { books, threads } = JSON.parse(await readFile(new URL('../data/translations.json', import.meta.url), 'utf8'));

test('Catalogue covers match their plates, book titles and series', async () => {
    for (const book of books) {
        const file = new URL('../static' + book.cover, import.meta.url);
        const svg = await readFile(file, 'utf8');
        const theme = threads.find(t => t.id === book.thread);
        assert.equal(svg, renderCover(book.id), 'Run node scripts/translation-covers.mjs for ' + book.id);
        assert.ok(svg.includes('《' + book.zh.title + '》') && svg.includes('>' + theme.zh.title + '<'), book.id);
        assert.ok(svg.includes('>' + book.originalYear) && svg.includes('viewBox="0 0 1280 720"'), book.id);
        assert.doesNotMatch(svg, /<(image|script|foreignObject)\b/, book.id);
    }
});
