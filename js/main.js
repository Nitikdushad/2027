/* ==========================================================================
   SHREE RAM REAL ESTATE — INTERACTIVITY v2 (MOBILE-FIRST APP EXPERIENCE)
   ========================================================================== */

(function () {
  'use strict';

  const SITE_CONFIG = {
    addressText:
      'Shree Ram Real Estate, Gate No. E, Ground Floor, Vatika India Next, Plot No. 4, Street E1.1, Sector 82, Gurugram, Haryana – 122012.',
    socials: {
      whatsapp:
        'https://wa.me/919911830700?text=Hello%20Shree%20Ram%20Real%20Estate%2C%20Happy%20New%20Year%202027!',
      instagram: '',
      facebook: '',
      youtube: ''
    }
  };

  /* 1. Toast */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3200);
  }

  /* 2. Preloader */
  const preloader = document.getElementById('preloader');
  document.body.classList.add('is-loading');
  function doneLoading() {
    if (preloader && !preloader.classList.contains('is-done')) {
      preloader.classList.add('is-done');
    }
    document.body.classList.remove('is-loading');
  }
  window.addEventListener('load', () => setTimeout(doneLoading, 700));
  setTimeout(doneLoading, 1500);

  /* 3. Sticky Header & Active Nav Link */
  const header = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const secIds = navLinks.map((a) => a.getAttribute('href')).filter((h) => h && h.startsWith('#'));

  function onScroll() {
    const y = window.scrollY;
    header && header.classList.toggle('is-scrolled', y > 24);
    let current = '#home';
    for (const id of secIds) {
      const el = document.querySelector(id);
      if (el && y >= el.offsetTop - 130) current = id;
    }
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 4. Mobile Slide Drawer Menu */
  const menuBtn = document.getElementById('menuBtn');
  const drawer = document.getElementById('mobileSheetMenu');
  function openMenu() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuBtn && menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuBtn && menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  menuBtn && menuBtn.addEventListener('click', openMenu);
  drawer &&
    drawer.querySelectorAll('[data-close-menu], .drawer__link').forEach((el) => {
      el.addEventListener('click', closeMenu);
    });

  /* 5. Native-Feel WhatsApp Bottom Sheet Picker */
  const waSheet = document.getElementById('waSheet');
  function openWaSheet() {
    if (!waSheet) return;
    waSheet.classList.add('is-open');
    waSheet.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeWaSheet() {
    if (!waSheet) return;
    waSheet.classList.remove('is-open');
    waSheet.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-open-wa]').forEach((el) => el.addEventListener('click', openWaSheet));
  document.querySelectorAll('[data-close-wa]').forEach((el) => el.addEventListener('click', closeWaSheet));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      closeWaSheet();
    }
  });

  /* 6. Scroll Reveal */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* 7. Live New Year 2027 Countdown */
  (function initCountdown() {
    const box = document.getElementById('nyCountdown');
    if (!box) return;
    const nums = box.querySelector('.countdown__nums');
    const cap = box.querySelector('.countdown__caption');
    const live = document.getElementById('nyCelebrationLive');
    const dEl = document.getElementById('cdDays');
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMins');
    const sEl = document.getElementById('cdSecs');
    const target = new Date('2027-01-01T00:00:00+05:30').getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        nums && nums.classList.add('hidden');
        cap && cap.classList.add('hidden');
        live && live.classList.remove('hidden');
        return;
      }
      const sec = Math.floor(diff / 1000);
      dEl.textContent = pad(Math.floor(sec / 86400));
      hEl.textContent = pad(Math.floor((sec % 86400) / 3600));
      mEl.textContent = pad(Math.floor((sec % 3600) / 60));
      sEl.textContent = pad(sec % 60);
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* 8. Celebrate 2027 Confetti Button */
  const celebrateBtn = document.getElementById('celebrateBtn');
  celebrateBtn &&
    celebrateBtn.addEventListener('click', () => {
      if (typeof window.triggerGoldenCelebration === 'function') {
        window.triggerGoldenCelebration();
      }
      showToast('Happy New Year 2027 from Shree Ram Real Estate!');
    });

  /* 9. Portfolio Category Filter */
  const chips = document.querySelectorAll('.chip');
  const cards = document.querySelectorAll('.prop-card');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });
      cards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-filtered-out', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });

  /* 10. Copy Address */
  const copyBtn = document.getElementById('copyAddressBtn');
  copyBtn &&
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
        showToast('Address copied!');
      } catch {
        showToast('Please copy the address manually.');
      }
    });

  /* 11. Live IST Business Hours Status */
  (function updateHours() {
    const dot = document.getElementById('openStatusDot');
    const label = document.getElementById('openStatusLabel');
    if (!dot || !label) return;
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(new Date());
      const mins =
        parseInt(parts.find((p) => p.type === 'hour').value, 10) * 60 +
        parseInt(parts.find((p) => p.type === 'minute').value, 10);
      const isOpen = mins >= 570 && mins < 1230; // 9:30 AM – 8:30 PM
      dot.classList.toggle('is-closed', !isOpen);
      label.classList.toggle('is-closed', !isOpen);
      label.textContent = isOpen ? 'Open Now' : 'Opens 9:30 AM';
    } catch {
      label.textContent = 'Open Daily';
    }
  })();

  /* 12. WhatsApp Enquiry Form */
  const form = document.getElementById('enquiryForm');
  form &&
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('inqName').value || '').trim();
      const phone = (document.getElementById('inqPhone').value || '').trim();
      const service = document.getElementById('inqService').value;
      const type = document.getElementById('inqType').value;
      const advisor = document.getElementById('inqAdvisor').value;
      const msg = (document.getElementById('inqMessage').value || '').trim();

      if (!name || !phone) {
        showToast('Please enter your name and phone number.');
        (!name ? document.getElementById('inqName') : document.getElementById('inqPhone')).focus();
        return;
      }

      const lines = [
        'Hello Shree Ram Real Estate, Happy New Year 2027!',
        '',
        '*New Property Enquiry*',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Requirement: ${service}`,
        `Property Type: ${type}`
      ];
      if (msg) lines.push(`Message: ${msg}`);

      window.open(
        `https://wa.me/${advisor}?text=${encodeURIComponent(lines.join('\n'))}`,
        '_blank',
        'noopener,noreferrer'
      );
      showToast('Opening WhatsApp...');
    });

  /* 13. Social Links */
  document.querySelectorAll('[data-social]').forEach((a) => {
    const key = a.dataset.social;
    const url = SITE_CONFIG.socials[key];
    if (url) {
      a.setAttribute('href', url);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    } else {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(`${key.charAt(0).toUpperCase() + key.slice(1)} link coming soon — chat on WhatsApp!`);
      });
    }
  });
})();
