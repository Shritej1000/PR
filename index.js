/* ============================================
   PRIYANSHU RADIA — Premium Interactions
   Lenis Smooth Scroll + GSAP ScrollTrigger
   ============================================ */

(function () {
  'use strict';

  // ── Theme Initialization & Toggle ──
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('theme');

  if (storedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      if (currentTheme === 'light') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }
    });
  }

  // ── Register GSAP Plugins ──
  gsap.registerPlugin(ScrollTrigger);

  // ── Lenis Smooth Scroll ──
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.8,
    touchMultiplier: 1.5,
    infinite: false,
  });

  // Connect Lenis to GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // ── Page Loader with GSAP Timeline ──
  window.addEventListener('load', () => {
    const loader = document.getElementById('pageLoader');
    const loaderTl = gsap.timeline();

    loaderTl
      .to(loader, {
        opacity: 0,
        duration: 0.6,
        delay: 1,
        ease: 'power2.inOut',
        onComplete: () => {
          loader.style.display = 'none';
          initAnimations();
        },
      });
  });

  // ── Full-Screen Menu Toggle ──
  const menuToggle = document.getElementById('menuToggle');
  const menuOverlay = document.getElementById('menuOverlay');
  const menuText = menuToggle.querySelector('.menu-text');
  const menuIcon = menuToggle.querySelector('.menu-icon');
  let isMenuOpen = false;
  let menuTl = gsap.timeline({ paused: true, defaults: { ease: 'power4.inOut' } });

  // Setup SplitType for Menu Links
  const menuLinkTexts = document.querySelectorAll('.menu-link-text');
  menuLinkTexts.forEach(target => {
    new SplitType(target, { types: 'chars', tagName: 'span' });
  });
  gsap.set('.menu-link-text', { perspective: 400 });

  // Setup GSAP Menu Timeline
  menuTl
    .to(menuOverlay, {
      autoAlpha: 1,
      clipPath: 'inset(0 0 0% 0)',
      duration: 0.8
    })
    .from('.menu-link',
      { opacity: 0, x: -20, stagger: 0.05, duration: 0.4, ease: 'power2.out' },
      '-=0.4'
    )
    .fromTo('.menu-link-text .char',
      { y: 40, opacity: 0, rotateX: -90 },
      { y: 0, opacity: 1, rotateX: 0, stagger: 0.015, duration: 0.8, ease: 'back.out(1.2)' },
      '-=0.5'
    )
    .fromTo(['.menu-contact-section', '.menu-image-item'],
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.05, duration: 0.6, ease: 'power3.out' },
      '-=0.6'
    );

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      isMenuOpen = !isMenuOpen;
      if (isMenuOpen) {
        menuText.innerText = 'CLOSE';
        menuIcon.innerText = 'x';
        menuTl.timeScale(1).play();
        lenis.stop(); // Stop scroll when menu is open
      } else {
        menuText.innerText = 'MENU';
        menuIcon.innerText = '=';
        menuTl.timeScale(1.5).reverse();
        lenis.start(); // Resume scroll
      }
    });
  }

  // Lenis-powered smooth scroll to anchors
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return; // Skip empty hash links

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();

        let delay = 0;
        if (isMenuOpen) {
          // Close menu first
          isMenuOpen = false;
          menuText.innerText = 'MENU';
          menuIcon.innerText = '=';
          menuTl.timeScale(1.5).reverse();
          lenis.start();
          delay = 600; // Wait for menu to close
        }

        setTimeout(() => {
          lenis.scrollTo(target, { offset: -80, duration: 1.4 });
        }, delay);
      }
    });
  });

  // ══════════════════════════════════════════
  // GSAP ANIMATIONS — Initialized after load
  // ══════════════════════════════════════════
  function initAnimations() {

    // ── Hero Entrance Timeline ──
    const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // Label
    const heroLabel = document.querySelector('.hero-label');
    if (heroLabel) {
      heroTl.fromTo(heroLabel,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.1
      );
    }

    // Hero lines — word by word cascade
    const heroLines = document.querySelectorAll('.hero-line');
    heroLines.forEach((line, i) => {
      heroTl.fromTo(line,
        { opacity: 0, y: 80, rotateX: -15 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 1.2,
          ease: 'power3.out',
        },
        0.2 + i * 0.15
      );
    });

    // Subheadline
    const heroSub = document.querySelector('.hero-sub');
    if (heroSub) {
      heroTl.fromTo(heroSub,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9 },
        0.7
      );
    }

    // CTAs
    const heroCtas = document.querySelector('.hero-ctas');
    if (heroCtas) {
      heroTl.fromTo(heroCtas,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9 },
        0.85
      );
    }

    // Portrait Entrance
    const heroPortraitWrapper = document.querySelector('.hero-portrait-wrapper');
    const heroPortrait = document.querySelector('.hero-portrait');

    if (heroPortraitWrapper) {
      heroTl.fromTo(heroPortraitWrapper,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.4, ease: 'power2.out' },
        0.3
      );
    }

    if (heroPortrait) {
      heroTl.fromTo(heroPortrait,
        { scale: 1.05, filter: 'brightness(0.8)' },
        { scale: 1, filter: 'brightness(1)', duration: 1.4, ease: 'power2.out' },
        0.3
      );
    }

    // ── General Scroll Reveal ── (replaces old IntersectionObserver)
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => {
      // Determine delay from classes
      let delay = 0;
      for (let i = 1; i <= 6; i++) {
        if (el.classList.contains(`reveal-delay-${i}`)) {
          delay = i * 0.1;
          break;
        }
      }

      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // ── Headlines — SplitType Character Animation ──
    const splitTargets = document.querySelectorAll('[data-gsap-split], .headline-lg, .headline-xl, .step-title');
    splitTargets.forEach((target) => {
      // Use SplitType for word/char-level animation
      const split = new SplitType(target, {
        types: 'lines, words, chars',
        tagName: 'span',
      });

      // Ensure words have perspective for 3D char rotation
      if (split.words) {
        gsap.set(split.words, { perspective: 400 });
      }

      gsap.fromTo(split.chars,
        { opacity: 0, y: 40, rotateX: -90 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          stagger: 0.015,
          duration: 0.8,
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: target,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // ── Scrub Text Reveal ──
    const scrubTexts = document.querySelectorAll('.text-reveal-scrub');
    scrubTexts.forEach((target) => {
      const split = new SplitType(target, { types: 'words, chars', tagName: 'span' });

      gsap.fromTo(split.chars,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: target,
            start: 'top 85%',
            end: 'center 40%',
            scrub: 1, // smooth scrubbing
          },
        }
      );
    });

    // ── Process Scroll Animation (Pinned) ──
    const processSection = document.querySelector('.process-section');
    const processSteps = document.querySelectorAll('.process-step');
    const processImages = document.querySelectorAll('.process-img');

    if (processSection && processSteps.length > 0) {
      // Initial state
      gsap.set(processImages, {
        yPercent: 100,
        scale: 1.05,
        opacity: 0,
        zIndex: 1
      });
      gsap.set(processImages[0], {
        yPercent: 0,
        scale: 1,
        opacity: 1,
        zIndex: 2
      });

      let currentStepIndex = 0;
      processSteps[0].classList.add('active');

      ScrollTrigger.create({
        trigger: processSection,
        start: 'center center',
        end: '+=3000',
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const totalSteps = processSteps.length;
          // Map progress 0-1 to step indices 0-(totalSteps-1)
          let newStepIndex = Math.floor(self.progress * totalSteps);
          if (newStepIndex >= totalSteps) newStepIndex = totalSteps - 1;

          if (newStepIndex !== currentStepIndex) {
            const oldImg = processImages[currentStepIndex];
            const newImg = processImages[newStepIndex];

            // Change active class on text steps
            processSteps[currentStepIndex].classList.remove('active');
            processSteps[newStepIndex].classList.add('active');

            // Image Parallax Reveal
            if (newStepIndex > currentStepIndex) {
              // Scrolling down
              gsap.set(newImg, { zIndex: 2, yPercent: 100, opacity: 1, scale: 1.05 });
              gsap.to(newImg, { yPercent: 0, scale: 1, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });

              gsap.set(oldImg, { zIndex: 1 });
              gsap.to(oldImg, { yPercent: -20, opacity: 0, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
            } else {
              // Scrolling up
              gsap.set(newImg, { zIndex: 1, yPercent: -20, opacity: 1, scale: 1 });
              gsap.to(newImg, { yPercent: 0, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });

              gsap.set(oldImg, { zIndex: 2 });
              gsap.to(oldImg, { yPercent: 100, opacity: 0, scale: 1.05, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
            }

            currentStepIndex = newStepIndex;
          }
        }
      });
    }


    // ── Hero Parallax ──
    if (heroPortraitWrapper) {
      gsap.to(heroPortraitWrapper, {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }

    // ── About Section Parallax Image ──
    const aboutImage = document.querySelector('.about-image');
    if (aboutImage) {
      gsap.to(aboutImage, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }

    // ── About Image Accent Border Animation ──
    const aboutAccent = document.querySelector('.about-image-accent');
    if (aboutAccent) {
      gsap.fromTo(aboutAccent,
        { opacity: 0, x: 40, y: 40 },
        {
          opacity: 0.3,
          x: 0,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-image-wrapper',
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    // ── Philosophy Divider ──
    const philDivider = document.querySelector('.philosophy-divider');
    if (philDivider) {
      gsap.fromTo(philDivider,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: philDivider,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    // ── Hood Testimonials Cards — Stagger ──
    const hoodCards = document.querySelectorAll('.hood-card');
    if (hoodCards.length) {
      gsap.fromTo(hoodCards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.hood-carousel',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    // ── Hood Testimonials Carousel Navigation ──
    const hoodCarousel = document.getElementById('hoodCarousel');
    const hoodPrev = document.getElementById('hoodPrev');
    const hoodNext = document.getElementById('hoodNext');

    if (hoodCarousel && hoodPrev && hoodNext) {
      hoodPrev.addEventListener('click', () => {
        hoodCarousel.scrollBy({ left: -440, behavior: 'smooth' });
      });
      hoodNext.addEventListener('click', () => {
        hoodCarousel.scrollBy({ left: 440, behavior: 'smooth' });
      });
    }

    // ── Insight Cards — Stagger ──
    const insightCards = document.querySelectorAll('.insight-card');
    if (insightCards.length) {
      gsap.fromTo(insightCards,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.insights-grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    // ── CTA Section Glow Pulse on Scroll ──
    const ctaGlow = document.querySelector('.cta-section::before');
    gsap.to('.cta-section', {
      scrollTrigger: {
        trigger: '.cta-section',
        start: 'top 60%',
        toggleActions: 'play none none none',
      },
    });

    // ── Horizontal Trust Bar Slide ──
    const trustItems = document.querySelectorAll('.trust-item');
    if (trustItems.length) {
      gsap.fromTo(trustItems,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.trust-bar',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      const trustDividers = document.querySelectorAll('.trust-divider');
      gsap.fromTo(trustDividers,
        { scaleY: 0 },
        {
          scaleY: 1,
          stagger: 0.1,
          duration: 0.6,
          delay: 0.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.trust-bar',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    // ── Section Heading Horizontal Line Animations ──
    document.querySelectorAll('.services-header, .case-studies-header, .videos-header, .insights-header, .testimonials-header, .cta-content').forEach(header => {
      const label = header.querySelector('.label');
      if (label) {
        gsap.fromTo(label,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });
  }

  // ══════════════════════════════════════════
  // YouTube Integration (unchanged logic)
  // ══════════════════════════════════════════
  const CHANNEL_ID = 'UCYpqr4ZpSZO16IzBxR08vwQ';
  const videosGrid = document.getElementById('videosGrid');

  const videoData = [
    {
      id: 'oWOjCBHJ37w',
      title: 'How to Build a Personal Brand That Actually Gets Clients',
      thumbnail: `https://img.youtube.com/vi/oWOjCBHJ37w/maxresdefault.jpg`,
    },
    {
      id: 'C-tPgJequkA',
      title: 'The Positioning Strategy Every Founder Needs to Know',
      thumbnail: `https://img.youtube.com/vi/C-tPgJequkA/maxresdefault.jpg`,
    },
  ];

  function renderVideos(videos) {
    videosGrid.innerHTML = '';

    if (videos.length === 0) {
      videosGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 0;">
          <p class="body-md">Videos loading from YouTube...</p>
          <a href="https://www.youtube.com/@priyanshuradia" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="margin-top: 24px;">
            Watch on YouTube
          </a>
        </div>`;
      return;
    }

    videos.forEach((video, idx) => {
      const card = document.createElement('div');
      card.className = `video-card`;
      card.innerHTML = `
        <div class="video-thumbnail-wrapper" data-video-id="${video.id}">
          <img src="${video.thumbnail}" alt="${video.title}" 
               onerror="this.src='https://img.youtube.com/vi/${video.id}/hqdefault.jpg'" />
          <div class="video-play-btn">
            <svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21"/></svg>
          </div>
        </div>
        <div class="video-info">
          <h3 class="video-title">${video.title}</h3>
          <div class="video-meta">
            <span>Priyanshu Radia</span>
            <span>•</span>
            <span>YouTube</span>
          </div>
        </div>`;
      videosGrid.appendChild(card);
    });

    // GSAP stagger animation for video cards
    gsap.fromTo(videosGrid.querySelectorAll('.video-card'),
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#videosGrid',
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Attach click handlers for video playback
    videosGrid.querySelectorAll('.video-thumbnail-wrapper').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const vid = thumb.getAttribute('data-video-id');
        openVideoModal(vid);
      });
    });
  }

  async function fetchYouTubeVideos() {
    try {
      const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
      const corsProxy = `https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`;
      const response = await fetch(corsProxy);

      if (!response.ok) throw new Error('RSS fetch failed');

      const text = await response.text();
      const parser = new DOMParser();
      const xml = parser.parseFromString(text, 'text/xml');
      const entries = xml.querySelectorAll('entry');

      if (entries.length === 0) throw new Error('No entries found');

      const videos = [];
      entries.forEach((entry, i) => {
        if (i >= 6) return;
        const videoId = entry.querySelector('videoId')?.textContent ||
          entry.querySelector('id')?.textContent?.split(':').pop();
        const title = entry.querySelector('title')?.textContent || '';

        if (videoId) {
          videos.push({
            id: videoId,
            title: title,
            thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
          });
        }
      });

      if (videos.length > 0) {
        renderVideos(videos);
        return;
      }
    } catch (err) {
      console.log('RSS feed fetch failed, using fallback videos:', err.message);
    }

    renderVideos(videoData);
  }

  fetchYouTubeVideos();

  // ── Video Modal ──
  const videoModal = document.getElementById('videoModal');
  const videoModalIframe = document.getElementById('videoModalIframe');
  const videoModalClose = document.getElementById('videoModalClose');

  function openVideoModal(videoId) {
    videoModalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
    videoModal.classList.add('active');
    lenis.stop(); // Pause smooth scroll during modal
  }

  function closeVideoModal() {
    videoModal.classList.remove('active');
    videoModalIframe.src = '';
    lenis.start(); // Resume smooth scroll
  }

  videoModalClose.addEventListener('click', closeVideoModal);

  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeVideoModal();
  });

  // ── GSAP Text Hover Animations ──
  const hoverTextElements = document.querySelectorAll('.nav-link, .footer-nav a');
  hoverTextElements.forEach((el) => {
    const split = new SplitType(el, { types: 'chars' });

    el.addEventListener('mouseenter', () => {
      gsap.to(split.chars, {
        y: -4,
        stagger: 0.02,
        duration: 0.2,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1
      });
    });
  });

  // ── Active nav link highlighting via ScrollTrigger ──
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  sections.forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      onToggle: (self) => {
        if (self.isActive) {
          const id = section.getAttribute('id');
          navLinkEls.forEach((link) => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${id}`) {
              link.style.color = 'var(--text-primary)';
            }
          });
        }
      },
    });
  });

  // ── Magnetic hover & GSAP effect on CTA buttons ──
  document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta').forEach((btn) => {

    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, {
        scale: 1.05,
        duration: 0.4,
        ease: 'back.out(1.5)'
      });
    });

    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.4,
        ease: 'power2.out',
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.7,
        ease: 'elastic.out(1, 0.3)',
      });
    });
  });

  // ── Cursor Glow Follower ──
  const cursorGlow = document.querySelector('.cursor-glow');
  if (cursorGlow) {
    let hasMoved = false;

    // Create high-performance GSAP quickTo setters
    const xTo = gsap.quickTo(cursorGlow, "left", { duration: 1.2, ease: "power2.out" });
    const yTo = gsap.quickTo(cursorGlow, "top", { duration: 1.2, ease: "power2.out" });

    window.addEventListener("mousemove", (e) => {
      if (!hasMoved) {
        hasMoved = true;
        cursorGlow.style.opacity = '1';
      }
      xTo(e.clientX);
      yTo(e.clientY);
    });
  }

})();
