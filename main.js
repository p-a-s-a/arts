/**
 * ============================================================================
 * RENRIVAL — Interactive Gallery, Zoomable Lightbox & Editorial Reader
 * Pure Vanilla JavaScript · Zero Dependencies
 * ============================================================================
 */
(() => {
  'use strict';

  const DATA = window.RENRIVAL_DATA;
  if (!DATA) return;

  const { site, artworks, essays } = DATA;

  // --------------------------------------------------------------------------
  // State
  // --------------------------------------------------------------------------
  const state = {
    activeCategory: 'All',
    activeTag: 'All',
    filteredArtworks: [...artworks],
    lightboxIndex: -1,
    zoom: 1,
    panX: 0,
    panY: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragOriginX: 0,
    dragOriginY: 0,
    didDragMove: false,
    readerEssayId: null,
    readerFontPx: 17.2,
    lastFocusEl: null,
  };

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const els = {
    header: document.getElementById('site-header'),
    menuToggle: document.getElementById('menu-toggle'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    navLinks: document.querySelectorAll('.nav-link'),
    mobileLinks: document.querySelectorAll('.mobile-nav-link'),

    galleryFilters: document.getElementById('gallery-filters'),
    galleryCount: document.getElementById('gallery-count'),
    galleryGrid: document.getElementById('gallery-grid'),

    journalFilters: document.getElementById('journal-filters'),
    journalCount: document.getElementById('journal-count'),
    journalFeaturedSlot: document.getElementById('journal-featured-slot'),
    essayList: document.getElementById('essay-list'),

    contactEmailLink: document.getElementById('contact-email-link'),
    copyEmailBtn: document.getElementById('copy-email-btn'),
    socialDirectory: document.getElementById('social-directory'),
    contactForm: document.getElementById('contact-form'),
    formStatus: document.getElementById('form-status'),
    footerYear: document.getElementById('footer-year'),

    // Lightbox
    lightbox: document.getElementById('lightbox'),
    lbBody: document.getElementById('lb-body'),
    lbStage: document.getElementById('lb-stage'),
    lbImgWrap: document.getElementById('lb-img-wrap'),
    lbImg: document.getElementById('lb-img'),
    lbCode: document.getElementById('lb-code'),
    lbIndex: document.getElementById('lb-index'),
    lbZoomOut: document.getElementById('lb-zoom-out'),
    lbZoomIn: document.getElementById('lb-zoom-in'),
    lbZoomReset: document.getElementById('lb-zoom-reset'),
    lbZoomReadout: document.getElementById('lb-zoom-readout'),
    lbInfoToggle: document.getElementById('lb-info-toggle'),
    lbClose: document.getElementById('lb-close'),
    lbPrev: document.getElementById('lb-prev'),
    lbNext: document.getElementById('lb-next'),
    lbCategory: document.getElementById('lb-category'),
    lbTitle: document.getElementById('lb-title'),
    lbNote: document.getElementById('lb-note'),
    lbSpecCode: document.getElementById('lb-spec-code'),
    lbSpecSeries: document.getElementById('lb-spec-series'),
    lbSpecYear: document.getElementById('lb-spec-year'),
    lbSpecMedium: document.getElementById('lb-spec-medium'),
    lbSpecDim: document.getElementById('lb-spec-dim'),

    // Reader Modal
    readerModal: document.getElementById('reader-modal'),
    readerClose: document.getElementById('reader-close'),
    readerFontDec: document.getElementById('reader-font-dec'),
    readerFontInc: document.getElementById('reader-font-inc'),
    readerShare: document.getElementById('reader-share'),
    readerProgressBar: document.getElementById('reader-progress-bar'),
    readerMeta: document.getElementById('reader-meta'),
    readerTitle: document.getElementById('reader-title'),
    readerStandfirst: document.getElementById('reader-standfirst'),
    readerTags: document.getElementById('reader-tags'),
    readerImg: document.getElementById('reader-img'),
    readerCaption: document.getElementById('reader-caption'),
    readerContent: document.getElementById('reader-content'),
    readerFooterNav: document.getElementById('reader-footer-nav'),
  };

  // --------------------------------------------------------------------------
  // Utilities
  // --------------------------------------------------------------------------
  const escapeHTML = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const pad2 = (n) => String(n).padStart(2, '0');
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const lockBodyScroll = () => document.body.classList.add('modal-open');
  const unlockBodyScroll = () => {
    const anyOpen =
      els.lightbox.classList.contains('is-open') ||
      els.readerModal.classList.contains('is-open') ||
      els.mobileDrawer.classList.contains('is-open');
    if (!anyOpen) document.body.classList.remove('modal-open');
  };

  const setHash = (value) => {
    if (window.history && window.history.replaceState) {
      const target = value ? `#${value}` : `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, '', target);
    }
  };

  const INLINE_ARTWORKS = window.RENRIVAL_INLINE_ARTWORKS || {};

  function setImageWithFallback(imgEl, primarySrc, fallbackId) {
    if (!imgEl) return;
    const fallbackSrc = fallbackId ? INLINE_ARTWORKS[fallbackId] : '';
    imgEl.dataset.fallbackId = fallbackId || '';
    imgEl.dataset.fallbackApplied = '0';

    imgEl.onerror = () => {
      if (fallbackSrc && imgEl.dataset.fallbackApplied !== '1') {
        imgEl.dataset.fallbackApplied = '1';
        imgEl.src = fallbackSrc;
      }
    };

    if (primarySrc) {
      imgEl.src = primarySrc;
    }

    if (imgEl.complete && imgEl.naturalWidth === 0 && fallbackSrc) {
      imgEl.dataset.fallbackApplied = '1';
      imgEl.src = fallbackSrc;
    }
  }

  function bindImageFallbacks(root = document) {
    root.querySelectorAll('img[data-fallback-id]').forEach((imgEl) => {
      const id = imgEl.dataset.fallbackId;
      const fallbackSrc = INLINE_ARTWORKS[id];
      if (!fallbackSrc) return;

      imgEl.onerror = () => {
        if (imgEl.dataset.fallbackApplied !== '1') {
          imgEl.dataset.fallbackApplied = '1';
          imgEl.src = fallbackSrc;
        }
      };

      if (imgEl.complete && imgEl.naturalWidth === 0) {
        imgEl.dataset.fallbackApplied = '1';
        imgEl.src = fallbackSrc;
      }
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  // --------------------------------------------------------------------------
  // Header, Scroll Spy & Mobile Navigation
  // --------------------------------------------------------------------------
  function initNavigation() {
    const onScroll = () => {
      els.header.classList.toggle('is-scrolled', window.scrollY > 36);
      if (window.scrollY < 260) {
        els.navLinks.forEach((link) => link.classList.remove('is-active'));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Active nav highlight via IntersectionObserver
    const sections = ['gallery', 'journal', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const spy = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            els.navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.nav === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));

    const toggleMobile = (forceClose = false) => {
      const open = forceClose ? false : !els.mobileDrawer.classList.contains('is-open');
      els.mobileDrawer.classList.toggle('is-open', open);
      els.mobileDrawer.setAttribute('aria-hidden', String(!open));
      els.menuToggle.setAttribute('aria-expanded', String(open));
      if (open) lockBodyScroll();
      else unlockBodyScroll();
    };

    els.menuToggle.addEventListener('click', () => toggleMobile());
    els.mobileLinks.forEach((link) => link.addEventListener('click', () => toggleMobile(true)));

    // Hero inspect CTA
    const heroInspectBtn = document.getElementById('hero-inspect-btn');
    if (heroInspectBtn) {
      heroInspectBtn.addEventListener('click', () => {
        const targetId = heroInspectBtn.dataset.openArtwork;
        if (state.activeCategory !== 'All') {
          state.activeCategory = 'All';
          renderGalleryFilters();
          renderGallery();
        }
        const idx = state.filteredArtworks.findIndex((a) => a.id === targetId);
        openLightbox(idx >= 0 ? idx : 0, heroInspectBtn);
      });
    }
  }

  // --------------------------------------------------------------------------
  // Reveal Animations
  // --------------------------------------------------------------------------
  let revealObserver;
  function initRevealObserver() {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
  }

  // --------------------------------------------------------------------------
  // 01 / ART GALLERY & CATEGORY FILTERING
  // --------------------------------------------------------------------------
  function getCategories() {
    const cats = ['All'];
    artworks.forEach((a) => {
      if (!cats.includes(a.category)) cats.push(a.category);
    });
    return cats;
  }

  function renderGalleryFilters() {
    const categories = getCategories();
    els.galleryFilters.innerHTML = categories
      .map((cat) => {
        const pressed = cat === state.activeCategory;
        const count =
          cat === 'All'
            ? artworks.length
            : artworks.filter((a) => a.category === cat).length;
        return `
          <button
            class="filter-btn"
            type="button"
            data-category="${escapeHTML(cat)}"
            aria-pressed="${pressed}"
          >
            ${escapeHTML(cat)} <span style="opacity:0.55">(${pad2(count)})</span>
          </button>
        `;
      })
      .join('');

    els.galleryFilters.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.category;
        renderGalleryFilters();
        renderGallery();
      });
    });
  }

  function renderGallery() {
    state.filteredArtworks =
      state.activeCategory === 'All'
        ? [...artworks]
        : artworks.filter((a) => a.category === state.activeCategory);

    const count = state.filteredArtworks.length;
    els.galleryCount.textContent = `${pad2(count)} ${count === 1 ? 'Work' : 'Works'}`;

    els.galleryGrid.innerHTML = state.filteredArtworks
      .map((art, index) => {
        const layoutClass =
          art.layout === 'wide'
            ? 'is-wide'
            : art.layout === 'tall'
              ? 'is-tall'
              : 'is-standard';
        return `
          <article class="artwork-card ${layoutClass}">
            <button
              class="artwork-frame-btn"
              type="button"
              data-artwork-index="${index}"
              aria-label="Inspect ${escapeHTML(art.title)} in zoomable lightbox"
            >
              <div class="artwork-viewport" style="aspect-ratio: ${escapeHTML(art.aspect || '4 / 3')};">
                <img
                  src="${escapeHTML(art.image)}"
                  data-fallback-id="${escapeHTML(art.id)}"
                  alt="${escapeHTML(art.alt)}"
                  loading="eager"
                >
                <span class="artwork-inspect-hint" aria-hidden="true">Inspect &plus;</span>
              </div>
              <div class="artwork-placard">
                <div>
                  <div class="artwork-meta-top">
                    <span class="artwork-code">${escapeHTML(art.code)}</span>
                    <span>&middot;</span>
                    <span>${escapeHTML(art.category)}</span>
                  </div>
                  <h3 class="artwork-title">${escapeHTML(art.title)}</h3>
                </div>
                <span class="artwork-year">${escapeHTML(art.year)}</span>
              </div>
            </button>
          </article>
        `;
      })
      .join('');

    bindImageFallbacks(els.galleryGrid);

    els.galleryGrid.querySelectorAll('.artwork-frame-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.artworkIndex);
        openLightbox(idx, btn);
      });
    });
  }

  // --------------------------------------------------------------------------
  // ZOOMABLE & PANNABLE LIGHTBOX VIEWER
  // --------------------------------------------------------------------------
  function applyLightboxTransform() {
    els.lbImgWrap.style.transform = `translate3d(${state.panX}px, ${state.panY}px, 0) scale(${state.zoom})`;
    els.lbZoomReadout.textContent = `${Math.round(state.zoom * 100)}%`;
    els.lbStage.classList.toggle('is-zoomed', state.zoom > 1.01);
  }

  function clampPan() {
    if (state.zoom <= 1.01) {
      state.panX = 0;
      state.panY = 0;
      return;
    }
    const stageRect = els.lbStage.getBoundingClientRect();
    const imgRect = els.lbImg.getBoundingClientRect();
    // Base unscaled size approximation
    const baseW = imgRect.width / state.zoom;
    const baseH = imgRect.height / state.zoom;
    const maxX = Math.max(0, (baseW * state.zoom - stageRect.width * 0.82) / 2);
    const maxY = Math.max(0, (baseH * state.zoom - stageRect.height * 0.82) / 2);
    state.panX = clamp(state.panX, -maxX, maxX);
    state.panY = clamp(state.panY, -maxY, maxY);
  }

  function setZoom(nextZoom, resetPanIfOne = true) {
    state.zoom = clamp(Number(nextZoom.toFixed(2)), 1, 3.5);
    if (state.zoom <= 1.01 && resetPanIfOne) {
      state.zoom = 1;
      state.panX = 0;
      state.panY = 0;
    } else {
      clampPan();
    }
    applyLightboxTransform();
  }

  function populateLightbox(index) {
    const total = state.filteredArtworks.length;
    if (!total) return;

    state.lightboxIndex = (index + total) % total;
    const art = state.filteredArtworks[state.lightboxIndex];

    state.zoom = 1;
    state.panX = 0;
    state.panY = 0;
    applyLightboxTransform();

    setImageWithFallback(els.lbImg, art.image, art.id);
    els.lbImg.alt = art.alt;
    els.lbCode.textContent = art.code;
    els.lbIndex.textContent = `${pad2(state.lightboxIndex + 1)} / ${pad2(total)}`;
    els.lbCategory.textContent = art.category;
    els.lbTitle.textContent = art.title;
    els.lbNote.textContent = art.note;
    els.lbSpecCode.textContent = art.code;
    els.lbSpecSeries.textContent = art.series;
    els.lbSpecYear.textContent = art.year;
    els.lbSpecMedium.textContent = art.medium;
    els.lbSpecDim.textContent = art.dimensions;

    setHash(`work=${art.id}`);
  }

  function openLightbox(index, triggerEl = null) {
    state.lastFocusEl = triggerEl || document.activeElement;
    populateLightbox(index);
    els.lightbox.classList.add('is-open');
    els.lightbox.setAttribute('aria-hidden', 'false');
    lockBodyScroll();
    els.lbClose.focus();
  }

  function closeLightbox() {
    if (!els.lightbox.classList.contains('is-open')) return;
    els.lightbox.classList.remove('is-open');
    els.lightbox.setAttribute('aria-hidden', 'true');
    state.lightboxIndex = -1;
    setHash('');
    unlockBodyScroll();
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
      state.lastFocusEl.focus();
    }
  }

  function initLightboxEvents() {
    els.lbClose.addEventListener('click', closeLightbox);
    els.lbPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      populateLightbox(state.lightboxIndex - 1);
    });
    els.lbNext.addEventListener('click', (e) => {
      e.stopPropagation();
      populateLightbox(state.lightboxIndex + 1);
    });

    els.lbZoomIn.addEventListener('click', () => setZoom(state.zoom + 0.5));
    els.lbZoomOut.addEventListener('click', () => setZoom(state.zoom - 0.5));
    els.lbZoomReset.addEventListener('click', () => setZoom(1));

    els.lbInfoToggle.addEventListener('click', () => {
      const collapsed = els.lbBody.classList.toggle('info-collapsed');
      els.lbInfoToggle.setAttribute('aria-pressed', String(!collapsed));
    });

    // Mouse wheel zoom inside stage
    els.lbStage.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.35 : -0.35;
        setZoom(state.zoom + delta);
      },
      { passive: false }
    );

    // Pointer drag-to-pan + click-to-toggle zoom
    els.lbStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.lb-nav')) return;
      state.didDragMove = false;
      if (state.zoom > 1.01) {
        state.isDragging = true;
        state.dragStartX = e.clientX;
        state.dragStartY = e.clientY;
        state.dragOriginX = state.panX;
        state.dragOriginY = state.panY;
        els.lbStage.classList.add('is-dragging');
        els.lbStage.setPointerCapture(e.pointerId);
      }
    });

    els.lbStage.addEventListener('pointermove', (e) => {
      if (!state.isDragging) return;
      const dx = e.clientX - state.dragStartX;
      const dy = e.clientY - state.dragStartY;
      if (Math.hypot(dx, dy) > 4) state.didDragMove = true;
      state.panX = state.dragOriginX + dx;
      state.panY = state.dragOriginY + dy;
      clampPan();
      applyLightboxTransform();
    });

    const endDrag = (e) => {
      if (!state.isDragging) return;
      state.isDragging = false;
      els.lbStage.classList.remove('is-dragging');
      if (els.lbStage.hasPointerCapture && els.lbStage.hasPointerCapture(e.pointerId)) {
        els.lbStage.releasePointerCapture(e.pointerId);
      }
    };

    els.lbStage.addEventListener('pointerup', endDrag);
    els.lbStage.addEventListener('pointercancel', endDrag);

    // Click image area to toggle between 100% and 200% zoom (if user didn't drag)
    els.lbStage.addEventListener('click', (e) => {
      if (e.target.closest('.lb-nav')) return;
      if (state.didDragMove) {
        state.didDragMove = false;
        return;
      }
      if (state.zoom <= 1.05) {
        const rect = els.lbStage.getBoundingClientRect();
        const offsetX = e.clientX - (rect.left + rect.width / 2);
        const offsetY = e.clientY - (rect.top + rect.height / 2);
        state.panX = -offsetX * 0.7;
        state.panY = -offsetY * 0.7;
        setZoom(2.0, false);
      } else {
        setZoom(1, true);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 02 / JOURNAL & TAG FILTERING
  // --------------------------------------------------------------------------
  function getTags() {
    const tags = ['All'];
    essays.forEach((essay) => {
      essay.tags.forEach((t) => {
        if (!tags.includes(t)) tags.push(t);
      });
    });
    return tags;
  }

  function renderJournalFilters() {
    const tags = getTags();
    els.journalFilters.innerHTML = tags
      .map((tag) => {
        const pressed = tag === state.activeTag;
        const label = tag === 'All' ? 'All Essays' : tag;
        return `
          <button
            class="filter-btn"
            type="button"
            data-tag="${escapeHTML(tag)}"
            aria-pressed="${pressed}"
          >
            ${escapeHTML(label)}
          </button>
        `;
      })
      .join('');

    els.journalFilters.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTag = btn.dataset.tag;
        renderJournalFilters();
        renderJournal();
      });
    });
  }

  function renderJournal() {
    const filtered =
      state.activeTag === 'All'
        ? essays
        : essays.filter((e) => e.tags.includes(state.activeTag));

    els.journalCount.textContent = `${pad2(filtered.length)} ${filtered.length === 1 ? 'Essay' : 'Essays'}`;

    const lead = state.activeTag === 'All' ? filtered.find((e) => e.featured) || filtered[0] : null;
    const listItems = lead ? filtered.filter((e) => e.id !== lead.id) : filtered;

    if (lead) {
      els.journalFeaturedSlot.innerHTML = `
        <article class="journal-featured">
          <div class="journal-featured-media" data-open-essay="${escapeHTML(lead.id)}">
            <img
              src="${escapeHTML(lead.image)}"
              data-fallback-id="${escapeHTML(lead.artworkId || '')}"
              alt="${escapeHTML(lead.title)}"
              loading="eager"
            >
          </div>
          <div>
            <div class="essay-kicker">
              <strong>Featured &middot; ${escapeHTML(lead.number)}</strong>
              <span>${escapeHTML(lead.date)}</span>
              <span>${escapeHTML(lead.readTime)}</span>
            </div>
            <h3 class="journal-featured-title">
              <button type="button" data-open-essay="${escapeHTML(lead.id)}">
                ${escapeHTML(lead.title)}
              </button>
            </h3>
            <p class="essay-excerpt">${escapeHTML(lead.standfirst)}</p>
            <div class="tag-row">
              ${lead.tags
                .map(
                  (t) =>
                    `<button class="essay-tag" type="button" data-filter-tag="${escapeHTML(t)}">${escapeHTML(t)}</button>`
                )
                .join('')}
            </div>
            <button class="read-link" type="button" data-open-essay="${escapeHTML(lead.id)}">
              <span>Read Essay</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </article>
      `;
    } else {
      els.journalFeaturedSlot.innerHTML = '';
    }

    els.essayList.innerHTML = listItems
      .map(
        (essay) => `
          <article class="essay-row">
            <div class="essay-row-meta">
              <span class="essay-row-num">${escapeHTML(essay.number)}</span>
              <span>${escapeHTML(essay.date)}</span>
            </div>

            <div class="essay-row-body">
              <h3 class="essay-row-title">
                <button type="button" data-open-essay="${escapeHTML(essay.id)}">
                  ${escapeHTML(essay.title)}
                </button>
              </h3>
              <p class="essay-excerpt">${escapeHTML(essay.standfirst)}</p>
              <div class="tag-row">
                ${essay.tags
                  .map(
                    (t) =>
                      `<button class="essay-tag" type="button" data-filter-tag="${escapeHTML(t)}">${escapeHTML(t)}</button>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="essay-row-action">
              <span class="essay-read-time">${escapeHTML(essay.readTime)}</span>
              <button class="read-link" type="button" data-open-essay="${escapeHTML(essay.id)}">
                <span>Read</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </article>
        `
      )
      .join('');

    // Wire click events inside journal
    const container = document.getElementById('journal');
    bindImageFallbacks(container);
    container.querySelectorAll('[data-open-essay]').forEach((el) => {
      el.addEventListener('click', () => openReader(el.dataset.openEssay, el));
    });
    container.querySelectorAll('[data-filter-tag]').forEach((el) => {
      el.addEventListener('click', () => {
        state.activeTag = el.dataset.filterTag;
        renderJournalFilters();
        renderJournal();
      });
    });
  }

  // --------------------------------------------------------------------------
  // CLEAN READING VIEW (ESSAY READER MODAL)
  // --------------------------------------------------------------------------
  function updateReaderProgress() {
    const scrollTop = els.readerModal.scrollTop;
    const maxScroll = els.readerModal.scrollHeight - els.readerModal.clientHeight;
    const pct = maxScroll > 0 ? clamp((scrollTop / maxScroll) * 100, 0, 100) : 0;
    els.readerProgressBar.style.width = `${pct}%`;
  }

  function applyReaderFontSize() {
    document.documentElement.style.setProperty('--reader-font-size', `${state.readerFontPx}px`);
  }

  function openReader(essayId, triggerEl = null) {
    const index = essays.findIndex((e) => e.id === essayId);
    if (index < 0) return;

    const essay = essays[index];
    if (!els.readerModal.classList.contains('is-open')) {
      state.lastFocusEl = triggerEl || document.activeElement;
    }
    state.readerEssayId = essay.id;

    els.readerMeta.innerHTML = `
      <strong>${escapeHTML(essay.number)}</strong>
      <span>${escapeHTML(essay.date)}</span>
      <span>${escapeHTML(essay.readTime)}</span>
    `;
    els.readerTitle.textContent = essay.title;
    els.readerStandfirst.textContent = essay.standfirst;
    els.readerTags.innerHTML = essay.tags
      .map((t) => `<span class="essay-tag">${escapeHTML(t)}</span>`)
      .join('');
    setImageWithFallback(els.readerImg, essay.image, essay.artworkId || '');
    els.readerImg.alt = essay.title;
    els.readerCaption.textContent = essay.imageCaption || '';

    els.readerContent.innerHTML = essay.blocks
      .map((block) => {
        if (block.type === 'h2') return `<h2>${escapeHTML(block.text)}</h2>`;
        if (block.type === 'quote') return `<blockquote>${escapeHTML(block.text)}</blockquote>`;
        return `<p>${escapeHTML(block.text)}</p>`;
      })
      .join('');

    // Previous / Next essay navigation
    const prevEssay = essays[(index - 1 + essays.length) % essays.length];
    const nextEssay = essays[(index + 1) % essays.length];
    els.readerFooterNav.innerHTML = `
      <button class="reader-nav-card" type="button" data-nav-essay="${escapeHTML(prevEssay.id)}">
        <span class="reader-nav-label">&larr; Previous Essay</span>
        <span class="reader-nav-title">${escapeHTML(prevEssay.title)}</span>
      </button>
      <button class="reader-nav-card is-next" type="button" data-nav-essay="${escapeHTML(nextEssay.id)}">
        <span class="reader-nav-label">Next Essay &rarr;</span>
        <span class="reader-nav-title">${escapeHTML(nextEssay.title)}</span>
      </button>
    `;

    els.readerFooterNav.querySelectorAll('[data-nav-essay]').forEach((btn) => {
      btn.addEventListener('click', () => openReader(btn.dataset.navEssay));
    });

    els.readerModal.classList.add('is-open');
    els.readerModal.setAttribute('aria-hidden', 'false');
    els.readerModal.scrollTop = 0;
    els.readerProgressBar.style.width = '0%';
    lockBodyScroll();
    setHash(`essay=${essay.id}`);
    els.readerClose.focus();
  }

  function closeReader() {
    if (!els.readerModal.classList.contains('is-open')) return;
    els.readerModal.classList.remove('is-open');
    els.readerModal.setAttribute('aria-hidden', 'true');
    state.readerEssayId = null;
    setHash('');
    unlockBodyScroll();
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
      state.lastFocusEl.focus();
    }
  }

  function initReaderEvents() {
    els.readerClose.addEventListener('click', closeReader);
    els.readerModal.addEventListener('scroll', updateReaderProgress, { passive: true });
    els.readerModal.addEventListener('click', (e) => {
      if (e.target === els.readerModal) closeReader();
    });

    els.readerFontInc.addEventListener('click', () => {
      state.readerFontPx = clamp(state.readerFontPx + 1.5, 15, 22);
      applyReaderFontSize();
    });

    els.readerFontDec.addEventListener('click', () => {
      state.readerFontPx = clamp(state.readerFontPx - 1.5, 15, 22);
      applyReaderFontSize();
    });

    els.readerShare.addEventListener('click', async () => {
      const ok = await copyText(window.location.href);
      els.readerShare.textContent = ok ? 'Copied' : 'Link Ready';
      setTimeout(() => {
        els.readerShare.textContent = 'Copy Link';
      }, 2000);
    });
  }

  // --------------------------------------------------------------------------
  // 04 / CONTACT & SOCIAL MEDIA DIRECTORY
  // --------------------------------------------------------------------------
  const SOCIAL_ICONS = {
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4l16 16M20 4L4 20"/></svg>',
    artstation:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 17l7.5-13L19 17H4z"/><path d="M7.5 17l4-7"/></svg>',
    behance:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h5.5a2.5 2.5 0 010 5H3V7zm0 5h6a2.5 2.5 0 010 5H3v-5zM14.5 9h5.5M14.5 14.5c0-2 1.3-3.5 3.2-3.5s3.3 1.5 3.3 3.5H14.5zm0 0c0 2 1.4 3 3.4 3 1.2 0 2.2-.4 2.8-1"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 19c-4.5 1.4-4.5-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22"/></svg>',
  };

  function initContact() {
    els.contactEmailLink.textContent = site.email;
    els.contactEmailLink.href = `mailto:${site.email}`;

    els.copyEmailBtn.addEventListener('click', async () => {
      const ok = await copyText(site.email);
      els.copyEmailBtn.textContent = ok ? 'Copied' : site.email;
      setTimeout(() => {
        els.copyEmailBtn.textContent = 'Copy Address';
      }, 2200);
    });

    els.socialDirectory.innerHTML = site.socials
      .map(
        (item) => `
          <li>
            <a class="social-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">
              <span class="social-link-left">
                ${SOCIAL_ICONS[item.icon] || ''}
                <span class="social-name">${escapeHTML(item.name)}</span>
              </span>
              <span class="social-handle">
                <span>${escapeHTML(item.handle)}</span>
                <span class="social-arrow" aria-hidden="true">&#8599;</span>
              </span>
            </a>
          </li>
        `
      )
      .join('');

    els.contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        els.formStatus.textContent = 'Please complete your name, email, and message.';
        return;
      }

      if (site.formspreeEndpoint) {
        els.formStatus.textContent = 'Transmitting dispatch...';
        try {
          const res = await fetch(site.formspreeEndpoint, {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, subject, message }),
          });
          if (!res.ok) throw new Error('Request failed');
          els.contactForm.reset();
          els.formStatus.textContent = 'Dispatch received. Thank you for reaching out.';
        } catch {
          els.formStatus.textContent = `Delivery failed — please write directly to ${site.email}.`;
        }
      } else {
        const body = `From: ${name} (${email})\nInquiry: ${subject}\n\n${message}`;
        const mailto = `mailto:${encodeURIComponent(site.email)}?subject=${encodeURIComponent(
          `[RENRIVAL] ${subject}`
        )}&body=${encodeURIComponent(body)}`;
        els.formStatus.textContent = 'Opening your mail client with the prepared dispatch.';
        window.location.href = mailto;
      }
    });
  }

  // --------------------------------------------------------------------------
  // Global Keyboard Shortcuts & Deep-Link Handling
  // --------------------------------------------------------------------------
  function initKeyboardAndRouting() {
    document.addEventListener('keydown', (e) => {
      const lightboxOpen = els.lightbox.classList.contains('is-open');
      const readerOpen = els.readerModal.classList.contains('is-open');

      if (lightboxOpen) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowRight') populateLightbox(state.lightboxIndex + 1);
        else if (e.key === 'ArrowLeft') populateLightbox(state.lightboxIndex - 1);
        else if (e.key === '+' || e.key === '=') setZoom(state.zoom + 0.5);
        else if (e.key === '-') setZoom(state.zoom - 0.5);
        else if (e.key === '0') setZoom(1);
        return;
      }

      if (readerOpen) {
        if (e.key === 'Escape') closeReader();
      }
    });

    const handleInitialHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash.startsWith('work=')) {
        const id = hash.slice(5);
        const idx = state.filteredArtworks.findIndex((a) => a.id === id);
        if (idx >= 0) openLightbox(idx);
      } else if (hash.startsWith('essay=')) {
        const id = hash.slice(6);
        openReader(id);
      }
    };

    handleInitialHash();
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------
  function init() {
    if (els.footerYear) els.footerYear.textContent = String(new Date().getFullYear());
    bindImageFallbacks(document);
    initNavigation();
    renderGalleryFilters();
    renderGallery();
    initLightboxEvents();
    renderJournalFilters();
    renderJournal();
    initReaderEvents();
    initContact();
    initRevealObserver();
    initKeyboardAndRouting();
  }

  init();
})();
