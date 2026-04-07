/* ============================================================
   AFEEZ YAYA — PORTFOLIO  |  script.js
   Refactored: active nav, theme persistence, scroll-top
   visibility, mobile menu, form reset, and year injection.
   ============================================================ */

'use strict';

/* ── DOM References ── */
const yearEl        = document.getElementById('year');
const scrollTopBtn  = document.getElementById('scrollToTopBtn');
const emailInput    = document.getElementById('email');
const textInput     = document.getElementById('text');
const resetBtn      = document.getElementById('resetBtn');
const themeToggle   = document.getElementById('themeToggle');
const themeIcon     = document.getElementById('themeIcon');
const navHamburger  = document.getElementById('navHamburger');
const mobileMenu    = document.getElementById('mobileMenu');
const navLinks      = document.querySelectorAll('.nav-link');
const sections      = document.querySelectorAll('section[id]');


/* ── 1. Footer Year ── */
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


/* ── 2. Dark / Light Theme with Persistence ── */
const THEME_KEY   = 'portfolio-theme';
const DARK_CLASS  = 'dark-theme';

function applyTheme(isDark) {
  document.body.classList.toggle(DARK_CLASS, isDark);
  if (themeIcon) themeIcon.textContent = isDark ? '☀️' : '🌙';
  if (themeToggle) themeToggle.setAttribute('aria-pressed', String(isDark));
}

// Restore saved preference on load
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === 'dark') {
  applyTheme(true);
} else if (savedTheme === null) {
  // No preference stored — respect OS setting
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const willBeDark = !document.body.classList.contains(DARK_CLASS);
    applyTheme(willBeDark);
    localStorage.setItem(THEME_KEY, willBeDark ? 'dark' : 'light');
  });
}


/* ── 3. Scroll-to-Top Button (visibility) ── */
if (scrollTopBtn) {
  // Show button only after scrolling 300px
  const SCROLL_THRESHOLD = 300;

  function onScroll() {
    const shouldShow = window.scrollY > SCROLL_THRESHOLD;
    scrollTopBtn.classList.toggle('visible', shouldShow);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  // Set initial state without waiting for first scroll
  onScroll();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ── 4. Active Nav Link (Intersection Observer) ── */
if (sections.length && navLinks.length) {
  const navHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-h'),
    10
  ) || 68;

  const observerOptions = {
    rootMargin: `-${navHeight + 8}px 0px -50% 0px`,
    threshold : 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isActive);
          link.setAttribute('aria-current', isActive ? 'page' : 'false');
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));
}


/* ── 5. Mobile Navigation Hamburger ── */
if (navHamburger && mobileMenu) {
  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    navHamburger.setAttribute('aria-expanded', 'false');
  }

  navHamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      mobileMenu.classList.add('open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      navHamburger.setAttribute('aria-expanded', 'true');
    }
  });

  // Close menu when any nav link inside it is clicked
  mobileMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });
}


/* ── 6. Form Reset ── */
if (resetBtn && emailInput && textInput) {
  resetBtn.addEventListener('click', () => {
    emailInput.value = '';
    textInput.value  = '';
    emailInput.focus();
  });
}


/* ── 7. Smooth Section Transitions on Nav Click ──
   AOS handles scroll-reveal; this keeps clicks snappy
   even when the browser already has smooth-scroll set. */
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Move focus to section for keyboard users
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
    }
    target.focus({ preventScroll: true });
  });
});