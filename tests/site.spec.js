import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { formatCount } from '../assets/js/metrics.js';
import { paperPath } from '../scripts/render-paper.mjs';

// Expectations come from the data files, so editing content does not break these tests.
const readJSON = file => JSON.parse(readFileSync(file, 'utf8'));
const { papers, author } = readJSON('data/publications.json');
const profile = readJSON('data/profile.json');
const { posts } = readJSON('data/blogs.json');
const zhData = readJSON('data/publications_zh.json');
const { catalog, papers: paperMeta } = readJSON('data/paper_meta.json');
const featured = catalog.code.find(c => c.repo === profile.openSource.featuredRepo);
const email = `mailto:${profile.email.user}@${profile.email.domain}`;
const selected = papers.filter(p => p.authors[0].name === author.name || p.authors.at(-1).name === author.name);
const cited = selected.find(p => p.citation && p.shortName);
const withResults = papers.find(p => p.content?.results?.length && p.content.takeaway);
const samplePaper = paperPath(withResults);
const { books, threads } = readJSON('data/translations.json');
const bookPages = books.flatMap(b => [b.url, b.tocUrl, `${b.url}copyright/`, `${b.url}ch05/`]);
const snapshot = readJSON('data/metrics_snapshot.json');

async function expectImageLoaded(locator) {
    await expect.poll(() => locator.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
}

async function expectFeatured(page) {
    await expect(page.locator('#featured h2')).toHaveText(featured.label);
    for (const url of [featured.projectPage, featured.url, ...featured.resources.filter(r => r.section === 'models').map(r => r.url)]) {
        await expect(page.locator(`#featured a[href="${url}"]`).first()).toBeVisible();
    }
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
    await expect(page.locator('.ac-focus-text')).toHaveText(profile.en.researchFocus);

    // Email deobfuscation works; HF, X, and RedNote links with vector logos are present
    await expect(page.locator('.ac-email-link')).toHaveAttribute('href', email);
    await expect(page.locator('.ac-social-row a[href="https://x.com/yuhangzang"]')).toBeVisible();
    const hfLink = page.locator('.ac-social-row a[href="https://huggingface.co/yuhangzang"]');
    await expect(hfLink.locator('img.ac-pill-logo')).toHaveAttribute('src', '/imgs/huggingface.svg');
    await expectImageLoaded(hfLink.locator('img.ac-pill-logo'));
    await expect(hfLink.locator('img.ac-pill-logo')).toHaveCSS('width', '18px');
    await expect(hfLink.locator('img.ac-pill-logo')).toHaveCSS('height', '18px');
    const rednoteLink = page.locator(`.ac-social-row a[href="${profile.xiaohongshu}"]`);
    await expect(rednoteLink).toBeVisible();
    await expect(rednoteLink).toContainText('RedNote');
    await expect(rednoteLink.locator('img.ac-pill-logo')).toHaveAttribute('src', '/imgs/xiaohongshu.svg');
    await expectImageLoaded(rednoteLink.locator('img.ac-pill-logo'));

    // The homepage features a single project independent of the publication filters.
    await expectFeatured(page);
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
    await expectFeatured(page);
    await expect(page.locator('header a[href="/zh/open-source/"]')).toBeVisible();
    await expect(page.locator('.ac-focus-text')).toHaveText(profile.zh.researchFocus);
    await expect(page.locator(`.ac-social-row a[href="${profile.xiaohongshu}"]`)).toContainText('小红书');
    await expect(page.locator('#services')).toContainText('学术服务');
    await expect(page.locator('#services')).not.toContainText('incl.');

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
    await expect(page.locator('#models')).toContainText('Model Weights');
    await expect(page.locator('#datasets')).toContainText('Datasets');
    await expect(page.locator('#benchmarks')).toContainText('Benchmarks');
    await expect(page.locator('.ac-github-btn .ac-star-count').first()).toHaveText('1.2k');
    expect(requests.length).toBeGreaterThan(0);
    expect(requests.length).toBeLessThan(catalog.code.length + 1);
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
    await expect(page.locator('#code .ac-spotlight-title').first()).toHaveText(featured.label);
    for (const card of catalog.code) {
        await expect(page.locator(`#${card.anchor} .ac-related-paper`)).toHaveCount(card.papers.length);
    }

    // Filtering by topic hides empty sections and recomputes the totals.
    const area = featured.area;
    await page.locator(`button[data-area="${area}"]`).click();
    for (const [section, cards] of Object.entries(catalog)) {
        const count = cards.filter(c => c.area === area).length;
        await expect(page.locator(`#${section} article:visible`)).toHaveCount(count);
        if (!count) await expect(page.locator('#' + section)).toBeHidden();
    }
    const codeCount = catalog.code.filter(c => c.area === area).length;
    await expect(page.locator('[href="#code"] .ac-metric-value')).toHaveText(String(codeCount));
    await expect.poll(async () => {
        const sum = await total('code');
        return (await page.locator('[data-oss-summary="code"]').innerText()).includes(formatCount(sum));
    }).toBe(true);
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

    // Venue filter in Selected mode
    const venue = cited.publication.venueGroup;
    await page.locator(`.ac-venue-pill[data-venue="${venue}"]`).click();
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${selected.filter(p => p.publication.venueGroup === venue).length} of ${selected.length}`);
    const item = page.locator('.ac-pub-item:not([hidden])').filter({ hasText: cited.title });
    await expect(item).toBeVisible();

    // The BibTeX modal keeps keyboard focus inside and returns it on close
    const trigger = item.locator('.ac-bibtex-trigger');
    await trigger.click();
    await expect(page.locator('#ac-bibtex-modal')).toBeVisible();
    await expect(page.locator('#ac-bibtex-content')).toContainText(`@${cited.citation.type}{${cited.citation.key}`);
    for (const key of ['Shift+Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'Tab']) {
        await page.keyboard.press(key);
        expect(await page.evaluate(() => document.activeElement === document.body
            || !!document.activeElement.closest('#ac-bibtex-modal')), `Focus left the dialog after ${key}`).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(page.locator('#ac-bibtex-modal')).toBeHidden();
    await expect(trigger).toBeFocused();

    // Reset and switch to Full List
    await page.locator('#ac-pub-reset').click();
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${selected.length} of ${selected.length}`);
    await page.locator('#ac-scope-full').click();
    await expect(page.locator('#ac-pub-page')).toHaveAttribute('data-pub-scope', 'full');
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${papers.length} of ${papers.length}`);

    // Filter by year
    const year = cited.publication.year;
    await page.locator('#ac-pub-year').selectOption(String(year));
    await expect(page.locator('#ac-pub-status')).toContainText(`Showing ${papers.filter(p => p.publication.year === year).length} of ${papers.length}`);
    await expect(item).toBeVisible();

    // Search in ZH publications page
    await page.goto('/zh/publications/');
    await expect(page.locator('#ac-pub-status')).toContainText(`${selected.length} / ${selected.length}`);
    await page.locator('#ac-pub-search').fill(cited.title);
    await expect(page.locator('#ac-pub-status')).toContainText(`1 / ${selected.length}`);

    expect(errors).toEqual([]);
});

test('Blog external card index works in EN and ZH', async ({ page }) => {
    const errors = trackErrors(page);

    for (const lang of ['en', 'zh']) {
        await page.goto(lang === 'zh' ? '/zh/blog/' : '/blog/');
        await expect(page.locator('.ac-blog-card')).toHaveCount(posts.length);
        for (const post of posts) {
            const card = page.locator(`[id="${post.id}"]`);
            const link = card.locator('.ac-blog-card-title a');
            await expect(link).toContainText(post[lang].title);
            await expect(link).toHaveAttribute('href', post[lang].url || post.url);
            if (post[lang].platform) await expect(card.locator('.ac-blog-card__meta')).toContainText(post[lang].platform);
            if (post[lang].url && post[lang].url !== post.url) {
                await expect(card.locator(`.ac-blog-card__actions a[href="${post.url}"]`)).toBeVisible();
            }
            if (post[lang].cover || post.cover) {
                const cover = card.locator('.ac-blog-card__image');
                await cover.scrollIntoViewIfNeeded();
                await expectImageLoaded(cover);
            }
        }
    }

    expect(errors).toEqual([]);
});

test('Translation index, contents page and chapters work and carry their rights notice', async ({ page }) => {
    test.setTimeout(Math.max(120000, books.length * 20000)); // Opens every chapter of every book.
    const errors = trackErrors(page);
    for (const lang of ['en', 'zh']) {
        await page.goto(lang === 'zh' ? '/zh/translation/' : '/translation/');
        await expect(page.locator('.ac-blog-card')).toHaveCount(books.length);
        await expect(page.locator('.ac-thread > h2')).toHaveText(threads.map(thread => thread[lang].title));
        // Within a thread, the oldest original comes first.
        for (const { id } of threads) {
            const expected = books.filter(book => book.thread === id).sort((x, y) => x.originalYear - y.originalYear);
            expect(await page.locator(`section[aria-labelledby="${id}"] .ac-blog-card`).evaluateAll(cards => cards.map(card => card.id)))
                .toEqual(expected.map(book => book.id));
        }
        for (const book of books) {
            const card = page.locator(`section[aria-labelledby="${book.thread}"] #${book.id}`);
            await expect(card.locator('.ac-blog-card__link')).toHaveText(book[lang].title);
            await expect(card.locator('.ac-blog-card__link')).toHaveAttribute('href', book.url);
            await expectImageLoaded(card.locator('.ac-blog-card__image'));
        }
    }
    for (const book of books) {
        const chapters = book.groups.flatMap(g => g.chapters);
        expect(chapters.map(c => c.n)).toEqual(chapters.map((_, i) => i + 1));
        await page.goto(book.tocUrl);
        await expect(page.locator('.ac-book-chapters > li')).toHaveCount(chapters.length);
        const done = page.locator('.ac-book-chapters > li:not(.is-pending)');
        const links = await done.locator('> a').evaluateAll(as => as.map(a => a.getAttribute('href')));
        expect(links.length).toBeGreaterThan(0);
        await expect(page.locator('.ac-book-progress')).toContainText(`${links.length} / ${chapters.length}`);
        for (const href of links) {
            await page.goto(href);
            // Only figures drawn for this site may appear in a translated chapter.
            const images = page.locator('.td-content img');
            for (const image of await images.all()) {
                expect(await image.getAttribute('src')).toContain(`/imgs/translation/${book.id}/`);
                await image.scrollIntoViewIfNeeded();
                await expectImageLoaded(image);
            }
        }
        // Book pages name the book, not the site owner, who is only its translator.
        await page.goto(book.url);
        await expect(page).toHaveTitle(new RegExp(`^${book.zh.title} \\| .*著.*译$`));
        await page.goto(links[0]);
        await expect(page).toHaveTitle(`${chapters[0].title} | ${book.zh.title}`);
        await expect(page.locator('#td-shell-sidebar .td-shell-wordmark')).toHaveText(/译$/);
        // The section menu lists "Translations" once, not every book; the tree below is still the book's.
        await expect(page.locator('.td-shell-root__trigger')).toHaveText('译丛');
        await expect(page.locator(`.td-shell-root__item[href="${book.url}"]`)).toHaveCount(0);
        // Same names and order as the top menu.
        await expect(page.locator('.td-shell-root__item-title')).toHaveText(['论文', '开源', '博客', '译丛']);
        // Descriptions fit on one line: the menu gives no way to read a cut-off one.
        await page.locator('.td-shell-root__trigger').click();
        expect(await page.locator('.td-shell-root__item-desc').evaluateAll(els => els.map(el => el.clientWidth > 0 && el.scrollWidth <= el.clientWidth)))
            .toEqual([true, true, true, true]);
        await page.keyboard.press('Escape');
        expect(await page.locator('.td-shell-root__item').evaluateAll(as => as.map(a => a.getAttribute('href'))))
            .toEqual(['/zh/publications/', '/zh/open-source/', '/zh/blog/', '/zh/translation/']);
        await expect(page.locator(`.td-shell-root__item.td-is-active`)).toHaveAttribute('href', '/zh/translation/');
        await expect(page.locator(`#td-section-nav a[href="${book.url}"]`)).toHaveCount(1);
        const left = selector => page.locator(selector).first().evaluate(el => el.getBoundingClientRect().left);
        expect(await left('#td-section-nav .td-book-number')).toBeCloseTo(await left('#td-section-nav a[href$="/toc/"] > span'), 0);
        await page.goto(`${book.url}copyright/`);
        await expect(page.locator('.td-content')).toContainText('公有领域');
        await expect(page.locator('.td-content')).toContainText('权利通知');
    }
    expect(errors).toEqual([]);
});

test('Paper detail pages in both languages and /research.html redirect work cleanly', async ({ page }) => {
    const errors = trackErrors(page);

    await page.goto(samplePaper);
    await expect(page.locator('h1.ac-paper-title')).toHaveText(withResults.title);
    await expect(page.locator('.ac-takeaway-box')).toContainText(withResults.content.takeaway.text);
    await expect(page.locator('.ac-table').last().locator('tbody tr')).toHaveCount(withResults.content.results.length);
    if (withResults.citation) {
        await expect(page.locator('.ac-paper-article pre.ac-bibtex-code')).toContainText(withResults.citation.key);
    }
    await expect(page.locator('.ac-paper-footer a')).toHaveAttribute('href', '/publications/');

    // Chinese pages show the translated text and keep the English title.
    await page.goto('/zh/publications/');
    await page.locator('.ac-pub-item:visible .ac-pub-title a').first().click();
    await expect(page).toHaveURL(/\/zh\/papers\/[^/]+\.html$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    const zhID = papers.find(p => paperMeta[p.id].htmlPathZh === new URL(page.url()).pathname).id;
    await expect(page.locator('.ac-paper-article')).toHaveAttribute('lang', 'zh-CN');
    await expect(page.locator('.ac-paper-title')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#abstract-heading + p')).toHaveText(zhData.papers[zhID].abstract);
    await expect(page.locator('.ac-breadcrumb')).toContainText('论文');
    await expect(page.locator('.ac-paper-actionbar .ac-bibtex-trigger')).toHaveText('复制 BibTeX');
    await expect(page.locator('.ac-paper-footer a')).toHaveAttribute('href', '/zh/publications/');

    await page.goto('/research.html');
    await page.waitForURL('**/publications/**');
    await expect(page.locator('h1.ac-page-title')).toContainText('Publications');

    expect(errors).toEqual([]);
});

test('Navbar hover dropdown menus display rich icon + description cards in EN and ZH', async ({ page }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 1280, height: 800 });

    for (const route of ['/', '/zh/']) {
        await page.goto(route);
        const menus = page.locator('.td-site-header [data-td-navbar-menu]').filter({ has: page.locator('a.ac-nav-item') });
        const menuCount = await menus.count();
        expect(menuCount).toBeGreaterThan(0);
        for (let i = 0; i < menuCount; i++) {
            const menu = menus.nth(i);
            const panel = menu.locator('[data-td-navbar-panel]');
            await menu.locator('.td-nav-menu__parent-link').hover();
            await expect(panel).toBeVisible();

            const box = await panel.boundingBox();
            expect(box.x).toBeGreaterThanOrEqual(0);
            expect(box.x + box.width).toBeLessThanOrEqual(1280);

            for (const link of await panel.locator('a.ac-nav-item').all()) {
                await expect(link).toBeVisible();
                await expect(link.locator('.ac-nav-item__icon')).toBeVisible();
                await expect(link.locator('.ac-nav-item__title')).not.toBeEmpty();
                await expect(link.locator('.ac-nav-item__desc')).not.toBeEmpty();
                const href = await link.getAttribute('href');
                if (href.startsWith('/')) {
                    expect(href.startsWith('/zh/'), `Menu link changes language: ${href}`).toBe(route === '/zh/');
                    const response = await page.request.get(href);
                    expect(response.ok(), `Broken menu link ${href}`).toBe(true);
                    const id = href.split('#')[1];
                    if (id) expect(await response.text()).toMatch(new RegExp(`id="?${id}["\\s>]`));
                } else {
                    await expect(link).toHaveAttribute('target', '_blank');
                }
            }
        }
    }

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
        '/translation/',
        '/zh/translation/',
        samplePaper, paperPath(withResults, 'zh')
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
    test.slow();
    await page.setViewportSize({ width: 390, height: 844 });
    for (const route of ['/', '/zh/', '/publications/', '/zh/publications/', '/open-source/', '/zh/open-source/', '/blog/', '/zh/translation/', ...bookPages, samplePaper, paperPath(withResults, 'zh')]) {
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
        await box.fill(cited.shortName);
        await page.getByRole('dialog').getByRole('option').filter({ hasText: cited.title }).first().click();
        await expect(page).toHaveURL(paperPath(cited, prefix === '/zh/' ? 'zh' : 'en'));
        await page.goto(prefix);
        await page.keyboard.press('/');
        await box.fill(featured.label);
        await page.getByRole('dialog').getByRole('option').filter({ hasText: featured.label }).first().click();
        await expect(page).toHaveURL(new RegExp(prefix + 'open-source/#(code|models|datasets|benchmarks)-'));
        await expect(page.locator('article:target')).toContainText(featured.label);
    }
});

test('Chinese keywords, mobile filters, exports and shareable publication URLs', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const query = '多模态';
    const target = selected.find(p => zhData.takeaways[p.id] && paperMeta[p.id].keywords.join(' ').includes(query));
    const year = String(target.publication.year);
    const topic = target.topics[0];
    const venue = target.publication.venueGroup;
    const matches = papers.filter(p => String(p.publication.year) === year && p.topics.includes(topic)
        && p.publication.venueGroup === venue && paperMeta[p.id].keywords.join(' ').toLowerCase().includes(query));
    await page.goto(`/zh/publications/?src=demo#year-${year}`);
    await expect(page.locator('#ac-pub-year')).toBeHidden();
    await page.locator('.ac-export summary').click();
    await expect(page.locator('.ac-export a')).toHaveCount(3);
    await expect(page.locator('.ac-export a[download]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.ac-export a[download]')).toBeHidden();
    await page.locator('#ac-scope-full').click();
    await page.locator('#ac-pub-search').fill(query);
    expect(await page.locator('.ac-pub-item:visible').count()).toBeGreaterThan(1);
    await page.locator('#ac-filter-toggle').click();
    await page.locator('#ac-pub-year').selectOption(year);
    await page.locator('#ac-pub-topic').selectOption(topic);
    await page.locator(`.ac-venue-pill[data-venue="${venue}"]`).click();
    const url = new URL(page.url());
    expect(Object.fromEntries(url.searchParams)).toEqual({
        src: 'demo', scope: 'full', q: query, year, topic, venue
    });
    expect(url.hash).toBe(`#year-${year}`);
    await page.goto('/');
    await page.goto(url.href);
    await expect(page.locator('#ac-pub-year')).toHaveValue(year);
    await expect(page.locator('.ac-pub-item:visible')).toHaveCount(matches.length);
    await expect(page.locator('.ac-pub-item:visible').filter({ hasText: target.title }).locator('.ac-takeaway-line')).toHaveText(zhData.takeaways[target.id]);
    await page.locator('#ac-pub-reset').click();
    await expect(page.locator('.ac-pub-item:visible')).toHaveCount(papers.length);
    expect(new URL(page.url()).search).toBe('?src=demo&scope=full');
});

test('A failed live refresh preserves the card and its contribution to totals', async ({ page }) => {
    // The featured card refreshes with 1000 extra stars; the next card in the row fails.
    const failing = catalog.code[1];
    const repo = failing.repo;
    const before = catalog.code.reduce((sum, c) => sum + snapshot.github[c.repo].stars, 0);
    const stars = snapshot.github[repo].stars;
    await page.route('https://**/*', route => {
        const url = route.request().url();
        if (url.endsWith('/' + repo) || url.endsWith('/' + repo + '.json')) return route.abort();
        if (url.includes('api.github.com/repos/')) {
            const id = url.split('/repos/')[1];
            const extra = id === featured.repo ? 1000 : 0;
            return route.fulfill({ json: { stargazers_count: snapshot.github[id].stars + extra } });
        }
        if (url.includes('huggingface.co/api/')) return route.fulfill({ json: { likes: 9 } });
        return route.fallback();
    });
    const failed = page.waitForEvent('requestfailed', req => req.url().endsWith('/' + repo + '.json'));
    await page.goto('/open-source/');
    await failed;
    await expect(page.locator(`#${failing.anchor} .ac-star-count`)).toHaveText(formatCount(stars));
    await expect(page.locator('[data-oss-summary="code"]')).toContainText(formatCount(before + 1000));
    const model = page.locator('#models .ac-hf-btn').first();
    await model.scrollIntoViewIfNeeded();
    await expect(model.locator('.ac-hf-likes')).toHaveText('9');
    await expect(page.locator('[data-oss-summary="models"]')).toContainText(snapshot.summary.modelsDownloadsFormatted);
});

test('The 3D chess automaton cabinet steps, opens and cuts', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/zh/translation/willis/ch04/');
    const cabinet = page.locator('#cabinet-3d');
    await cabinet.scrollIntoViewIfNeeded();
    await expect(cabinet).toHaveClass(/is-ready/, { timeout: 20000 });
    await expect(cabinet.locator('[data-title]')).toHaveText('准备就绪');
    const state = () => cabinet.evaluate(el => ({ ...el.cabinet.model.state }));
    expect(await state()).toMatchObject({ A: 0, flap: 1, player: 1 });
    await cabinet.getByRole('button', { name: '第 5 步：打开大柜' }).click();
    // While the great cupboard is open, the player sits behind the machinery and the false back is down.
    expect(await state()).toMatchObject({ C: 1, D: 1, B: 0, flap: 0, player: 2 });
    await cabinet.getByRole('button', { name: '下一步' }).click();
    expect(await state()).toMatchObject({ B: 0, D: 0, E: 1, F: 1 });
    await cabinet.getByRole('button', { name: '从正面剖开' }).click();
    await expect(cabinet.locator('[data-depth]')).toBeVisible();
    const model = await page.request.get(await cabinet.getByRole('link', { name: /下载模型/ }).getAttribute('href'));
    expect(model.ok()).toBe(true);
    const kit = await page.request.get(await page.getByRole('link', { name: /下载打印文件/ }).getAttribute('href'));
    expect(kit.ok()).toBe(true);
    // The archive holds all thirty parts.
    const names = new Set((await kit.body()).toString('latin1').match(/\d\d-[a-zA-Z0-9-]+\.stl/g));
    expect(names.size).toBe(30);
    expect(errors).toEqual([]);
});

test('Book chapters offer corrections in the page action menu', async ({ page }) => {
    const repo = 'https://github.com/yuhangzang/yuhangzang.github.io';
    const { url, groups } = books[0];
    const chapter = groups.flatMap(group => group.chapters).find(({ n }) => n === 5);
    await page.goto(`${url}ch05/`);
    await page.locator('[data-td-page-actions-toggle]').click();
    const menu = page.locator('[data-td-page-actions-menu]');
    const edit = menu.getByRole('link', { name: '修改本页' });
    await expect(edit).toBeVisible();
    await expect(edit).toHaveAttribute('href', `${repo}/edit/main/content${url}ch05.md`);
    const issue = new URL(await menu.getByRole('link', { name: '反馈错误' }).getAttribute('href'));
    expect(issue.origin + issue.pathname).toBe(`${repo}/issues/new`);
    expect(issue.searchParams.get('title')).toBe(chapter.title);
});

test('Interactive widgets for Lardner, Boole and Smee work without errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    // Lardner: 4-stroke Difference Engine computes 6^5 = 7,776 -> 7^5 = 16,807
    await page.goto('/zh/translation/lardner/ch05/');
    const eng = page.locator('#lardner-engine');
    await expect(eng).toContainText('7,776');
    await eng.locator('[data-full]').click();
    await expect(eng).toContainText('16,807');
    await eng.locator('[data-preset="miracle"]').click();
    for (let i = 0; i < 4; i++) await eng.locator('[data-step]').click();
    await expect(eng).toContainText('100,010,002');

    // Boole: Syllogism elimination produces Barbara and Celarent
    await page.goto('/zh/translation/boole/ch05/');
    const boolW = page.locator('#boole-syllogism');
    await expect(boolW.locator('[data-out]')).toContainText('Barbara');
    await boolW.locator('[data-major]').selectOption('E_YX');
    await expect(boolW.locator('[data-out]')).toContainText('Celarent');

    // Smee: Relational tree and Differential comparator
    await page.goto('/zh/translation/smee/ch06/');
    const smeeW = page.locator('#smee-machine');
    await smeeW.locator('[data-leaf="0100"]').click();
    await expect(smeeW.locator('[data-rel-out]')).toContainText('金属');
    await smeeW.locator('[data-tab="diff"]').click();
    await expect(smeeW.locator('[data-diff-out]')).toContainText('很可能');
    await smeeW.locator('[data-p2="0"]').selectOption('4');
    await expect(smeeW.locator('[data-diff-out]')).toContainText('否（No）');

    expect(errors).toEqual([]);
});
