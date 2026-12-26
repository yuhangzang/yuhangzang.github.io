import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { renderCover, renderCoverEn } from '../scripts/translation-covers.mjs';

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
        if (book.enCover) {
            const enFile = new URL('../static' + book.enCover, import.meta.url);
            const enSvg = await readFile(enFile, 'utf8');
            assert.equal(enSvg, renderCoverEn(book.id), 'Run node scripts/translation-covers.mjs for en ' + book.id);
            assert.ok(enSvg.includes(theme.en.title) && enSvg.includes('viewBox="0 0 1280 720"'), book.id + ' en');
            assert.doesNotMatch(enSvg, /<(image|script|foreignObject)\b/, book.id + ' en');
        }
    }
});
