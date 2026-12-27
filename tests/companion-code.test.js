import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { extract, usedNames } from '../scripts/sync-companion-code.mjs';

const data = JSON.parse(readFileSync('data/companion_code.json', 'utf8'));
const pages = { 'kempe-1877': 'blog/math', 'kruppa-1913': 'blog/math', 'kruppa-demazure': 'blog/math' };

test('both languages show the same declarations, and the synced data holds exactly those', () => {
    assert.deepEqual(Object.keys(data).sort(), Object.keys(pages).sort());
    for (const [slug, dirPath] of Object.entries(pages)) {
        const [zh, en] = ['zh', 'en'].map(l => readFileSync(`content/${l}/${dirPath}/${slug}.md`, 'utf8'));
        assert.deepEqual(usedNames(zh), usedNames(en));
        assert.deepEqual(Object.keys(data[slug].items).sort(), [...new Set(usedNames(zh))].sort());
    }
});

test('extract takes one whole declaration', () => {
    const python = '@mark("a")\ndef f(x):\n    y = 1\n\n    return y\n\n\ndef f2(x):\n    return 2\n';
    assert.deepEqual(extract(python, 'f'), { start: 1, end: 5, code: '@mark("a")\ndef f(x):\n    y = 1\n\n    return y' });
    assert.equal(extract('class A:\n    def g(self):\n        return 1\n\n    def h(self):\n        pass\n', 'g').code, 'def g(self):\n    return 1');
    const lean = "/-- O' -/\ndef O' : Nat := 1\ndef O : Nat :=\n  2\n\nprivate lemma O.x : True := trivial\n";
    assert.deepEqual(extract(lean, 'O'), { start: 3, end: 4, code: 'def O : Nat :=\n  2' });
    assert.equal(extract(lean, 'P'), null);
});
