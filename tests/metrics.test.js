import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCount, githubClient, hfMetrics } from '../assets/js/metrics.js';

test('GitHub falls back after throttling, rejects invalid counters, and respects zero', async () => {
    const requests = [];
    const stars = githubClient(async url => {
        requests.push(url);
        if (url.startsWith('https://api.github.com')) throw Object.assign(new Error('Rate limit'), { status: 429 });
        return { value: url.includes('missing') ? 'unavailable' : '1.2k' };
    });
    assert.equal(await stars('example/one'), 1200);
    await assert.rejects(stars('example/missing'));
    assert.equal(requests.length, 3);
    assert.equal(await githubClient(async () => ({ stargazers_count: 0 }))('example/zero'), 0);
    assert.equal(formatCount(null), '');
    assert.equal(formatCount(0), '0');
});

test('Hugging Face handles absent counters separately and prefers lifetime downloads', async () => {
    assert.deepEqual(await hfMetrics('model', 'example/m', async () =>
        ({ downloadsAllTime: 0, downloads: 42 })), { downloads: 0, likes: null });
    assert.deepEqual(await hfMetrics('dataset', 'example/d', async () =>
        ({ downloadsAllTime: null, downloads: 12, likes: 3 })), { downloads: 12, likes: 3 });
    assert.deepEqual(await hfMetrics('collection', 'example/c', async () =>
        ({ items: [{ downloads: 15, likes: 5 }, { likes: 7 }] })), { downloads: null, likes: 12 });
});
