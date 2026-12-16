import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { formatCount } from '../assets/js/metrics.js';

const { papers, author } = JSON.parse(readFileSync('data/publications.json', 'utf8'));
const selected = papers.filter(p => p.authors[0].name === author.name || p.authors.at(-1).name === author.name);
const snapshot = JSON.parse(readFileSync('data/metrics_snapshot.json', 'utf8'));

async function expectImageLoaded(locator) {
    await expect.poll(() => locator.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
}

function trackErrors(page) {
    const errors = [];
    page.on('pageerror', err => errors.push(String(err)));
    page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
    });
    return errors;
}

test.beforeEach(async ({ page }) => {
    await page.route('https://**/*', async route => {
        const url = route.request().url();
        if (url.includes('api.github.com')) return route.fulfill({ json: { stargazers_count: 1234 } });
        if (url.includes('img.shields.io')) return route.fulfill({ json: { value: '1.2k' } });
        if (url.includes('huggingface.co/api/collections/')) {
            return route.fulfill({ json: { upvotes: 42, items: [{ downloads: 8500, likes: 12 }, { downloads: 3400, likes: 8 }] } });
        }
        if (url.includes('huggingface.co/api/')) {
            return route.fulfill({ json: { downloads: 1200, downloadsAllTime: 11905, likes: 11 } });
        }
        if (url.includes('gs_data.json')) {
            return route.fulfill({
                json: {
                    total_citations: 13756,
                    h_index: 46,
                    publications: [
                        { key: 'hW23VKIAAAAJ:W5xh706n7nkC', citations: 256 },
                        { key: 'hW23VKIAAAAJ:9ZlFYXVOiuMC', citations: 1024 }
                    ]
                }
            });
        }
        return route.continue();
    });
});

test('EN and ZH homepages render cleanly with OINK paper preset, highlights, news, services, and interactions', async ({ page }) => {
    const errors = trackErrors(page);

    await page.goto('/');
    await expect(page).toHaveTitle(/Yuhang Zang/);
    await expect(page.locator('html')).toHaveAttribute('data-td-preset', 'paper');
    await expect(page.locator('h1.ac-hero-title')).toContainText('Yuhang Zang');
    await expect(page.locator('.ac-focus-text')).toContainText('multimodal agents');

    // Email deobfuscation preserves zang0012@ntu.edu.sg; HF, X, and RedNote links with vector logos are present
    await expect(page.locator('.ac-email-link')).toHaveAttribute('href', 'mailto:zang0012@ntu.edu.sg');
    await expect(page.locator('.ac-social-row a[href="https://x.com/yuhangzang"]')).toBeVisible();
    const hfLink = page.locator('.ac-social-row a[href="https://huggingface.co/yuhangzang"]');
    await expect(hfLink.locator('img.ac-pill-logo')).toHaveAttribute('src', '/imgs/huggingface.svg');
    await expectImageLoaded(hfLink.locator('img.ac-pill-logo'));
    await expect(hfLink.locator('img.ac-pill-logo')).toHaveCSS('width', '18px');
    await expect(hfLink.locator('img.ac-pill-logo')).toHaveCSS('height', '18px');
    const rednoteLink = page.locator('.ac-social-row a[href="https://www.xiaohongshu.com/user/profile/66f924fe000000001d032f33"]');
    await expect(rednoteLink).toBeVisible();
    await expect(rednoteLink).toContainText('RedNote');
    await expect(rednoteLink.locator('img.ac-pill-logo')).toHaveAttribute('src', '/imgs/xiaohongshu.svg');
    await expectImageLoaded(rednoteLink.locator('img.ac-pill-logo'));

    // The homepage features a single project independent of the publication filters.
    await expect(page.locator('.ac-status-eyebrow')).toHaveCount(0);
    await expect(page.locator('.ac-metrics-grid')).toHaveCount(0);
    await expect(page.locator('#featured h2')).toHaveText('Sage-SciPerception');
    await expect(page.locator('#featured a[href="https://internlm.github.io/Sage-SciPerception/"]').first()).toBeVisible();
    await expect(page.locator('#featured a[href="https://github.com/InternLM/Sage-SciPerception"]')).toBeVisible();
    await expect(page.locator('#featured a[href="https://huggingface.co/internlm/Sage-SciPerception"]')).toBeVisible();
    await expect(page.locator('#news')).toBeVisible();
    await expect(page.locator('#services')).toBeVisible();

    // Top navbar includes Open Source link
    await expect(page.locator('header a[href="/open-source/"]')).toBeVisible();

    // WeChat popover opens with pure-vector SVG QR and closes on Escape
    const wechatTrigger = page.locator('.ac-wechat-trigger');
    const wechatPop = page.locator('#ac-wechat-qr');
    await expect(wechatPop).toBeHidden();
    await wechatTrigger.click();
    await expect(wechatPop).toBeVisible();
    await expect(wechatPop.locator('img.ac-qr-img')).toHaveAttribute('src', '/imgs/wechat.svg');
    await expectImageLoaded(wechatPop.locator('img.ac-qr-img'));
    await page.keyboard.press('Escape');
    await expect(wechatPop).toBeHidden();

    // ZH homepage
    await page.goto('/zh/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(page.locator('h1.ac-hero-title')).toContainText('臧宇航');
    await expect(page.locator('.ac-status-eyebrow')).toHaveCount(0);
    await expect(page.locator('.ac-metrics-grid')).toHaveCount(0);
    await expect(page.locator('#featured h2')).toHaveText('Sage-SciPerception');
    await expect(page.locator('#featured a[href="https://internlm.github.io/Sage-SciPerception/"]').first()).toBeVisible();
    await expect(page.locator('#featured a[href="https://github.com/InternLM/Sage-SciPerception"]')).toBeVisible();
    await expect(page.locator('#featured a[href="https://huggingface.co/internlm/Sage-SciPerception"]')).toBeVisible();
    await expect(page.locator('header a[href="/zh/open-source/"]')).toBeVisible();
    await expect(page.locator('.ac-focus-text')).toContainText('多模态智能体');
    await expect(page.locator('.ac-social-row a[href="https://www.xiaohongshu.com/user/profile/66f924fe000000001d032f33"]')).toContainText('小红书');
    await expect(page.locator('#services')).toContainText('学术服务');
    await expect(page.locator('#services')).toContainText('（含 AIA）');
    await expect(page.locator('#services')).not.toContainText('incl. AIA');

    expect(errors).toEqual([]);
});

test('Open Source subpage renders live GitHub stars and Hugging Face downloads/likes in EN and ZH', async ({ page }) => {
    const errors = trackErrors(page);

    const requests = [];
    page.on('request', req => {
        if (/api\.github\.com|huggingface\.co\/api/.test(req.url())) requests.push(req.url());
    });
    await page.goto('/open-source/');
    await expect(page.locator('h1.ac-page-title')).toContainText('Open Source');
    await expect(page.locator('#code .ac-spotlight-card').first().locator('.ac-meta-mono')).toBeVisible();
    await expect(page.locator('#code .ac-spotlight-visual')).toHaveCount(0);
    await expect(page.locator('#models')).toContainText('Model Weights');
    await expect(page.locator('#datasets')).toContainText('Datasets');
    await expect(page.locator('#benchmarks')).toContainText('Benchmarks');
    await expect(page.locator('.ac-github-btn .ac-star-count').first()).toHaveText('1.2k');
    expect(requests.length).toBeGreaterThan(0);
    expect(requests.length).toBeLessThan(33);
    expect(requests.some(url => url.includes('huggingface.co/api'))).toBe(false);
    await expect(page.locator('[data-oss-summary="models"]')).toContainText(snapshot.summary.modelsDownloadsFormatted);
    const total = async section => page.locator('#' + section + ' article:not([hidden]) [data-count]')
        .evaluateAll(nodes => nodes.reduce((sum, n) => sum + Number(n.dataset.count), 0));
    await expect.poll(async () => {
        const sum = await total('code');
        return (await page.locator('[data-oss-summary="code"]').innerText()).includes(formatCount(sum));
    }).toBe(true);
    const hfCard = page.locator('#models .ac-hf-btn').first();
    await hfCard.scrollIntoViewIfNeeded();
    await expect(hfCard.locator('.ac-hf-downloads')).toHaveText('11.9k');
    await expect(hfCard.locator('.ac-hf-likes')).toHaveText('11');
    await expect(page.locator('#code .ac-spotlight-title').first()).toHaveText('Sage-SciPerception');
    await expect(page.locator('#code-internlm-sage-sciperception .ac-related-paper')).toHaveCount(0);
    await expect(page.locator('#code-liuziyu77-visual-rft .ac-related-paper')).toHaveCount(2);
    await expect(page.locator('#code-yuhangzang-contextdet .ac-related-paper')).toContainText('First author');
    await page.locator('button[data-area="science"]').click();
    await expect(page.locator('#code article:visible')).toHaveCount(3);
    await expect(page.locator('#datasets article:visible')).toHaveCount(1);
    await expect(page.locator('#benchmarks')).toBeHidden();
    await expect(page.locator('[href="#code"] .ac-metric-value')).toHaveText('3');
    await expect(page.locator('#code article:visible .ac-star-count')).toHaveText(['1.2k','1.2k','1.2k']);
    await expect(page.locator('[data-oss-summary="code"]')).toContainText('3.7k');
    await page.locator('button[data-area=""]').click();
    await expect(page.locator('#benchmarks')).toBeVisible();

    await page.goto('/zh/open-source/');
    await expect(page.locator('h1.ac-page-title')).toContainText('开源项目');
    await expect(page.locator('[data-oss-summary="models"]')).toContainText('下载');

    expect(errors).toEqual([]);
});

test('Publications page defaults to Selected (first/last author) and toggles to Full List with filtering & BibTeX', async ({ page }) => {
    const errors = trackErrors(page);

    await page.goto('/publications/');
    // Default scope and Scholar summary
    await expect(page.locator('#ac-pub-page')).toHaveAttribute('data-pub-scope', 'selected');
    await expect(page.locator('#ac-pub-scholar-chip .ac-gs-total')).toHaveText('13.8k+');
    await expect(page.locator('#ac-pub-scholar-chip .ac-gs-hindex')).toHaveText('h-index 46');
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${selected.length} of ${selected.length}`);
    await expect(page.locator('.ac-pub-item:not([hidden])')).toHaveCount(selected.length);

    // Venue filter in Selected mode: TPAMI and IJCV are both present
    await expect(page.locator('.ac-venue-pill[data-venue="IJCV"]')).toBeVisible();
    await page.locator('.ac-venue-pill[data-venue="IJCV"]').click();
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${selected.filter(p => p.publication.venueGroup === 'IJCV').length} of ${selected.length}`);
    await page.locator('.ac-venue-pill[data-venue="TPAMI"]').click();
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${selected.filter(p => p.publication.venueGroup === 'TPAMI').length} of ${selected.length}`);
    const vrft = page.locator('.ac-pub-item:not([hidden])').filter({ hasText: 'Visual-RFT++' });
    await expect(vrft).toBeVisible();

    // Open BibTeX modal for Visual-RFT++
    await vrft.locator('.ac-bibtex-trigger').click();
    await expect(page.locator('#ac-bibtex-modal')).toBeVisible();
    await expect(page.locator('#ac-bibtex-content')).toContainText('@article{arxiv261130193');
    await page.keyboard.press('Escape');
    await expect(page.locator('#ac-bibtex-modal')).toBeHidden();

    // Reset and switch to Full List
    await page.locator('#ac-pub-reset').click();
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${selected.length} of ${selected.length}`);
    await page.locator('#ac-scope-full').click();
    await expect(page.locator('#ac-pub-page')).toHaveAttribute('data-pub-scope', 'full');
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${papers.length} of ${papers.length}`);

    // Filter by year 2027
    await page.locator('#ac-pub-year').selectOption('2027');
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${papers.filter(p => p.publication.year === 2027).length} of ${papers.length}`);
    await expect(page.locator('.ac-pub-item:not([hidden])').filter({ hasText: 'Pave-GRPO' })).toBeVisible();

    // Search in ZH publications page
    await page.goto('/zh/publications/');
    await expect(page.locator('#ac-pub-status')).toContainText(`${selected.length} / ${selected.length}`);
    await page.locator('#ac-pub-search').fill('Pave-GRPO');
    await expect(page.locator('#ac-pub-status')).toContainText(`1 / ${selected.length}`);

    expect(errors).toEqual([]);
});

test('Blog external card index works in EN and ZH', async ({ page }) => {
    const errors = trackErrors(page);

    await page.goto('/blog/');
    const cards = page.locator('.ac-blog-card');
    await expect(cards).toHaveCount(2);
    const firstLink = cards.nth(0).locator('.ac-blog-card-title a');
    await expect(firstLink).toContainText('Stretch-to-Grid vs. Pad-to-Grid');
    await expect(firstLink).toHaveAttribute('href', 'https://huggingface.co/blog/yuhangzang/qwen4-vs-inkling2-image-processors');
    const secondLink = cards.nth(1).locator('.ac-blog-card-title a');
    await expect(secondLink).toContainText('71.3%');
    await expect(secondLink).toHaveAttribute('href', 'https://huggingface.co/blog/yuhangzang/code-mode-empirical-study');
    for (let i = 0; i < 2; i++) {
        const coverImg = cards.nth(i).locator('.ac-blog-card__image');
        await expect(coverImg).toBeVisible();
        await expectImageLoaded(coverImg);
    }

    await page.goto('/zh/blog/');
    const zhFirstLink = page.locator('.ac-blog-card-title a').nth(0);
    await expect(zhFirstLink).toContainText('Qwen4 与 Inkling 2');
    await expect(zhFirstLink).toHaveAttribute('href', 'https://www.xiaohongshu.com/explore/6b1eb9fa000000002a007d38?xsec_token=ABFv5WEDeL5DT3k3ELY8oxUE9-enx1xDwLe5c491pq-7Q=&xsec_source=pc_user');
    await expect(page.locator('.ac-blog-card__meta').nth(0)).toContainText('小红书');
    const zhSecondLink = page.locator('.ac-blog-card-title a').nth(1);
    await expect(zhSecondLink).toContainText('71.3%');
    await expect(zhSecondLink).toHaveAttribute('href', 'https://www.xiaohongshu.com/explore/6b0fea500000000034038f30?xsec_token=ABGhN_-vnP45qwltb2hJwNzzviJILpKR4kCZ2eSGBzfps=&xsec_source=pc_user');
    await expect(page.locator('.ac-blog-card__meta').nth(1)).toContainText('小红书');
    await expect(page.locator('.ac-blog-card__image').nth(0)).toBeVisible();
    await expect(page.locator('.ac-blog-card__image').nth(1)).toBeVisible();
    await expect(page.locator('.ac-blog-card__actions a[href="https://huggingface.co/blog/yuhangzang/qwen4-vs-inkling2-image-processors"]')).toBeVisible();
    await expect(page.locator('.ac-blog-card__actions a[href="https://huggingface.co/blog/yuhangzang/code-mode-empirical-study"]')).toBeVisible();
    await expect(page.locator('.ac-blog-card__actions a[href="https://www.xiaohongshu.com/user/profile/66f924fe000000001d032f33"]')).toHaveCount(2);

    expect(errors).toEqual([]);
});

test('New paper detail pages and /research.html redirect work cleanly', async ({ page }) => {
    const errors = trackErrors(page);

    await page.goto('/papers/arxiv-2611.30193.html');
    await expect(page.locator('h1.ac-paper-title')).toContainText('Visual-RFT++');
    await expect(page.locator('.ac-takeaway-box')).toContainText('MAT-Coding');
    await expect(page.locator('.ac-table')).toContainText('50.68');
    await expect(page.locator('.ac-paper-article pre.ac-bibtex-code')).toContainText('@article{arxiv261130193');

    await page.goto('/papers/arxiv-2606.01636.html');
    await expect(page.locator('h1.ac-paper-title')).toContainText('Pave-GRPO');
    await expect(page.locator('.ac-table')).toContainText('63.96');

    await page.goto('/research.html');
    await page.waitForURL('**/publications/**');
    await expect(page.locator('h1.ac-page-title')).toContainText('Publications');

    expect(errors).toEqual([]);
});

test('Navbar hover dropdown menus display rich icon + description cards in EN and ZH', async ({ page }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 1280, height: 800 });

    const verifyMenus = async (route, expectations) => {
        await page.goto(route);
        for (const { parentText, items } of expectations) {
            const menu = page.locator('.td-site-header [data-td-navbar-menu]', { hasText: parentText }).first();
            const parentLink = menu.locator('.td-nav-menu__parent-link');
            const panel = menu.locator('[data-td-navbar-panel]');
            await parentLink.hover();
            await expect(panel).toBeVisible();

            const box = await panel.boundingBox();
            expect(box.x).toBeGreaterThanOrEqual(0);
            expect(box.x + box.width).toBeLessThanOrEqual(1280);

            for (const item of items) {
                const link = panel.locator('a.ac-nav-item', { hasText: item.title });
                await expect(link).toBeVisible();
                await expect(link).toHaveAttribute('href', item.href);
                await expect(link.locator('.ac-nav-item__icon')).toBeVisible();
                await expect(link.locator('.ac-nav-item__desc')).not.toBeEmpty();
                if (item.external) {
                    await expect(link).toHaveAttribute('target', '_blank');
                }
            }
        }
    };

    await verifyMenus('/', [
        {
            parentText: 'Home',
            items: [
                { title: 'About Me', href: '/#about' },
                { title: 'News', href: '/#news' },
                { title: 'Academic Services', href: '/#services' }
            ]
        },
        {
            parentText: 'Publications',
            items: [
                { title: 'Visual-RFT++', href: '/papers/arxiv-2611.30193.html' },
                { title: 'UnifiedReward', href: '/papers/arxiv-2505.03318.html' }
            ]
        },
        {
            parentText: 'Open Source',
            items: [
                { title: 'Sage-SciPerception', href: 'https://internlm.github.io/Sage-SciPerception/', external: true }
            ]
        },
        {
            parentText: 'Blog',
            items: [
                { title: 'Qwen4 vs. Inkling 2 Image Processors', href: 'https://huggingface.co/blog/yuhangzang/qwen4-vs-inkling2-image-processors', external: true },
                { title: 'Code Mode Empirical Study', href: 'https://huggingface.co/blog/yuhangzang/code-mode-empirical-study', external: true }
            ]
        }
    ]);

    await verifyMenus('/zh/', [
        {
            parentText: '首页',
            items: [
                { title: '关于我', href: '/zh/#about' },
                { title: '动态', href: '/zh/#news' },
                { title: '学术服务', href: '/zh/#services' }
            ]
        },
        {
            parentText: '论文',
            items: [
                { title: 'Visual-RFT++', href: '/papers/arxiv-2611.30193.html' },
                { title: 'UnifiedReward', href: '/papers/arxiv-2505.03318.html' }
            ]
        },
        {
            parentText: '开源',
            items: [
                { title: 'Sage-SciPerception', href: 'https://internlm.github.io/Sage-SciPerception/', external: true }
            ]
        },
        {
            parentText: '博客',
            items: [
                { title: 'Qwen4 与 Inkling 2 图像处理器对比', href: '/zh/blog/#qwen4-vs-inkling2-image-processors' },
                { title: 'Code Mode 实证研究', href: '/zh/blog/#code-mode-empirical-study' }
            ]
        }
    ]);

    expect(errors).toEqual([]);
});

test('All pages share identical container, navbar, and footer widths on desktop', async ({ page }) => {
    const routes = [
        '/',
        '/zh/',
        '/publications/',
        '/zh/publications/',
        '/open-source/',
        '/zh/open-source/',
        '/blog/',
        '/zh/blog/',
        '/papers/arxiv-2611.30193.html'
    ];

    for (const viewport of [
        { width: 1440, height: 900 },
        { width: 1280, height: 800 }
    ]) {
        await page.setViewportSize(viewport);
        let expectedShell = null;
        let expectedFooter = null;

        for (const route of routes) {
            await page.goto(route);
            const metrics = await page.evaluate(() => {
                const shell = document.querySelector('.ac-shell');
                const nav = document.querySelector('.td-site-header > .td-site-container');
                const footer = document.querySelector('.td-shell-footline');
                const shellStyle = shell ? getComputedStyle(shell) : null;
                const navStyle = nav ? getComputedStyle(nav) : null;
                const sRect = shell ? shell.getBoundingClientRect() : null;
                const nRect = nav ? nav.getBoundingClientRect() : null;
                const fRect = footer ? footer.getBoundingClientRect() : null;
                return {
                    shell: sRect ? {
                        x: Math.round(sRect.x),
                        width: Math.round(sRect.width),
                        padL: parseFloat(shellStyle.paddingLeft),
                        padR: parseFloat(shellStyle.paddingRight)
                    } : null,
                    nav: nRect ? {
                        x: Math.round(nRect.x),
                        width: Math.round(nRect.width),
                        padL: parseFloat(navStyle.paddingLeft),
                        padR: parseFloat(navStyle.paddingRight)
                    } : null,
                    footer: fRect ? {
                        x: Math.round(fRect.x),
                        width: Math.round(fRect.width)
                    } : null
                };
            });

            expect(metrics.shell, `Missing .ac-shell on ${route}`).not.toBeNull();
            expect(metrics.nav, `Missing navbar container on ${route}`).not.toBeNull();
            expect(metrics.shell, `Shell vs navbar mismatch on ${route} @ ${viewport.width}px`).toEqual(metrics.nav);

            if (!expectedShell) {
                expectedShell = metrics.shell;
                expectedFooter = metrics.footer;
            } else {
                expect(metrics.shell, `Shell geometry mismatch on ${route} @ ${viewport.width}px`).toEqual(expectedShell);
                expect(metrics.footer, `Footer geometry mismatch on ${route} @ ${viewport.width}px`).toEqual(expectedFooter);
            }
        }
    }
});

test('Mobile layout has no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const route of ['/', '/zh/', '/publications/', '/zh/publications/', '/open-source/', '/zh/open-source/', '/blog/', '/papers/arxiv-2611.30193.html']) {
        await page.goto(route);
        if (route === '/' || route === '/zh/') {
            await expect(page.locator('#featured')).toBeInViewport({ ratio: 1 });
            await expect(page.locator('.ac-cta-row')).toBeInViewport({ ratio: 1 });
        }
        if (route.endsWith('/publications/')) {
            await expect(page.locator('.ac-pub-title').first()).toBeInViewport({ ratio: 1 });
        }
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `Horizontal overflow on ${route}`).toBeLessThanOrEqual(2);
    }
});

test('Global search can open papers and projects in both languages', async ({ page }) => {
    test.setTimeout(40000);
    for (const prefix of ['/', '/zh/']) {
        await page.goto(prefix);
        await page.keyboard.press('/');
        const box = page.getByRole('dialog').getByRole('combobox');
        await box.fill('Visual-RFT');
        await page.getByRole('dialog').getByRole('option').filter({ hasText: 'Extending Visual Reinforcement' }).first().click();
        await expect(page).toHaveURL(/\/papers\/arxiv-2611\.30193\.html$/);
        await page.goto(prefix);
        await page.keyboard.press('/');
        await box.fill('Sage-SciPerception');
        await page.getByRole('dialog').getByRole('option').filter({ hasText: 'Sage-SciPerception' }).first().click();
        await expect(page).toHaveURL(new RegExp(prefix + 'open-source/#(code|models|datasets)-internlm-sage-sciperception(-training)?$'));
        await expect(page.locator('article:target')).toContainText('Sage-SciPerception');
    }
});

test('Chinese keywords, mobile filters, exports and shareable publication URLs', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/zh/publications/?src=demo#year-2026');
    await expect(page.locator('#ac-pub-year')).toBeHidden();
    await page.locator('.ac-export summary').click();
    await expect(page.locator('.ac-export a')).toHaveCount(3);
    await expect(page.locator('.ac-export a[download]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.ac-export a[download]')).toBeHidden();
    await page.locator('#ac-scope-full').click();
    await page.locator('#ac-pub-search').fill('多模态');
    expect(await page.locator('.ac-pub-item:visible').count()).toBeGreaterThan(1);
    await page.locator('#ac-filter-toggle').click();
    await page.locator('#ac-pub-year').selectOption('2026');
    await page.locator('#ac-pub-topic').selectOption('Multimodal Large Language Models');
    await page.locator('.ac-venue-pill[data-venue="TPAMI"]').click();
    const url = new URL(page.url());
    expect(Object.fromEntries(url.searchParams)).toEqual({
        src: 'demo', scope: 'full', q: '多模态', year: '2026', topic: 'Multimodal Large Language Models', venue: 'TPAMI'
    });
    expect(url.hash).toBe('#year-2026');
    await page.goto('/');
    await page.goto(url.href);
    await expect(page.locator('#ac-pub-year')).toHaveValue('2026');
    await expect(page.locator('.ac-pub-item:visible')).toHaveCount(1);
    await expect(page.locator('.ac-pub-item:visible .ac-takeaway-line')).toContainText('可验证奖励');
    await page.locator('#ac-pub-reset').click();
    await expect(page.locator('.ac-pub-item:visible')).toHaveCount(papers.length);
    expect(new URL(page.url()).search).toBe('?src=demo&scope=full');
});

test('A failed live refresh preserves the card and its contribution to totals', async ({ page }) => {
    const repo = 'InternLM/InternLM';
    const stars = snapshot.github[repo].stars;
    await page.route('https://**/*', route => {
        const url = route.request().url();
        if (url.endsWith('/' + repo) || url.endsWith('/' + repo + '.json')) return route.abort();
        if (url.includes('api.github.com/repos/')) {
            const id = url.split('/repos/')[1];
            const extra = id === 'InternLM/Sage-SciPerception' ? 1000 : 0;
            return route.fulfill({ json: { stargazers_count: snapshot.github[id].stars + extra } });
        }
        if (url.includes('huggingface.co/api/')) return route.fulfill({ json: { likes: 9 } });
        return route.fallback();
    });
    const failed = page.waitForEvent('requestfailed', req => req.url().endsWith('/' + repo + '.json'));
    await page.goto('/open-source/');
    await failed;
    await expect(page.locator('#code-internlm-internlm .ac-star-count')).toHaveText(formatCount(stars));
    await expect(page.locator('[data-oss-summary="code"]')).toContainText(formatCount(snapshot.summary.codeStars + 1000));
    const model = page.locator('#models .ac-hf-btn').first();
    await model.scrollIntoViewIfNeeded();
    await expect(model.locator('.ac-hf-likes')).toHaveText('9');
    await expect(page.locator('[data-oss-summary="models"]')).toContainText(snapshot.summary.modelsDownloadsFormatted);
});
