/*
  main.js — Portfolio interactions for Tiash Vaidya
  - Cursor glow with lerp easing
  - Sticky nav blur on scroll
  - Mobile menu toggle
  - Smooth scroll for anchor links
  - Intersection Observer fade-in-up reveal
*/

(function () {
  'use strict';

  /* ===== Cursor Glow ===== */
  const glow = document.getElementById('cursorGlow');
  const isTouch = () => window.matchMedia('(hover: none)').matches;

  if (glow && !isTouch()) {
    let tx = -220, ty = -220; // target
    let cx = -220, cy = -220; // current (lerped)
    const LERP = 0.08;

    document.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
    });

    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      glow.style.opacity = '1';
    });

    function tick() {
      cx += (tx - cx) * LERP;
      cy += (ty - cy) * LERP;
      glow.style.left = cx + 'px';
      glow.style.top  = cy + 'px';
      requestAnimationFrame(tick);
    }

    tick();
  } else if (glow) {
    glow.style.display = 'none';
  }

  /* ===== Sticky Nav Blur ===== */
  const nav = document.getElementById('nav');

  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 24) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run on init
  }

  /* ===== Mobile Menu Toggle ===== */
  const toggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('navMobile');

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen);
    });
  }

  /* ===== Smooth Scroll + Close Mobile Menu ===== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      // Close mobile menu
      if (mobileMenu) {
        mobileMenu.classList.remove('open');
        if (toggle) {
          toggle.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      }

      const navHeight = nav ? nav.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ===== Intersection Observer — Fade-up Reveal ===== */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ===== Active Nav Link Highlight on Scroll ===== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a, .nav__mobile a');

  if (sections.length && navLinks.length) {
    const setActive = () => {
      const scrollY = window.scrollY + (nav ? nav.offsetHeight : 0) + 60;

      let current = '';
      sections.forEach((section) => {
        if (section.offsetTop <= scrollY) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        link.style.color = '';
        const href = link.getAttribute('href');
        if (href === '#' + current) {
          link.style.color = 'var(--text)';
        }
      });
    };

    window.addEventListener('scroll', setActive, { passive: true });
    setActive();
  }

  /* ===== Tool Pill Icon Fallback ===== */
  document.querySelectorAll('.tool-pill img, .work-tag img').forEach((img) => {
    const hide = () => { img.style.display = 'none'; };
    img.addEventListener('error', hide);
    // Catch images that already failed before this listener attached
    if (img.complete && img.naturalWidth === 0) hide();
  });

})();
