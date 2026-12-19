(() => {
  'use strict';

  /* ──────────────────────────────────────────────────────────
     Data (verified from actual project assets)
     ────────────────────────────────────────────────────────── */
  const REELS = [
    {
      index: 0,
      label: 'REEL 01',
      title: 'Creator Hook & Caption Cut',
      category: 'Talking-Head Edit',
      description: 'Vertical talking-head edit built around an immediate hook, punchy jump cuts, and bold highlighted subtitles for mobile clarity.',
      src: 'assets/videos/reel-01.mp4',
      poster: 'assets/thumbs/reel-01.jpg',
      duration: '00:32',
      resolution: '1080 × 1920',
      fps: '30 FPS',
      size: '24.2 MB'
    },
    {
      index: 1,
      label: 'REEL 02',
      title: 'Jewelry Store Presenter Promo',
      category: 'Product & Retail',
      description: 'Small-business retail promo featuring an on-camera presenter, clean bilingual caption timing, and a smooth product tray showcase.',
      src: 'assets/videos/reel-02.mp4',
      poster: 'assets/thumbs/reel-02.jpg',
      duration: '00:35',
      resolution: '1080 × 1920',
      fps: '60 FPS',
      size: '50.1 MB'
    },
    {
      index: 2,
      label: 'REEL 03',
      title: 'Desk-Side Explainer Edit',
      category: 'Talking-Head Edit',
      description: 'Longer-form vertical advisory cut paced closely to the speaker’s cadence, keeping framing clean and attention steady through the close.',
      src: 'assets/videos/reel-03.mp4',
      poster: 'assets/thumbs/reel-03.jpg',
      duration: '01:23',
      resolution: '1080 × 1920',
      fps: '60 FPS',
      size: '118.1 MB'
    },
    {
      index: 3,
      label: 'REEL 04',
      title: 'Bracelet Product Teaser',
      category: 'Product & Retail',
      description: 'Fast 14-second close-up product showcase with centered hook overlay designed for jewelry e-commerce and Instagram Reels.',
      src: 'assets/videos/reel-04.mp4',
      poster: 'assets/thumbs/reel-04.jpg',
      duration: '00:14',
      resolution: '1080 × 1920',
      fps: '60 FPS',
      size: '20.6 MB'
    }
  ];

  const DECKS = {
    diwali: {
      title: 'Little Dump — Diwali Scrapbook',
      slides: [
        { thumb: 'assets/thumbs/1_20261219_151236_0000.jpg', full: 'assets/images/1_20261219_151236_0000.png', alt: 'Little Dump Diwali scrapbook cover slide with cutout magazine lettering' },
        { thumb: 'assets/thumbs/2_20261219_151236_0001.jpg', full: 'assets/images/2_20261219_151236_0001.png', alt: 'Little Dump slide 2 — Diwali home prep and family collage' },
        { thumb: 'assets/thumbs/3_20261219_151236_0002.jpg', full: 'assets/images/3_20261219_151236_0002.png', alt: 'Little Dump slide 3 — festive shopping collage with hand-drawn border' },
        { thumb: 'assets/thumbs/4_20261219_151236_0003.jpg', full: 'assets/images/4_20261219_151236_0003.png', alt: 'Little Dump slide 4 — Choti Diwali outfit collage with lantern accents' },
        { thumb: 'assets/thumbs/5_20261219_151236_0004.jpg', full: 'assets/images/5_20261219_151236_0004.png', alt: 'Little Dump slide 5 — Diwali diyas, fairy lights, and family moments' },
        { thumb: 'assets/thumbs/6_20261219_151236_0005.jpg', full: 'assets/images/6_20261219_151236_0005.png', alt: 'Little Dump slide 6 — saree portraits and friend collage' },
        { thumb: 'assets/thumbs/7_20261219_151236_0006.jpg', full: 'assets/images/7_20261219_151236_0006.png', alt: 'Little Dump slide 7 — dusk lakeside sunset closing slide' }
      ],
      startIndex: 0
    },
    dump: {
      title: 'Bookstore & Mall Day — Vertical Dump',
      slides: [
        // Lead with the vibrant "dump!" collage slide (4) as opening frame
        { thumb: 'assets/thumbs/4_20261219_151555_0003.jpg', full: 'assets/images/4_20261219_151555_0003.png', alt: 'Bookstore & Mall Day collage featuring ripped paper notes and cutout typography' },
        { thumb: 'assets/thumbs/2_20261219_151555_0001.jpg', full: 'assets/images/2_20261219_151555_0001.png', alt: 'Bookstore & Mall Day halftone portrait collage with floral cutouts' },
        { thumb: 'assets/thumbs/3_20261219_151555_0002.jpg', full: 'assets/images/3_20261219_151555_0002.png', alt: 'Bookstore & Mall Day film-strip border collage with Spotify card insert' },
        { thumb: 'assets/thumbs/1_20261219_151555_0000.jpg', full: 'assets/images/1_20261219_151555_0000.png', alt: 'Bookstore & Mall Day editorial scrapbook frame with book spread and digicam cutout' }
      ],
      startIndex: 0
    }
  };

  /* ──────────────────────────────────────────────────────────
     Helpers
     ────────────────────────────────────────────────────────── */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function formatTimecode(ratio) {
    const totalFrames = Math.round(ratio * 120 * 24); // 2-minute timeline @ 24fps
    const mins = Math.floor(totalFrames / (60 * 24));
    const secs = Math.floor((totalFrames % (60 * 24)) / 24);
    const frames = totalFrames % 24;
    return `TC ${pad(mins)}:${pad(secs)}:${pad(frames)}`;
  }

  /* ──────────────────────────────────────────────────────────
     Mobile Navigation
     ────────────────────────────────────────────────────────── */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ──────────────────────────────────────────────────────────
     Scroll Timeline Progress + Timecode
     ────────────────────────────────────────────────────────── */
  const progressBar = document.getElementById('progressBar');
  const scrollTimecode = document.getElementById('scrollTimecode');
  let ticking = false;

  function updateScrollUI() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progressBar) progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    if (scrollTimecode) scrollTimecode.textContent = formatTimecode(ratio);
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  /* ──────────────────────────────────────────────────────────
     Scroll Reveal Observer
     ────────────────────────────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    reveals.forEach((el) => revealObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ──────────────────────────────────────────────────────────
     Copy Email Buttons
     ────────────────────────────────────────────────────────── */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const area = document.createElement('textarea');
        area.value = value;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
        showToast(`Copied: ${value}`);
      }
    });
  });

  /* ──────────────────────────────────────────────────────────
     Hero Live Reel Switcher
     ────────────────────────────────────────────────────────── */
  let activeHeroReel = 0;
  const heroReelBtn = document.getElementById('heroReelBtn');
  const heroReelPoster = document.getElementById('heroReelPoster');
  const stageLabel = document.getElementById('stageLabel');
  const stageSpec = document.getElementById('stageSpec');
  const stageCategory = document.getElementById('stageCategory');
  const stageTitle = document.getElementById('stageTitle');
  const stageTabs = document.querySelectorAll('.stage-tab');

  function selectHeroReel(idx) {
    const reel = REELS[idx];
    if (!reel) return;
    activeHeroReel = idx;

    if (heroReelPoster) {
      heroReelPoster.style.opacity = '0.3';
      setTimeout(() => {
        heroReelPoster.src = reel.poster;
        heroReelPoster.alt = `Preview frame from ${reel.label}: ${reel.title}`;
        heroReelPoster.style.opacity = '1';
      }, 110);
    }
    if (stageLabel) stageLabel.textContent = `PREVIEW · ${reel.label}`;
    if (stageSpec) stageSpec.textContent = `${reel.duration} · ${reel.fps}`;
    if (stageCategory) stageCategory.textContent = reel.category;
    if (stageTitle) stageTitle.textContent = reel.title;
    if (heroReelBtn) heroReelBtn.setAttribute('aria-label', `Play ${reel.label}: ${reel.title}`);

    stageTabs.forEach((tab) => {
      const match = Number(tab.dataset.reelIndex) === idx;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-selected', String(match));
    });
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectHeroReel(Number(tab.dataset.reelIndex)));
  });

  if (heroReelBtn) {
    heroReelBtn.addEventListener('click', () => openVideoModal(activeHeroReel));
  }

  /* ──────────────────────────────────────────────────────────
     Reels Category Filter
     ────────────────────────────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const reelCards = document.querySelectorAll('.reel-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      reelCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ──────────────────────────────────────────────────────────
     Modal Utilities
     ────────────────────────────────────────────────────────── */
  let activeModal = null;

  function showModal(el) {
    if (!el) return;
    activeModal = el;
    el.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal').forEach((m) => {
      m.hidden = true;
    });
    document.body.classList.remove('modal-open');

    // Stop video playback cleanly
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.load();
    }
    if (pdfFrame) {
      pdfFrame.src = 'about:blank';
    }
    activeModal = null;
  }

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  /* ──────────────────────────────────────────────────────────
     Video Player Modal
     ────────────────────────────────────────────────────────── */
  const videoModal = document.getElementById('videoModal');
  const modalVideo = document.getElementById('modalVideo');
  const videoFallback = document.getElementById('videoFallback');
  const fallbackPoster = document.getElementById('fallbackPoster');
  const fallbackDownload = document.getElementById('fallbackDownload');
  const modalIndexEl = document.getElementById('modalIndex');
  const modalTitleEl = document.getElementById('modalTitle');
  const modalDescEl = document.getElementById('modalDesc');
  const modalDurationEl = document.getElementById('modalDuration');
  const modalResEl = document.getElementById('modalRes');
  const modalFpsEl = document.getElementById('modalFps');
  const modalSizeEl = document.getElementById('modalSize');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');
  const speedBtns = document.querySelectorAll('#speedBtns button');

  let currentReelIdx = 0;

  function openVideoModal(idx) {
    currentReelIdx = (idx + REELS.length) % REELS.length;
    const reel = REELS[currentReelIdx];

    modalIndexEl.textContent = `${reel.label} / 0${REELS.length}`;
    modalTitleEl.textContent = reel.title;
    modalDescEl.textContent = reel.description;
    modalDurationEl.textContent = reel.duration;
    modalResEl.textContent = reel.resolution;
    modalFpsEl.textContent = reel.fps;
    modalSizeEl.textContent = reel.size;

    videoFallback.hidden = true;
    fallbackPoster.src = reel.poster;
    fallbackDownload.href = reel.src;

    modalVideo.poster = reel.poster;
    modalVideo.src = reel.src;
    modalVideo.playbackRate = 1;
    speedBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.speed === '1'));

    showModal(videoModal);
    const playPromise = modalVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay may be blocked by browser policy; user can hit play manually.
      });
    }
  }

  if (modalVideo) {
    modalVideo.addEventListener('error', () => {
      if (!modalVideo.getAttribute('src')) return;
      videoFallback.hidden = false;
    });
  }

  document.querySelectorAll('[data-open-reel]').forEach((btn) => {
    btn.addEventListener('click', () => openVideoModal(Number(btn.dataset.openReel)));
  });

  if (modalPrev) modalPrev.addEventListener('click', () => openVideoModal(currentReelIdx - 1));
  if (modalNext) modalNext.addEventListener('click', () => openVideoModal(currentReelIdx + 1));

  speedBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const rate = Number(btn.dataset.speed);
      if (modalVideo) modalVideo.playbackRate = rate;
      speedBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  /* ──────────────────────────────────────────────────────────
     Panoramic 5-Panel Strip (Navratri Vibes)
     ────────────────────────────────────────────────────────── */
  const panoViewport = document.getElementById('panoViewport');
  const panoPrev = document.getElementById('panoPrev');
  const panoNext = document.getElementById('panoNext');
  const panoCounter = document.getElementById('panoCounter');

  function updatePanoCounter() {
    if (!panoViewport || !panoCounter) return;
    const maxScroll = panoViewport.scrollWidth - panoViewport.clientWidth;
    const ratio = maxScroll > 0 ? panoViewport.scrollLeft / maxScroll : 0;
    const panel = Math.min(5, Math.max(1, Math.round(ratio * 4) + 1));
    panoCounter.textContent = `PANEL 0${panel} / 05`;
  }

  if (panoViewport) {
    panoViewport.addEventListener('scroll', updatePanoCounter, { passive: true });

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    panoViewport.addEventListener('pointerdown', (e) => {
      isDown = true;
      startX = e.pageX - panoViewport.offsetLeft;
      scrollLeft = panoViewport.scrollLeft;
      panoViewport.classList.add('is-dragging');
    });

    window.addEventListener('pointerup', () => {
      if (!isDown) return;
      isDown = false;
      panoViewport.classList.remove('is-dragging');
    });

    panoViewport.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - panoViewport.offsetLeft;
      panoViewport.scrollLeft = scrollLeft - (x - startX) * 1.25;
    });

    const step = () => Math.max(260, panoViewport.scrollWidth / 5);
    if (panoPrev) panoPrev.addEventListener('click', () => panoViewport.scrollBy({ left: -step(), behavior: 'smooth' }));
    if (panoNext) panoNext.addEventListener('click', () => panoViewport.scrollBy({ left: step(), behavior: 'smooth' }));
  }

  /* ──────────────────────────────────────────────────────────
     Interactive Multi-Slide Carousel Decks
     ────────────────────────────────────────────────────────── */
  document.querySelectorAll('.deck-card').forEach((card) => {
    const key = card.dataset.deck;
    const deck = DECKS[key];
    if (!deck) return;

    const imgEl = card.querySelector('.deck-img');
    const prevBtn = card.querySelector('.deck-nav.prev');
    const nextBtn = card.querySelector('.deck-nav.next');
    const countEl = card.querySelector('.deck-count');
    const expandBtn = card.querySelector('.deck-expand');
    const dotsWrap = card.querySelector('.deck-dots');

    let idx = deck.startIndex || 0;

    // Build indicator dots
    const dots = deck.slides.map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'deck-dot';
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
      return dot;
    });

    function render() {
      const slide = deck.slides[idx];
      imgEl.classList.add('is-swapping');
      setTimeout(() => {
        imgEl.src = slide.thumb;
        imgEl.alt = slide.alt;
        imgEl.classList.remove('is-swapping');
      }, 120);

      countEl.textContent = `${pad(idx + 1)} / ${pad(deck.slides.length)}`;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    }

    function goTo(newIdx) {
      idx = (newIdx + deck.slides.length) % deck.slides.length;
      render();
    }

    prevBtn.addEventListener('click', () => goTo(idx - 1));
    nextBtn.addEventListener('click', () => goTo(idx + 1));
    expandBtn.addEventListener('click', () => openLightboxDeck(deck, idx));
    imgEl.addEventListener('click', () => openLightboxDeck(deck, idx));
    imgEl.style.cursor = 'zoom-in';

    // Mobile swipe support for carousel decks
    let touchStartX = 0;
    imgEl.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    imgEl.addEventListener('touchend', (e) => {
      const delta = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(delta) > 42) goTo(idx + (delta < 0 ? 1 : -1));
    }, { passive: true });

    render();
  });

  /* ──────────────────────────────────────────────────────────
     Image / Carousel Lightbox Modal
     ────────────────────────────────────────────────────────── */
  const imageModal = document.getElementById('imageModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let lbItems = [];
  let lbIndex = 0;

  function renderLightbox() {
    const item = lbItems[lbIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || '';
    lightboxCaption.textContent = item.caption || '';
    lightboxCounter.textContent = lbItems.length > 1 ? `${pad(lbIndex + 1)} / ${pad(lbItems.length)}` : 'FULL RESOLUTION';
    lbPrev.hidden = lbItems.length <= 1;
    lbNext.hidden = lbItems.length <= 1;
  }

  function openLightboxDeck(deck, startIdx) {
    lbItems = deck.slides.map((s) => ({
      src: s.full,
      alt: s.alt,
      caption: deck.title
    }));
    lbIndex = startIdx;
    renderLightbox();
    showModal(imageModal);
  }

  document.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lbItems = [{
        src: btn.dataset.openLightbox,
        alt: btn.dataset.caption || '',
        caption: btn.dataset.caption || ''
      }];
      lbIndex = 0;
      renderLightbox();
      showModal(imageModal);
    });
  });

  if (lbPrev) {
    lbPrev.addEventListener('click', () => {
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightbox();
    });
  }

  if (lbNext) {
    lbNext.addEventListener('click', () => {
      lbIndex = (lbIndex + 1) % lbItems.length;
      renderLightbox();
    });
  }

  /* ──────────────────────────────────────────────────────────
     PDF Brochure Preview Modal
     ────────────────────────────────────────────────────────── */
  const pdfModal = document.getElementById('pdfModal');
  const pdfFrame = document.getElementById('pdfFrame');
  const pdfModalTitle = document.getElementById('pdfModalTitle');
  const pdfModalSize = document.getElementById('pdfModalSize');
  const pdfOpenTab = document.getElementById('pdfOpenTab');
  const pdfDownload = document.getElementById('pdfDownload');

  document.querySelectorAll('[data-open-pdf]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.dataset.openPdf;
      const title = btn.dataset.pdfTitle || 'PDF Preview';
      const size = btn.dataset.pdfSize || '';

      pdfModalTitle.textContent = title;
      pdfModalSize.textContent = size ? `PDF DOCUMENT · ${size}` : 'PDF DOCUMENT';
      pdfOpenTab.href = url;
      pdfDownload.href = url;
      pdfFrame.src = `${url}#toolbar=1&navpanes=0`;
      showModal(pdfModal);
    });
  });

  /* ──────────────────────────────────────────────────────────
     Global Keyboard Shortcuts
     ────────────────────────────────────────────────────────── */
  document.addEventListener('keydown', (e) => {
    if (!activeModal) return;

    if (e.key === 'Escape') {
      closeAllModals();
      return;
    }

    if (activeModal === videoModal) {
      if (e.key === 'ArrowLeft') openVideoModal(currentReelIdx - 1);
      if (e.key === 'ArrowRight') openVideoModal(currentReelIdx + 1);
    } else if (activeModal === imageModal && lbItems.length > 1) {
      if (e.key === 'ArrowLeft') {
        lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
        renderLightbox();
      }
      if (e.key === 'ArrowRight') {
        lbIndex = (lbIndex + 1) % lbItems.length;
        renderLightbox();
      }
    }
  });
})();
