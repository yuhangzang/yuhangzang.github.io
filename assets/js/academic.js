import { formatCount, githubClient, hfMetrics, SCHOLAR_URL } from './metrics.js';

(() => {
  'use strict';

  document.querySelectorAll('.ac-email-link[data-user][data-domain]').forEach(link => {
    const email = `${link.dataset.user}@${link.dataset.domain}`;
    link.setAttribute('href', `mailto:${email}`);
    link.setAttribute('title', email);
  });

  const wechatBtn = document.querySelector('.ac-wechat-trigger');
  const wechatPop = document.getElementById('ac-wechat-qr');
  if (wechatBtn && wechatPop) {
    const closeWechat = () => {
      wechatPop.hidden = true;
      wechatBtn.setAttribute('aria-expanded', 'false');
    };
    wechatBtn.addEventListener('click', event => {
      event.stopPropagation();
      const willOpen = wechatPop.hidden;
      wechatPop.hidden = !willOpen;
      wechatBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', event => {
      if (!wechatPop.hidden && !wechatPop.contains(event.target) && event.target !== wechatBtn) {
        closeWechat();
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !wechatPop.hidden) closeWechat();
    });
  }

  async function copyText(text, button) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (button) {
      const copiedLabel = button.dataset.copiedLabel || 'Copied!';
      const defaultLabel = button.dataset.defaultLabel || button.textContent;
      button.textContent = copiedLabel;
      setTimeout(() => { button.textContent = defaultLabel; }, 1600);
    }
  }

  document.querySelectorAll('.ac-inline-copy').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.dataset.copyText || '', btn));
  });

  const modalOverlay = document.getElementById('ac-bibtex-modal');
  const modalContent = document.getElementById('ac-bibtex-content');
  const modalClose = document.getElementById('ac-bibtex-close');
  const modalCopy = document.getElementById('ac-bibtex-copy');
  const modalDownload = document.getElementById('ac-bibtex-download');
  let activeBibtex = '';
  let lastTrigger = null;
  let inertSiblings = [];

  function openBibtexModal(trigger) {
    if (!modalOverlay || !modalContent) return;
    activeBibtex = trigger.dataset.bibtex || '';
    lastTrigger = trigger;
    modalContent.textContent = activeBibtex;
    if (modalDownload) {
      if (trigger.dataset.bibpath) {
        modalDownload.href = trigger.dataset.bibpath;
        modalDownload.download = trigger.dataset.bibfile || 'citation.bib';
        modalDownload.hidden = false;
      } else {
        modalDownload.hidden = true;
      }
    }
    modalOverlay.hidden = false;
    // Keep keyboard focus and screen readers inside the dialog while it is open.
    inertSiblings = [...modalOverlay.parentElement.children].filter(el => el !== modalOverlay && !el.inert);
    for (const el of inertSiblings) el.inert = true;
    modalClose?.focus();
  }

  function closeBibtexModal() {
    if (!modalOverlay || modalOverlay.hidden) return;
    modalOverlay.hidden = true;
    for (const el of inertSiblings) el.inert = false;
    inertSiblings = [];
    lastTrigger?.focus();
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('.ac-bibtex-trigger');
    if (trigger) {
      event.preventDefault();
      openBibtexModal(trigger);
    }
  });

  modalClose?.addEventListener('click', closeBibtexModal);
  modalOverlay?.addEventListener('click', event => {
    if (event.target === modalOverlay) closeBibtexModal();
  });
  modalCopy?.addEventListener('click', () => copyText(activeBibtex, modalCopy));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeBibtexModal();
  });

  const pubListRoot = document.getElementById('ac-pub-list');
  if (pubListRoot) {
    const pubPage = document.getElementById('ac-pub-page');
    const leadEl = document.getElementById('ac-pub-lead');
    const searchInput = document.getElementById('ac-pub-search');
    const yearSelect = document.getElementById('ac-pub-year');
    const topicSelect = document.getElementById('ac-pub-topic');
    const resetBtn = document.getElementById('ac-pub-reset');
    const statusEl = document.getElementById('ac-pub-status');
    const emptyEl = document.getElementById('ac-pub-empty');
    const emptySwitchBtn = document.getElementById('ac-empty-switch-full');
    const scopeBtns = [...document.querySelectorAll('.ac-scope-btn')];
    const showFullInline = document.getElementById('ac-show-full-inline');
    const showFullBottom = document.getElementById('ac-show-full-bottom');
    const venuePills = [...document.querySelectorAll('.ac-venue-pill')];
    const items = [...pubListRoot.querySelectorAll('.ac-pub-item')];
    const groups = [...pubListRoot.querySelectorAll('.ac-year-group')];
    const isZh = document.documentElement.lang.toLowerCase().startsWith('zh');

    const toggle = document.getElementById('ac-filter-toggle');
    const panel = toggle.closest('.ac-filter-panel');
    const exports = pubPage.querySelector('.ac-export');
    let selectedVenue = '';
    let scope = 'selected';

    function expandFilters(open) {
      toggle.setAttribute('aria-expanded', String(open));
      panel.dataset.expanded = String(open);
    }
    toggle.addEventListener('click', () => expandFilters(panel.dataset.expanded !== 'true'));
    document.addEventListener('click', event => {
      if (!exports.contains(event.target)) exports.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && exports.open) {
        exports.open = false;
        exports.querySelector('summary').focus();
      }
    });

    function selectVenue(venue) {
      const chosen = venuePills.find(p => p.dataset.venue === venue);
      selectedVenue = chosen && (scope === 'full' || chosen.dataset.inSelected === 'true') ? venue : '';
      for (const pill of venuePills) {
        const active = pill.dataset.venue === selectedVenue;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-pressed', String(active));
      }
    }

    function setScope(nextScope) {
      scope = nextScope === 'full' ? 'full' : 'selected';
      pubPage.dataset.pubScope = scope;
      selectVenue(selectedVenue);
      scopeBtns.forEach(btn => {
        const active = btn.dataset.scope === scope;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      if (leadEl) {
        const key = scope === 'full'
          ? (isZh ? 'leadFullZh' : 'leadFullEn')
          : (isZh ? 'leadSelectedZh' : 'leadSelectedEn');
        if (leadEl.dataset[key]) leadEl.textContent = leadEl.dataset[key];
      }
      applyFilters();
    }

    function applyFilters() {
      const q = searchInput.value.trim().toLowerCase();
      const year = yearSelect?.value || '';
      const topic = topicSelect?.value || '';
      const hasFilter = Boolean(q || year || topic || selectedVenue);

      panel.dataset.filtered = String(hasFilter);
      const url = new URL(location.href);
      const values = { scope: scope === 'full' ? scope : '', q: searchInput.value.trim(), year, topic, venue: selectedVenue };
      for (const [key, value] of Object.entries(values)) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      if (url.href !== location.href) history.replaceState(history.state, '', url);

      let shown = 0;
      let scopeTotal = 0;
      let fullMatches = 0;

      for (const item of items) {
        const inScope = scope === 'full' || item.dataset.selected === 'true';
        if (inScope) scopeTotal += 1;

        const matchQ = !q || (item.dataset.search || '').includes(q);
        const matchYear = !year || item.dataset.year === year;
        const matchTopic = !topic || (item.dataset.topics || '').split('|').includes(topic);
        const matchVenue = !selectedVenue || item.dataset.venue === selectedVenue;
        const matchesFilter = matchQ && matchYear && matchTopic && matchVenue;
        if (matchesFilter) fullMatches += 1;

        const visible = inScope && matchesFilter;
        item.hidden = !visible;
        if (visible) shown += 1;
      }

      for (const group of groups) {
        const anyVisible = group.querySelector('.ac-pub-item:not([hidden])') !== null;
        group.hidden = !anyVisible;
      }

      if (emptyEl) emptyEl.hidden = shown > 0;
      if (emptySwitchBtn) emptySwitchBtn.hidden = !(shown === 0 && scope === 'selected' && fullMatches > 0);
      if (resetBtn) resetBtn.hidden = !hasFilter;
      if (statusEl) {
        const tplKey = scope === 'full'
          ? (isZh ? 'tplFullZh' : 'tplFullEn')
          : (isZh ? 'tplSelectedZh' : 'tplSelectedEn');
        statusEl.textContent = (statusEl.dataset[tplKey] || 'Showing {shown} of {total}')
          .replace('{shown}', String(shown))
          .replace('{total}', String(scopeTotal));
      }
    }

    scopeBtns.forEach(btn => btn.addEventListener('click', () => setScope(btn.dataset.scope)));
    showFullInline?.addEventListener('click', () => setScope('full'));
    showFullBottom?.addEventListener('click', () => setScope('full'));
    emptySwitchBtn?.addEventListener('click', () => setScope('full'));

    searchInput?.addEventListener('input', applyFilters);
    yearSelect?.addEventListener('change', applyFilters);
    topicSelect?.addEventListener('change', applyFilters);

    venuePills.forEach(pill => pill.addEventListener('click', () => {
      selectVenue(pill.dataset.venue);
      applyFilters();
    }));

    resetBtn.addEventListener('click', () => {
      searchInput.value = yearSelect.value = topicSelect.value = '';
      selectVenue('');
      applyFilters();
      searchInput.focus();
    });

    function restoreFilters() {
      const params = new URLSearchParams(location.search);
      searchInput.value = params.get('q') || '';
      for (const [key, select] of [['year', yearSelect], ['topic', topicSelect]]) {
        const value = params.get(key);
        select.value = [...select.options].some(o => o.value === value) ? value : '';
      }
      selectedVenue = params.get('venue') || '';
      setScope(params.get('scope'));
      expandFilters(Boolean(yearSelect.value || topicSelect.value || selectedVenue));
    }
    window.addEventListener('popstate', restoreFilters);
    restoreFilters();
  }

  const catalog = document.getElementById('ac-catalog');
  if (catalog) {
    const rows = [...catalog.children];
    const panel = document.getElementById('ac-catalog-filters');
    const search = panel.querySelector('input'), selects = [...panel.querySelectorAll('select')];
    const status = document.getElementById('ac-catalog-status'), reset = document.getElementById('ac-catalog-reset');
    const empty = document.getElementById('ac-catalog-empty'), toggle = document.getElementById('ac-filter-toggle');
    const expand = open => {
      panel.dataset.expanded = String(open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    function filterBooks() {
      const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
      const chosen = selects.filter(select => select.value);
      const url = new URL(location.href);
      for (const field of [search, ...selects]) {
        const value = field.value.trim();
        if (value) url.searchParams.set(field.name, value);
        else url.searchParams.delete(field.name);
      }
      if (url.href !== location.href) history.replaceState(history.state, '', url);

      let shown = 0;
      for (const row of rows) {
        row.hidden = !(words.every(word => row.dataset.search.includes(word))
          && chosen.every(select => row.dataset[select.name].split('|').includes(select.value)));
        if (!row.hidden) shown += 1;
      }
      const filtered = words.length + chosen.length > 0;
      panel.dataset.filtered = String(filtered);
      reset.hidden = !filtered;
      empty.hidden = shown > 0;
      status.textContent = (filtered ? status.dataset.filtered : status.dataset.all).replace('{shown}', shown);
    }

    function restoreBooks() {
      const params = new URLSearchParams(location.search);
      search.value = params.get('q') || '';
      for (const select of selects) {
        const value = params.get(select.name);
        select.value = [...select.options].some(option => option.value === value) ? value : '';
      }
      expand(selects.some(select => select.value));
      filterBooks();
    }

    toggle.addEventListener('click', () => expand(panel.dataset.expanded !== 'true'));
    search.addEventListener('input', filterBooks);
    selects.forEach(select => select.addEventListener('change', filterBooks));
    reset.addEventListener('click', () => {
      for (const field of [search, ...selects]) field.value = '';
      filterBooks();
      search.focus();
    });
    window.addEventListener('popstate', restoreBooks);
    restoreBooks();
  }

  // The current total combines refreshed cards with exact build-time counters
  // for every other visible card. Rounded labels are never used for arithmetic.
  const areaButtons = [...document.querySelectorAll('.ac-area-filters button')];
  const sections = [...document.querySelectorAll('[data-oss-summary]')].map(summary => {
    const id = summary.dataset.ossSummary;
    const group = document.getElementById(id);
    return { group, summary, link: summary.closest('a'), cards: [...group.querySelectorAll('article')] };
  });

  function updateTotal({ group, summary, link, cards }) {
    const visible = cards.filter(card => !card.hidden);
    group.hidden = link.hidden = !visible.length;
    link.querySelector('.ac-metric-value').textContent = String(visible.length);
    const counts = visible.map(card => card.querySelector('[data-count]').dataset.count);
    summary.hidden = !counts.length || counts.some(n => !n || !Number.isFinite(Number(n)));
    if (!summary.hidden) {
      const sum = counts.reduce((total, count) => total + Number(count), 0);
      const prefix = group.id === 'code' ? '★' : '↓';
      summary.textContent = `${prefix} ${formatCount(sum)}+ ${summary.dataset.unit}`;
    }
  }

  function chooseArea(area) {
    for (const button of areaButtons) {
      const active = button.dataset.area === area;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    for (const section of sections) {
      for (const card of section.cards) card.hidden = !!area && card.dataset.area !== area;
      updateTotal(section);
    }
  }
  areaButtons.forEach(button => button.addEventListener('click', () => {
    chooseArea(button.dataset.area);
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  }));
  if (sections.length) {
    window.addEventListener('hashchange', () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.closest('[hidden]')) {
        chooseArea('');
        target.scrollIntoView();
      }
    });
  }

  (function initMetrics() {
    const citationEls = [...document.querySelectorAll('.ac-citation-count[data-scholar-id]')];
    const gsTotalEls = [...document.querySelectorAll('.ac-gs-total')];
    const gsHindexEls = [...document.querySelectorAll('.ac-gs-hindex')];
    const githubBtns = [...document.querySelectorAll('.ac-github-btn[data-repo]')];
    const hfBtns = [...document.querySelectorAll('.ac-hf-btn[data-hf-type][data-hf-id]')];
    if (!citationEls.length && !gsTotalEls.length && !gsHindexEls.length && !githubBtns.length && !hfBtns.length) return;
    if (navigator.connection?.saveData) return;

    const HOUR = 60 * 60 * 1000;
    const requests = new Map();
    const fetchStars = githubClient(fetchJSON);

    const storage = (() => {
      try {
        const k = '__ac_cache_probe__';
        localStorage.setItem(k, '1');
        localStorage.removeItem(k);
        return localStorage;
      } catch {
        try { return sessionStorage; } catch { return null; }
      }
    })();

    const cache = {
      get(key, maxAge) {
        if (!storage) return null;
        try {
          const entry = JSON.parse(storage.getItem(key));
          if (entry && typeof entry.timestamp === 'number' && Date.now() - entry.timestamp < maxAge) {
            return entry.value;
          }
          storage.removeItem(key);
        } catch {}
        return null;
      },
      set(key, value) {
        if (!storage) return;
        try { storage.setItem(key, JSON.stringify({ value, timestamp: Date.now() })); } catch {}
      }
    };

    function createQueue(limit) {
      const q = [];
      let active = 0;
      const drain = () => {
        while (active < limit && q.length) {
          const { task, resolve, reject } = q.shift();
          active += 1;
          Promise.resolve().then(task).then(resolve, reject).finally(() => { active -= 1; drain(); });
        }
      };
      return task => new Promise((resolve, reject) => {
        q.push({ task, resolve, reject });
        drain();
      });
    }

    // Separate concurrency pools so Hugging Face & Scholar never wait behind GitHub requests
    const scheduleGH = createQueue(4);
    const scheduleHF = createQueue(6);

    async function fetchJSON(url) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          const err = new Error(`HTTP ${response.status}`);
          err.status = response.status;
          throw err;
        }
        return await response.json();
      } finally {
        clearTimeout(timer);
      }
    }

    function cachedRequest(key, age, scheduler, task) {
      const hit = cache.get(key, age);
      if (hit !== null) return Promise.resolve(hit);
      if (!requests.has(key)) {
        const req = scheduler(task).then(val => {
          cache.set(key, val);
          return val;
        }).catch(err => {
          requests.delete(key);
          throw err;
        });
        requests.set(key, req);
      }
      return requests.get(key);
    }

    function getStars(repo) {
      return cachedRequest(`cache:v2:github-stars:${repo}`, 6 * HOUR, scheduleGH, () => fetchStars(repo));
    }

    function getHFMetrics(type, id) {
      return cachedRequest(`cache:v2:hf-metrics:${type}:${id}`, 6 * HOUR, scheduleHF,
        () => hfMetrics(type, id, fetchJSON));
    }

    let citationsStarted = false;
    function loadCitations() {
      if (citationsStarted) return;
      citationsStarted = true;
      cachedRequest('cache:v2:gs-data', 6 * HOUR, scheduleHF, async () => {
        const data = await fetchJSON(SCHOLAR_URL);
        if (!Array.isArray(data.publications)) throw new Error('Invalid citation data');
        return data;
      }).then(data => {
        const counts = new Map(data.publications.map(pub => [pub.key, pub.citations]));
        citationEls.forEach(el => {
          const id = el.dataset.scholarId;
          const count = counts.get(id);
          if (Number.isFinite(Number(count))) {
            el.textContent = formatCount(Number(count));
          } else if (el.textContent.trim() === '--') {
            el.textContent = '0';
          }
        });
        const total = Number.isFinite(Number(data.total_citations))
          ? Number(data.total_citations)
          : data.publications.reduce((sum, pub) => sum + (Number(pub.citations) || 0), 0);
        if (total > 0) {
          gsTotalEls.forEach(el => {
            el.textContent = `${formatCount(total)}+`;
            el.hidden = false;
          });
        }
        if (Number.isFinite(Number(data.h_index))) {
          gsHindexEls.forEach(el => {
            el.textContent = `h-index ${data.h_index}`;
            el.hidden = false;
          });
        }
      }).catch(() => {
        citationEls.forEach(el => { el.title = 'Citation count unavailable'; });
      });
    }

    async function refreshCard(button) {
      try {
        let count;
        if (button.dataset.repo) {
          count = await getStars(button.dataset.repo);
          button.querySelector('.ac-star-count').textContent = formatCount(count);
        } else {
          const metrics = await getHFMetrics(button.dataset.hfType, button.dataset.hfId);
          count = metrics.downloads;
          if (Number.isFinite(count)) button.querySelector('.ac-hf-downloads').textContent = formatCount(count);
          if (Number.isFinite(metrics.likes)) button.querySelector('.ac-hf-likes').textContent = formatCount(metrics.likes);
        }
        if (!Number.isFinite(count) || !button.hasAttribute('data-count')) return;
        button.dataset.count = String(count);
        const section = sections.find(entry => entry.group.contains(button));
        if (section) updateTotal(section);
      } catch {
        // The original HTML still holds the last known count and its label.
      }
    }

    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.matches('.ac-github-btn, .ac-hf-btn')) refreshCard(target);
        else loadCitations();
      }
    }, { rootMargin: '250px 0px' });
    for (const el of [...citationEls, ...gsTotalEls, ...gsHindexEls, ...githubBtns, ...hfBtns]) {
      observer.observe(el);
    }
  })();

  // Auto-open folded <details> blocks (such as #code-Plane) when targeted by a hash link.
  (() => {
    const openFoldTarget = raw => {
      if (!raw) return;
      let el = document.getElementById(raw);
      if (!el) {
        try { el = document.getElementById(decodeURIComponent(raw)); } catch { return; }
      }
      const fold = el && (el.matches('details') ? el : el.closest('details'));
      if (fold && !fold.open) fold.open = true;
    };
    if (location.hash.length > 1) openFoldTarget(location.hash.slice(1));
    window.addEventListener('hashchange', () => openFoldTarget(location.hash.slice(1)));
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (link && link.hash.length > 1) openFoldTarget(link.hash.slice(1));
    });
  })();
})();
