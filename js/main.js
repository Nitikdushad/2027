/* ==========================================================================
   SHREE RAM REAL ESTATE — INTERACTIVITY & BUSINESS LOGIC
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Central Configuration — update official social media URLs here when available.
   * Empty strings gracefully display a polite toast rather than navigating to a dead link.
   */
  const SITE_CONFIG = {
    company: 'Shree Ram Real Estate',
    addressText:
      'Shree Ram Real Estate, Gate No. E, Ground Floor, Vatika India Next, Plot No. 4, Street E1.1, Sector 82, Gurugram, Haryana – 122012.',
    socials: {
      whatsapp:
        'https://wa.me/919911830700?text=Hello%20Shree%20Ram%20Real%20Estate%2C%20Happy%20New%20Year%202027!',
      instagram: '', // Paste official Instagram URL here when provided
      facebook: '',  // Paste official Facebook URL here when provided
      youtube: ''    // Paste official YouTube URL here when provided
    }
  };

  /* ------------------------------------------------------------------------
     1. TOAST HELPER
  ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     2. PRELOADER & HERO ENTRANCE
  ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  document.body.classList.add('is-loading');

  function finishPreloader() {
    if (preloader && !preloader.classList.contains('is-done')) {
      preloader.classList.add('is-done');
    }
    document.body.classList.remove('is-loading');
    document.body.classList.add('hero-ready');
  }

  window.addEventListener('load', () => {
    setTimeout(finishPreloader, 900);
  });
  // Safety fallback so slow external font/maps never block the page
  setTimeout(finishPreloader, 1800);

  /* ------------------------------------------------------------------------
     3. STICKY HEADER & ACTIVE NAV HIGHLIGHT
  ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.main-nav__link'));
  const sectionIds = navLinks
    .map((l) => l.getAttribute('href'))
    .filter((h) => h && h.startsWith('#'));

  function handleScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 40);
    }

    let current = '#home';
    for (const id of sectionIds) {
      const target = document.querySelector(id);
      if (target) {
        const top = target.offsetTop - 130;
        if (y >= top) current = id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === current);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     4. MOBILE NAVIGATION DRAWER
  ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuBtn && menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuBtn && menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  menuBtn && menuBtn.addEventListener('click', openDrawer);
  drawer &&
    drawer.querySelectorAll('[data-close-drawer], .mobile-drawer__link').forEach((el) => {
      el.addEventListener('click', closeDrawer);
    });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeWaMenu();
    }
  });

  /* ------------------------------------------------------------------------
     5. SCROLL REVEAL OBSERVER
  ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     6. NEW YEAR 2027 GREETING CELEBRATION BUTTON
  ------------------------------------------------------------------------ */
  const celebrateBtn = document.getElementById('celebrateBtn');
  if (celebrateBtn) {
    celebrateBtn.addEventListener('click', () => {
      if (typeof window.triggerGoldenCelebration === 'function') {
        window.triggerGoldenCelebration();
      }
      showToast('Happy New Year 2027 from Shree Ram Real Estate!');
    });
  }

  /* ------------------------------------------------------------------------
     7. PORTFOLIO CATEGORY FILTER
  ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const propertyCards = document.querySelectorAll('.property-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      propertyCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-filtered-out', !show);
        if (show) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. COPY OFFICE ADDRESS BUTTON
  ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copyAddressBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(SITE_CONFIG.addressText);
        } else {
          const ta = document.createElement('textarea');
          ta.value = SITE_CONFIG.addressText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast('Office address copied to clipboard!');
      } catch {
        showToast('Could not copy automatically — please select the address above.');
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. LIVE NEW YEAR 2027 COUNTDOWN (Auto-switches to Celebration at Midnight)
  ------------------------------------------------------------------------ */
  function initCountdown() {
    const box = document.getElementById('nyCountdown');
    const grid = box && box.querySelector('.ny-countdown__grid');
    const label = box && box.querySelector('.ny-countdown__label');
    const liveBanner = document.getElementById('nyCelebrationLive');
    const elD = document.getElementById('cdDays');
    const elH = document.getElementById('cdHours');
    const elM = document.getElementById('cdMins');
    const elS = document.getElementById('cdSecs');
    if (!box || !elD || !elH || !elM || !elS) return;

    const target = new Date('2027-01-01T00:00:00+05:30').getTime();

    function pad(n) {
      return String(Math.max(0, n)).padStart(2, '0');
    }

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        if (grid) grid.classList.add('hidden');
        if (label) label.classList.add('hidden');
        if (liveBanner) liveBanner.classList.remove('hidden');
        return;
      }
      const totalSec = Math.floor(diff / 1000);
      const d = Math.floor(totalSec / 86400);
      const h = Math.floor((totalSec % 86400) / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;
      elD.textContent = pad(d);
      elH.textContent = pad(h);
      elM.textContent = pad(m);
      elS.textContent = pad(s);
    }

    tick();
    setInterval(tick, 1000);
  }
  initCountdown();

  /* ------------------------------------------------------------------------
     10. LIVE IST BUSINESS HOURS STATUS (Open Daily: 9:30 AM – 8:30 PM)
  ------------------------------------------------------------------------ */
  function updateOpenStatus() {
    const dot = document.getElementById('openStatusDot');
    const label = document.getElementById('openStatusLabel');
    if (!dot || !label) return;

    try {
      const now = new Date();
      const istParts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);

      const h = parseInt(istParts.find((p) => p.type === 'hour').value, 10);
      const m = parseInt(istParts.find((p) => p.type === 'minute').value, 10);
      const totalMins = h * 60 + m;
      const openMins = 9 * 60 + 30;  // 9:30 AM
      const closeMins = 20 * 60 + 30; // 8:30 PM

      const isOpen = totalMins >= openMins && totalMins < closeMins;
      dot.classList.toggle('is-closed', !isOpen);
      label.classList.toggle('is-closed', !isOpen);
      label.textContent = isOpen ? 'Open Now' : 'Opens 9:30 AM IST';
    } catch {
      label.textContent = 'Open Daily';
    }
  }
  updateOpenStatus();

  /* ------------------------------------------------------------------------
     10. DIRECT WHATSAPP ENQUIRY FORM
  ------------------------------------------------------------------------ */
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('inqName').value || '').trim();
      const phone = (document.getElementById('inqPhone').value || '').trim();
      const service = document.getElementById('inqService').value;
      const propType = document.getElementById('inqType').value;
      const advisorNumber = document.getElementById('inqAdvisor').value;
      const msg = (document.getElementById('inqMessage').value || '').trim();

      if (!name || !phone) {
        showToast('Please enter your name and phone number.');
        if (!name) document.getElementById('inqName').focus();
        else document.getElementById('inqPhone').focus();
        return;
      }

      const lines = [
        'Hello Shree Ram Real Estate, Happy New Year 2027!',
        '',
        `*New Website Enquiry*`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Requirement: ${service}`,
        `Property Type: ${propType}`
      ];
      if (msg) lines.push(`Message: ${msg}`);

      const url = `https://wa.me/${advisorNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp with your enquiry details...');
    });
  }

  /* ------------------------------------------------------------------------
     11. SOCIAL MEDIA LINKS (Configurable from SITE_CONFIG.socials)
  ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-social]').forEach((link) => {
    const key = link.dataset.social;
    const configuredUrl = SITE_CONFIG.socials[key];
    if (configuredUrl) {
      link.setAttribute('href', configuredUrl);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    } else {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const label = key.charAt(0).toUpperCase() + key.slice(1);
        showToast(`Official ${label} link coming soon — reach us on WhatsApp or phone!`);
      });
    }
  });

  /* ------------------------------------------------------------------------
     12. FLOATING WHATSAPP MULTI-NUMBER PICKER
  ------------------------------------------------------------------------ */
  const waToggleBtn = document.getElementById('waToggleBtn');
  const waMenu = document.getElementById('waMenu');
  const waMenuClose = document.getElementById('waMenuClose');
  const waWidget = document.getElementById('waWidget');

  function openWaMenu() {
    if (!waMenu) return;
    waMenu.classList.add('is-open');
    waMenu.setAttribute('aria-hidden', 'false');
    waToggleBtn && waToggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeWaMenu() {
    if (!waMenu) return;
    waMenu.classList.remove('is-open');
    waMenu.setAttribute('aria-hidden', 'true');
    waToggleBtn && waToggleBtn.setAttribute('aria-expanded', 'false');
  }

  waToggleBtn &&
    waToggleBtn.addEventListener('click', () => {
      const isOpen = waMenu.classList.contains('is-open');
      if (isOpen) closeWaMenu();
      else openWaMenu();
    });

  waMenuClose && waMenuClose.addEventListener('click', closeWaMenu);

  document.addEventListener('click', (e) => {
    if (waWidget && !waWidget.contains(e.target)) {
      closeWaMenu();
    }
  });
})();
