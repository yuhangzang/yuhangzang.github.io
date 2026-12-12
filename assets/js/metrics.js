// Shared by the Hugo bundle and the Node snapshot job. Transport and credentials
// stay with the caller. Missing counters must never replace a known value with 0.
export const SCHOLAR_URL = 'https://raw.githubusercontent.com/yuhangzang/asset/refs/heads/google-scholar/gs_data.json';

export function formatCount(n) {
    if (!Number.isFinite(n) || n < 0) return '';
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
    return String(Math.round(n));
}

function counter(value) {
    return Number.isFinite(value) && value >= 0 ? value : null;
}

export function githubClient(request) {
    let limited = false;
    return async repo => {
        if (!limited) {
            try {
                const data = await request(`https://api.github.com/repos/${repo}`);
                const count = counter(data.stargazers_count);
                if (count !== null) return count;
            } catch (error) {
                if ([403, 429].includes(error?.status)) limited = true;
            }
        }
        const data = await request(`https://img.shields.io/github/stars/${repo}.json`);
        const match = String(data.value).trim().replaceAll(',', '').match(/^(\d+(?:\.\d+)?)\s*([km]?)$/i);
        if (!match) throw new Error('Invalid GitHub badge');
        const scale = { k: 1000, m: 1000000 }[match[2].toLowerCase()] || 1;
        return Math.round(Number(match[1]) * scale);
    };
}

export async function hfMetrics(type, id, request) {
    if (type === 'collection') {
        const data = await request(`https://huggingface.co/api/collections/${id}`);
        if (!Array.isArray(data.items)) throw new Error('Invalid collection');
        const sum = key => data.items.every(item => counter(item[key]) !== null)
            ? data.items.reduce((total, item) => total + item[key], 0) : null;
        return { downloads: sum('downloads'), likes: counter(data.upvotes) ?? sum('likes') };
    }
    const endpoint = type === 'dataset' ? 'datasets' : 'models';
    const data = await request(`https://huggingface.co/api/${endpoint}/${id}?expand[]=downloads&expand[]=downloadsAllTime&expand[]=likes`);
    return {
        downloads: counter(data.downloadsAllTime) ?? counter(data.downloads),
        likes: counter(data.likes)
    };
}
