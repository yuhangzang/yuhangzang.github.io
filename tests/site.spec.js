import { expect, test } from '@playwright/test';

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
    const hfLogoLoaded = await hfLink.locator('img.ac-pill-logo').evaluate(img => img.complete && img.naturalWidth > 0);
    expect(hfLogoLoaded).toBe(true);
    const rednoteLink = page.locator('.ac-social-row a[href="https://www.xiaohongshu.com/user/profile/66f924fe000000001d032f33"]');
    await expect(rednoteLink).toBeVisible();
    await expect(rednoteLink).toContainText('RedNote');
    await expect(rednoteLink.locator('img.ac-pill-logo')).toHaveAttribute('src', '/imgs/xiaohongshu.svg');
    const logoLoaded = await rednoteLink.locator('img.ac-pill-logo').evaluate(img => img.complete && img.naturalWidth > 0);
    expect(logoLoaded).toBe(true);

    // Homepage stays focused: Open-Canvas Hero (no status eyebrow, no metrics band, no spotlight) + News + Services
    await expect(page.locator('.ac-status-eyebrow')).toHaveCount(0);
    await expect(page.locator('.ac-metrics-grid')).toHaveCount(0);
    await expect(page.locator('#featured')).toHaveCount(0);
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
    const qrLoaded = await wechatPop.locator('img.ac-qr-img').evaluate(img => img.complete && img.naturalWidth > 0);
    expect(qrLoaded).toBe(true);
    await page.keyboard.press('Escape');
    await expect(wechatPop).toBeHidden();

    // ZH homepage
    await page.goto('/zh/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(page.locator('h1.ac-hero-title')).toContainText('臧宇航');
    await expect(page.locator('.ac-status-eyebrow')).toHaveCount(0);
    await expect(page.locator('.ac-metrics-grid')).toHaveCount(0);
    await expect(page.locator('#featured')).toHaveCount(0);
    await expect(page.locator('header a[href="/zh/open-source/"]')).toBeVisible();
    await expect(page.locator('.ac-focus-text')).toContainText('多模态智能体');
    await expect(page.locator('.ac-social-row a[href="https://www.xiaohongshu.com/user/profile/66f924fe000000001d032f33"]')).toContainText('小红书');
    await expect(page.locator('#services')).toContainText('学术服务');

    expect(errors).toEqual([]);
});

test('Open Source subpage renders live GitHub stars and Hugging Face downloads/likes in EN and ZH', async ({ page }) => {
    const errors = trackErrors(page);

    await page.goto('/open-source/');
    await expect(page.locator('h1.ac-page-title')).toContainText('Open Source');
    await expect(page.locator('#code .ac-spotlight-card').first().locator('.ac-meta-mono')).toBeVisible();
    await expect(page.locator('#code .ac-spotlight-visual')).toHaveCount(0);
    await expect(page.locator('#models')).toContainText('Model Weights');
    await expect(page.locator('#datasets')).toContainText('Datasets');
    await expect(page.locator('#benchmarks')).toContainText('Benchmarks');
    await expect(page.locator('.ac-github-btn .ac-star-count').first()).toHaveText('1.2k');
    await expect(page.locator('[data-oss-summary="code"]')).toContainText('★ 40.7k+ Stars');
    await expect(page.locator('[data-oss-summary="models"]')).toContainText('↓ 285.7k+ Downloads');
    const hfCard = page.locator('#models .ac-hf-btn').first();
    await hfCard.scrollIntoViewIfNeeded();
    await expect(hfCard.locator('.ac-hf-downloads')).toHaveText('11.9k');
    await expect(hfCard.locator('.ac-hf-likes')).toHaveText('11');

    await page.goto('/zh/open-source/');
    await expect(page.locator('h1.ac-page-title')).toContainText('开源项目');
    await expect(page.locator('[data-oss-summary="models"]')).toContainText('下载');

    expect(errors).toEqual([]);
});

test('Publications page defaults to Selected (first/last author) and toggles to Full List with filtering & BibTeX', async ({ page }) => {
    const errors = trackErrors(page);

    await page.goto('/publications/');
    // Defaults to Selected (13 first/last author papers) and hydrates Google Scholar summary chip
    await expect(page.locator('#ac-pub-page')).toHaveAttribute('data-pub-scope', 'selected');
    await expect(page.locator('#ac-pub-scholar-chip .ac-gs-total')).toHaveText('13.8k+');
    await expect(page.locator('#ac-pub-scholar-chip .ac-gs-hindex')).toHaveText('h-index 46');
    await expect(page.locator('#ac-pub-status')).toContainText('Showing 13 of 13');
    await expect(page.locator('.ac-pub-item:not([hidden])')).toHaveCount(13);

    // Venue filter in Selected mode: TPAMI and IJCV are both present
    await expect(page.locator('.ac-venue-pill[data-venue="IJCV"]')).toBeVisible();
    await page.locator('.ac-venue-pill[data-venue="IJCV"]').click();
    await expect(page.locator('#ac-pub-status')).toContainText('Showing 2 of 13');
    await page.locator('.ac-venue-pill[data-venue="TPAMI"]').click();
    await expect(page.locator('#ac-pub-status')).toContainText('Showing 1 of 13');
    await expect(page.locator('.ac-pub-item:not([hidden])')).toContainText('Visual-RFT++');

    // Open BibTeX modal for Visual-RFT++
    await page.locator('.ac-pub-item:not([hidden]) .ac-bibtex-trigger').click();
    await expect(page.locator('#ac-bibtex-modal')).toBeVisible();
    await expect(page.locator('#ac-bibtex-content')).toContainText('@article{arxiv261130193');
    await page.keyboard.press('Escape');
    await expect(page.locator('#ac-bibtex-modal')).toBeHidden();

    // Reset and switch to Full List (70)
    await page.locator('#ac-pub-reset').click();
    await expect(page.locator('#ac-pub-status')).toContainText('Showing 13 of 13');
    await page.locator('#ac-scope-full').click();
    await expect(page.locator('#ac-pub-page')).toHaveAttribute('data-pub-scope', 'full');
    await expect(page.locator('#ac-pub-status')).toContainText('Showing 70 of 70');

    // Filter by year 2027
    await page.locator('#ac-pub-year').selectOption('2027');
    await expect(page.locator('#ac-pub-status')).toContainText('Showing 1 of 70');
    await expect(page.locator('.ac-pub-item:not([hidden])')).toContainText('Pave-GRPO');

    // Search in ZH publications page (defaults to 13 selected)
    await page.goto('/zh/publications/');
    await expect(page.locator('#ac-pub-status')).toContainText('13 / 13');
    await page.locator('#ac-pub-search').fill('Pave-GRPO');
    await expect(page.locator('#ac-pub-status')).toContainText('1 / 13');

    expect(errors).toEqual([]);
});

test('Blog external card index works in EN and ZH', async ({ page }) => {
    const errors = trackErrors(page);

    await page.goto('/blog/');
    const link = page.locator('.ac-blog-card-title a').first();
    await expect(link).toContainText('71.3%');
    await expect(link).toHaveAttribute('href', 'https://huggingface.co/blog/yuhangzang/code-mode-empirical-study');
    const coverImg = page.locator('.ac-blog-card__image').first();
    await expect(coverImg).toBeVisible();
    const coverLoaded = await coverImg.evaluate(img => img.complete && img.naturalWidth > 0);
    expect(coverLoaded).toBe(true);

    await page.goto('/zh/blog/');
    await expect(page.locator('.ac-blog-card-title a').first()).toContainText('71.3%');
    await expect(page.locator('.ac-blog-card__image').first()).toBeVisible();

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
                { title: 'Code Mode 实证研究', href: 'https://huggingface.co/blog/yuhangzang/code-mode-empirical-study', external: true }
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
    for (const route of ['/', '/zh/', '/publications/', '/open-source/', '/blog/', '/papers/arxiv-2611.30193.html']) {
        await page.goto(route);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `Horizontal overflow on ${route}`).toBeLessThanOrEqual(2);
    }
});
