(() => {
  'use strict';

  // 1. Email deobfuscation
  document.querySelectorAll('.ac-email-link[data-user][data-domain]').forEach(link => {
    const email = `${link.dataset.user}@${link.dataset.domain}`;
    link.setAttribute('href', `mailto:${email}`);
    link.setAttribute('title', email);
  });

  // 2. WeChat QR popover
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

  // 3. Clipboard helper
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

  // Inline BibTeX copy on paper detail pages
  document.querySelectorAll('.ac-inline-copy').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.dataset.copyText || '', btn));
  });

  // 4. Shared BibTeX modal
  const modalOverlay = document.getElementById('ac-bibtex-modal');
  const modalContent = document.getElementById('ac-bibtex-content');
  const modalClose = document.getElementById('ac-bibtex-close');
  const modalCopy = document.getElementById('ac-bibtex-copy');
  const modalDownload = document.getElementById('ac-bibtex-download');
  let activeBibtex = '';
  let lastTrigger = null;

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
    modalClose?.focus();
  }

  function closeBibtexModal() {
    if (!modalOverlay || modalOverlay.hidden) return;
    modalOverlay.hidden = true;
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

  // 5. Publications interactive filtering & Selected/Full scope toggle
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

    let selectedVenue = '';
    let scope = pubPage?.dataset.pubScope || 'selected';

    function setScope(nextScope) {
      scope = nextScope === 'full' ? 'full' : 'selected';
      if (pubPage) pubPage.dataset.pubScope = scope;
      if (scope === 'selected' && selectedVenue) {
        const activePill = venuePills.find(p => p.dataset.venue === selectedVenue);
        if (activePill && activePill.dataset.inSelected === 'false') {
          selectedVenue = '';
          venuePills.forEach(p => {
            const active = (p.dataset.venue || '') === '';
            p.classList.toggle('is-active', active);
            p.setAttribute('aria-pressed', String(active));
          });
        }
      }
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
      const q = (searchInput?.value || '').trim().toLowerCase();
      const year = yearSelect?.value || '';
      const topic = topicSelect?.value || '';
      const hasFilter = Boolean(q || year || topic || selectedVenue);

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

    venuePills.forEach(pill => {
      pill.addEventListener('click', () => {
        selectedVenue = pill.dataset.venue || '';
        venuePills.forEach(p => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });
        applyFilters();
      });
    });

    resetBtn?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (yearSelect) yearSelect.value = '';
      if (topicSelect) topicSelect.value = '';
      selectedVenue = '';
      venuePills.forEach(p => {
        const active = (p.dataset.venue || '') === '';
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      });
      applyFilters();
    });

    // Apply initial scope state cleanly
    applyFilters();
  }

  // 6. Live GitHub Stars, Hugging Face Downloads/Likes & Google Scholar Citations
  (function initMetrics() {
    const citationEls = [...document.querySelectorAll('.ac-citation-count[data-scholar-id]')];
    const gsTotalEls = [...document.querySelectorAll('.ac-gs-total')];
    const gsHindexEls = [...document.querySelectorAll('.ac-gs-hindex')];
    const githubBtns = [...document.querySelectorAll('.ac-github-btn[data-repo]')];
    const hfBtns = [...document.querySelectorAll('.ac-hf-btn[data-hf-type][data-hf-id]')];
    if (!citationEls.length && !gsTotalEls.length && !gsHindexEls.length && !githubBtns.length && !hfBtns.length) return;
    if (navigator.connection?.saveData) return;

    const HOUR = 60 * 60 * 1000;
    const SCHOLAR_URL = 'https://raw.githubusercontent.com/yuhangzang/asset/refs/heads/google-scholar/gs_data.json';
    const requests = new Map();
    let ghApiRateLimited = false;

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

    function formatCount(count) {
      if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
      if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
      return String(count);
    }

    async function getStars(repo) {
      return cachedRequest(`cache:v2:github-stars:${repo}`, 6 * HOUR, scheduleGH, async () => {
        if (!ghApiRateLimited) {
          try {
            const data = await fetchJSON(`https://api.github.com/repos/${repo}`);
            if (!Number.isFinite(data.stargazers_count)) throw new Error('Invalid star count');
            return data.stargazers_count;
          } catch (err) {
            if (err?.status === 403 || err?.status === 429) ghApiRateLimited = true;
          }
        }
        const data = await fetchJSON(`https://img.shields.io/github/stars/${repo}.json`);
        const match = String(data.value).trim().match(/^([\d,.]+)\s*([km]?)$/i);
        if (!match) throw new Error('Invalid badge count');
        const mult = { k: 1000, m: 1000000 }[match[2].toLowerCase()] || 1;
        const count = Number(match[1].replaceAll(',', '')) * mult;
        if (!Number.isFinite(count)) throw new Error('Invalid badge count');
        return Math.round(count);
      });
    }

    async function getHFMetrics(type, id) {
      return cachedRequest(`cache:v2:hf-metrics:${type}:${id}`, 6 * HOUR, scheduleHF, async () => {
        if (type === 'collection') {
          const data = await fetchJSON(`https://huggingface.co/api/collections/${id}`);
          const items = Array.isArray(data.items) ? data.items : [];
          const downloads = items.reduce((sum, item) => sum + (Number(item.downloads) || 0), 0);
          const likes = Number.isFinite(Number(data.upvotes)) ? Number(data.upvotes) : items.reduce((sum, item) => sum + (Number(item.likes) || 0), 0);
          return { downloads, likes };
        }
        const endpoint = type === 'dataset' ? 'datasets' : 'models';
        const data = await fetchJSON(`https://huggingface.co/api/${endpoint}/${id}?expand[]=downloads&expand[]=downloadsAllTime&expand[]=likes`);
        const downloads = Number.isFinite(Number(data.downloadsAllTime))
          ? Number(data.downloadsAllTime)
          : Number.isFinite(Number(data.downloads)) ? Number(data.downloads) : null;
        const likes = Number.isFinite(Number(data.likes)) ? Number(data.likes) : null;
        return { downloads, likes };
      });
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

    const loadedStars = new WeakSet();
    function loadStars(btn) {
      if (loadedStars.has(btn)) return null;
      loadedStars.add(btn);
      const label = btn.querySelector('.ac-star-count');
      return getStars(btn.dataset.repo)
        .then(count => {
          if (label) label.textContent = formatCount(count);
          return count;
        })
        .catch(() => {
          if (label) label.title = 'Star count unavailable';
          return 0;
        });
    }

    const loadedHF = new WeakSet();
    function loadHF(btn) {
      if (loadedHF.has(btn)) return null;
      loadedHF.add(btn);
      const dlEl = btn.querySelector('.ac-hf-downloads');
      const likesEl = btn.querySelector('.ac-hf-likes');
      return getHFMetrics(btn.dataset.hfType, btn.dataset.hfId)
        .then(({ downloads, likes }) => {
          if (dlEl && downloads !== null) dlEl.textContent = formatCount(downloads);
          if (likesEl && likes !== null) likesEl.textContent = formatCount(likes);
          return Number(downloads) || 0;
        })
        .catch(() => {
          btn.title = 'Hugging Face metrics unavailable';
          return 0;
        });
    }

    const ossSummaryEls = new Map(
      [...document.querySelectorAll('[data-oss-summary]')].map(el => [el.dataset.ossSummary, el])
    );

    if (ossSummaryEls.size) {
      const codeEl = ossSummaryEls.get('code');
      if (codeEl && githubBtns.length) {
        Promise.all(githubBtns.map(btn => loadStars(btn) || 0)).then(counts => {
          const sum = counts.reduce((acc, n) => acc + (Number(n) || 0), 0);
          if (sum > 0) {
            codeEl.textContent = `★ ${formatCount(sum)}+ ${codeEl.dataset.unit || 'Stars'}`;
            codeEl.hidden = false;
          }
        });
      }
      for (const secId of ['models', 'datasets', 'benchmarks']) {
        const sumEl = ossSummaryEls.get(secId);
        const secBtns = [...document.querySelectorAll(`#${secId} .ac-hf-btn[data-hf-type][data-hf-id]`)];
        if (sumEl && secBtns.length) {
          Promise.all(secBtns.map(btn => loadHF(btn) || 0)).then(counts => {
            const sum = counts.reduce((acc, n) => acc + (Number(n) || 0), 0);
            if (sum > 0) {
              sumEl.textContent = `↓ ${formatCount(sum)}+ ${sumEl.dataset.unit || 'Downloads'}`;
              sumEl.hidden = false;
            }
          });
        }
      }
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          if (entry.target.matches('.ac-github-btn')) loadStars(entry.target);
          else if (entry.target.matches('.ac-hf-btn')) loadHF(entry.target);
          else loadCitations();
        });
      }, { rootMargin: '600px 0px' });
      citationEls.forEach(el => observer.observe(el));
      gsTotalEls.forEach(el => observer.observe(el));
      gsHindexEls.forEach(el => observer.observe(el));
      if (!ossSummaryEls.size) {
        githubBtns.forEach(btn => observer.observe(btn));
        hfBtns.forEach(btn => observer.observe(btn));
      }
    } else {
      if (citationEls.length || gsTotalEls.length || gsHindexEls.length) loadCitations();
      githubBtns.forEach(loadStars);
      hfBtns.forEach(loadHF);
    }
  })();
})();
