import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SCHOLAR_URL = 'https://raw.githubusercontent.com/yuhangzang/asset/refs/heads/google-scholar/gs_data.json';

export function formatCount(count) {
    const n = Number(count);
    if (!Number.isFinite(n) || n < 0) return '';
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
    return String(Math.round(n));
}

async function fetchJSON(url, headers = {}, timeoutMs = 10000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, {
            headers: { 'User-Agent': 'yuhangzang-academic-site/1.0', ...headers },
            signal: controller.signal
        });
        if (!res.ok) {
            const err = new Error(`HTTP ${res.status} for ${url}`);
            err.status = res.status;
            throw err;
        }
        return await res.json();
    } finally {
        clearTimeout(timer);
    }
}

async function mapPool(items, concurrency, worker) {
    const results = new Array(items.length);
    let idx = 0;
    const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
        while (idx < items.length) {
            const cur = idx++;
            results[cur] = await worker(items[cur], cur);
        }
    });
    await Promise.all(runners);
    return results;
}

function parseShieldsCount(raw) {
    const m = String(raw ?? '').trim().replaceAll(',', '').match(/^([\d.]+)\s*([km]?)$/i);
    if (!m) return null;
    const mult = { k: 1_000, m: 1_000_000 }[m[2].toLowerCase()] || 1;
    const val = Math.round(Number(m[1]) * mult);
    return Number.isFinite(val) ? val : null;
}

export async function refreshMetricsSnapshot(rootDir = process.cwd(), { bestEffort = false } = {}) {
    const profile = JSON.parse(await readFile(path.join(rootDir, 'data/profile.json'), 'utf8'));
    const pubData = JSON.parse(await readFile(path.join(rootDir, 'data/publications.json'), 'utf8'));
    const snapshotPath = path.join(rootDir, 'data/metrics_snapshot.json');

    let prev = { github: {}, hf: {}, scholar: { totalCitations: null, hIndex: null, papers: {} } };
    try {
        prev = JSON.parse(await readFile(snapshotPath, 'utf8'));
    } catch {}

    const ghToken = process.env.GITHUB_TOKEN || '';
    let ghRateLimited = false;

    const repoSet = new Set();
    const ossCodeRepos = [];
    for (const r of profile.openSource?.code?.repos || []) {
        if (r.repo) {
            repoSet.add(r.repo);
            ossCodeRepos.push(r.repo);
        }
    }
    for (const p of pubData.papers || []) {
        for (const l of p.links || []) {
            if (l.type === 'code' && l.repository) repoSet.add(l.repository);
        }
    }

    const hfSections = { models: [], datasets: [], benchmarks: [] };
    const hfMap = new Map();
    for (const sec of ['models', 'datasets', 'benchmarks']) {
        for (const item of profile.openSource?.[sec]?.assets || []) {
            const key = `${item.hfType}:${item.hfId}`;
            hfSections[sec].push(key);
            if (!hfMap.has(key)) hfMap.set(key, { hfType: item.hfType, hfId: item.hfId });
        }
    }

    async function fetchRepoStars(repo) {
        if (!ghRateLimited) {
            try {
                const headers = ghToken
                    ? { Authorization: `Bearer ${ghToken}`, Accept: 'application/vnd.github+json' }
                    : { Accept: 'application/vnd.github+json' };
                const data = await fetchJSON(`https://api.github.com/repos/${repo}`, headers);
                if (Number.isFinite(data.stargazers_count)) return data.stargazers_count;
            } catch (err) {
                if (err?.status === 403 || err?.status === 429) ghRateLimited = true;
            }
        }
        try {
            const data = await fetchJSON(`https://img.shields.io/github/stars/${repo}.json`);
            const parsed = parseShieldsCount(data.value);
            if (parsed !== null) return parsed;
        } catch {}
        return prev.github?.[repo]?.stars ?? null;
    }

    async function fetchHF({ hfType, hfId }) {
        const key = `${hfType}:${hfId}`;
        try {
            if (hfType === 'collection') {
                const data = await fetchJSON(`https://huggingface.co/api/collections/${hfId}`);
                const items = Array.isArray(data.items) ? data.items : [];
                const downloads = items.reduce((s, it) => s + (Number(it.downloads) || 0), 0);
                const likes = Number.isFinite(Number(data.upvotes))
                    ? Number(data.upvotes)
                    : items.reduce((s, it) => s + (Number(it.likes) || 0), 0);
                return { downloads, likes };
            }
            const endpoint = hfType === 'dataset' ? 'datasets' : 'models';
            const data = await fetchJSON(
                `https://huggingface.co/api/${endpoint}/${hfId}?expand[]=downloads&expand[]=downloadsAllTime&expand[]=likes`
            );
            const downloads = Number.isFinite(Number(data.downloadsAllTime))
                ? Number(data.downloadsAllTime)
                : Number.isFinite(Number(data.downloads)) ? Number(data.downloads) : null;
            const likes = Number.isFinite(Number(data.likes)) ? Number(data.likes) : null;
            if (downloads !== null || likes !== null) return { downloads, likes };
        } catch {}
        const fallback = prev.hf?.[key];
        return fallback ? { downloads: fallback.downloads, likes: fallback.likes } : null;
    }

    const repos = [...repoSet];
    const hfEntries = [...hfMap.entries()];

    const [repoResults, hfResults, scholarData] = await Promise.all([
        mapPool(repos, ghToken ? 10 : 6, async repo => [repo, await fetchRepoStars(repo)]),
        mapPool(hfEntries, 8, async ([key, spec]) => [key, await fetchHF(spec)]),
        fetchJSON(SCHOLAR_URL).catch(() => null)
    ]);

    const github = {};
    for (const [repo, stars] of repoResults) {
        if (Number.isFinite(stars)) {
            github[repo] = { stars, formatted: formatCount(stars) };
        }
    }

    const hf = {};
    for (const [key, res] of hfResults) {
        if (res && (Number.isFinite(res.downloads) || Number.isFinite(res.likes))) {
            hf[key] = {
                downloads: res.downloads ?? 0,
                downloadsFormatted: formatCount(res.downloads ?? 0),
                likes: res.likes ?? 0,
                likesFormatted: formatCount(res.likes ?? 0)
            };
        }
    }

    let scholar = prev.scholar || { totalCitations: null, totalFormatted: '', hIndex: null, papers: {} };
    if (scholarData && Array.isArray(scholarData.publications)) {
        const papers = {};
        for (const pub of scholarData.publications) {
            if (pub.key && Number.isFinite(Number(pub.citations))) {
                const c = Number(pub.citations);
                papers[pub.key] = { citations: c, formatted: formatCount(c) };
            }
        }
        const total = Number.isFinite(Number(scholarData.total_citations))
            ? Number(scholarData.total_citations)
            : scholarData.publications.reduce((s, p) => s + (Number(p.citations) || 0), 0);
        const hIndex = Number.isFinite(Number(scholarData.h_index)) ? Number(scholarData.h_index) : null;
        scholar = {
            totalCitations: total,
            totalFormatted: total > 0 ? `${formatCount(total)}+` : '',
            hIndex,
            hIndexFormatted: hIndex !== null ? `h-index ${hIndex}` : '',
            papers
        };
    }

    const codeStars = ossCodeRepos.reduce((s, r) => s + (github[r]?.stars || 0), 0);
    const sumSectionDL = sec => hfSections[sec].reduce((s, k) => s + (hf[k]?.downloads || 0), 0);
    const modelsDL = sumSectionDL('models');
    const datasetsDL = sumSectionDL('datasets');
    const benchmarksDL = sumSectionDL('benchmarks');

    const summary = {
        codeStars,
        codeStarsFormatted: codeStars > 0 ? formatCount(codeStars) : '',
        modelsDownloads: modelsDL,
        modelsDownloadsFormatted: modelsDL > 0 ? formatCount(modelsDL) : '',
        datasetsDownloads: datasetsDL,
        datasetsDownloadsFormatted: datasetsDL > 0 ? formatCount(datasetsDL) : '',
        benchmarksDownloads: benchmarksDL,
        benchmarksDownloadsFormatted: benchmarksDL > 0 ? formatCount(benchmarksDL) : ''
    };

    const snapshot = {
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        summary,
        scholar,
        github,
        hf
    };

    if (!bestEffort && (Object.keys(github).length === 0 || Object.keys(hf).length === 0)) {
        throw new Error('Metrics snapshot returned empty GitHub or Hugging Face sets');
    }

    await writeFile(snapshotPath, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
    console.log(
        `Saved metrics_snapshot.json: ${Object.keys(github).length}/${repos.length} GitHub repos `
        + `(${summary.codeStarsFormatted}+ stars), ${Object.keys(hf).length}/${hfEntries.length} HF assets, `
        + `Scholar=${scholar.totalFormatted} (${scholar.hIndexFormatted})`
    );
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const bestEffort = process.argv.includes('--best-effort');
    try {
        await refreshMetricsSnapshot(process.cwd(), { bestEffort });
    } catch (err) {
        if (bestEffort) {
            console.warn(`Warning: fetch-metrics best-effort fallback: ${err.message}`);
            process.exit(0);
        }
        throw err;
    }
}
