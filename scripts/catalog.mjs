import assert from 'node:assert/strict';

const aliases = [
    [/reward/i, '奖励'],
    [/reward model/i, '奖励模型'],
    [/reinforcement|GRPO|RLHF/i, '强化学习 后训练'],
    [/fine[- ]?tun/i, '微调'],
    [/agent/i, '智能体'],
    [/(?:multimodal|vision.language|vlm) agent/i, '多模态智能体'],
    [/tool use|tool calling/i, '工具调用'],
    [/multimodal|multi-modal/i, '多模态'],
    [/vision[- ]language/i, '视觉语言 视觉-语言'],
    [/video/i, '视频'],
    [/reasoning/i, '推理'],
    [/segmentation/i, '分割'],
    [/detection/i, '目标检测'],
    [/open.vocabulary/i, '开放词汇'],
    [/long.tail/i, '长尾'],
    [/benchmark|evaluation/i, '评测 基准'],
    [/diffusion/i, '扩散模型'],
    [/generation/i, '生成'],
    [/pre[- ]?train/i, '预训练']
];

export function paperKeywords(paper, zh) {
    const terms = [paper.shortName, paper.title, paper.publication.citationText,
        paper.publication.venueGroup, ...paper.topics, ...(paper.keywords || []),
        paper.identifiers.arxiv, paper.identifiers.doi];
    const english = terms.join(' ');
    return [...terms, ...paper.authors.map(a => a.name), '臧宇航',
        ...paper.topics.map(t => zh.topics[t]), zh.takeaways[paper.id],
        ...aliases.filter(([pattern]) => pattern.test(english)).map(([, label]) => label)
    ].filter(Boolean);
}

// Attribute the linked paper, never infer a role on the project from author order.
function byline(paper, name) {
    const author = paper.authors.find(a => a.name === name);
    assert(author, 'Missing author on ' + paper.id);
    if (author.corresponding) return { en: 'Corresponding author', zh: '通讯作者' };
    if (author.equalContribution) return { en: 'Equal contribution', zh: '共同贡献' };
    if (author === paper.authors[0]) return { en: 'First author', zh: '第一作者' };
    return { en: 'Co-author', zh: '共同作者' };
}

export function buildCatalog(oss, { papers, author }, meta) {
    const sections = {};
    const repos = new Map();
    const anchors = new Set();
    for (const section of ['code', 'models', 'datasets', 'benchmarks']) {
        sections[section] = (oss[section].repos || oss[section].assets).map(item => {
            const parent = repos.get(item.relatedRepo);
            if (item.relatedRepo) assert(parent, 'Unknown repository ' + item.relatedRepo);
            const area = item.area || parent?.area;
            assert(oss.areas[area], 'Unknown research area for ' + item.label);
            const anchor = section + '-' + (item.repo || item.hfId).toLowerCase().replace(/[^a-z0-9]+/g, '-');
            assert(!anchors.has(anchor), 'Duplicate project anchor ' + anchor);
            anchors.add(anchor);
            const linked = papers.filter(p => p.links.some(l => l.url.toLowerCase() === item.url.toLowerCase()));
            const card = {
                ...item, anchor, area, resources: [],
                papers: linked.map(p => ({
                    label: p.shortName || p.title, url: meta[p.id].htmlPath, urlZh: meta[p.id].htmlPathZh, role: byline(p, author.name)
                }))
            };
            if (item.repo) repos.set(item.repo, card);
            if (parent) {
                parent.resources.push({ label: item.label, url: item.url, section });
                card.code = { label: parent.label, url: parent.url };
            }
            return card;
        });
    }
    const featured = repos.get(oss.featuredRepo);
    assert(featured?.projectPage, 'Featured project needs a project page');
    const priority = card => card === featured || card.relatedRepo === featured.repo ? 0 : 1;
    for (const cards of Object.values(sections)) cards.sort((a, b) => priority(a) - priority(b));
    return sections;
}

// JSON-backed landing pages have no Markdown body. Index their actual content in
// both languages. Each index points to the paper pages of its own language.
export function searchIndex(lang, { papers, posts, books = [], catalog, meta, profile }) {
    const zh = lang === 'zh';
    const prefix = zh ? '/zh/' : '/';
    const docs = [];
    const add = (root, ref, title, excerpt, keywords, body = '') => {
        docs.push({ root, section: root, type: root, ref, title, excerpt, keywords, body,
            description: excerpt, breadcrumb: [title], boost: 1 });
    };
    const loc = profile[lang];
    add('home', prefix, loc.name, loc.researchFocus, [loc.subtitle, ...loc.researchTags]);
    for (const p of papers) {
        const pm = meta[p.id];
        add('publications', zh ? pm.htmlPathZh : pm.htmlPath, p.title, (zh && pm.takeawayZh) || pm.description,
            pm.keywords, [p.content?.abstract?.text, p.content?.summary?.text, pm.description,
                ...(p.content?.contributions || []).map(c => c.text)].filter(Boolean).join(' '));
    }
    for (const card of Object.values(catalog).flat()) {
        add('open-source', prefix + 'open-source/#' + card.anchor, card.label, card[lang],
            [card.repo || card.hfId, ...Object.values(profile.openSource.areas[card.area])],
            card[zh ? 'en' : 'zh']);
    }
    for (const post of posts) {
        add('blog', prefix + 'blog/#' + post.id, post[lang].title, post[lang].summary, post[lang].tags || post.tags);
    }
    for (const book of books) {
        const chapters = book.groups.flatMap(g => g.chapters);
        add('translation', book.url, book[lang].title, book[lang].summary,
            [book.original, book[lang].author, ...book[lang].tags],
            chapters.map(c => `${c.title} ${c.en}`).join(' '));
    }
    return docs;
}
