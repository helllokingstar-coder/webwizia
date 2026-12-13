// WebWizia Complete Homepage Script — Vanilla JavaScript Only

(function () {
  'use strict';

  const navLinks = document.querySelectorAll('[data-nav-link]');
  const servicesDropdown = document.getElementById('services-dropdown');
  const servicesTrigger = document.getElementById('services-trigger');
  const servicesMenu = document.getElementById('services-menu');
  const serviceJumpLinks = document.querySelectorAll('[data-service-jump]');
  const quoteCtas = document.querySelectorAll('[data-quote-cta]');

  const siteHeader = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileServicesTrigger = document.getElementById('mobile-services-trigger');
  const mobileServicesList = document.getElementById('mobile-services-list');

  const filterButtons = document.querySelectorAll('[data-portfolio-filter]');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  const contactForm = document.getElementById('contact-form');
  const contactServiceSelect = document.getElementById('contact-service');
  const contactDemoResult = document.getElementById('contact-demo-result');
  const contactDemoSummary = document.getElementById('contact-demo-summary');
  const resetContactBtn = document.getElementById('reset-contact-form');

  const videoModal = document.getElementById('video-modal');
  const watchVideoBtn = document.getElementById('watch-video-btn');
  const videoSlides = document.querySelectorAll('.video-slide');
  const videoChapters = document.querySelectorAll('.video-chapter-btn');
  const videoPlayToggle = document.getElementById('video-play-toggle');
  const videoPlayLabel = document.getElementById('video-play-label');

  const readerModal = document.getElementById('reader-modal');
  const readerKicker = document.getElementById('reader-modal-kicker');
  const readerTitle = document.getElementById('reader-modal-title');
  const readerBody = document.getElementById('reader-modal-body');
  const readerCta = document.getElementById('reader-modal-cta');
  const demoOpenButtons = document.querySelectorAll('[data-open-demo]');
  const closeModalButtons = document.querySelectorAll('[data-close-modal]');

  let lastFocusedElement = null;
  let videoTimer = null;
  let currentSlide = 0;
  let isVideoPlaying = true;

  const demoCatalog = {
    corporate: {
      kicker: 'Design Concept · Laptop Mockup',
      title: 'Corporate Business Website Concept',
      service: 'Website Designing',
      summary:
        'A sample multi-section business website layout showing how clear typography, responsive grids, and structured service blocks support visitor trust.',
      bullets: [
        'Clean two-column hero with clear headline and single primary CTA',
        'Responsive desktop, tablet, and mobile navigation patterns',
        'Semantic HTML5 landmarks ready for on-page SEO'
      ]
    },
    saas: {
      kicker: 'Design Concept · Desktop Mockup',
      title: 'B2B Landing Page & SEO Concept',
      service: 'SEO Services',
      summary:
        'A sample landing page concept demonstrating how structured H1–H3 hierarchies, fast WebP assets, and clean internal links reinforce search clarity.',
      bullets: [
        'Logical heading structure aligned with informational and service intent',
        'Explicit image width/height attributes to reduce layout shifts',
        'Clear calls to action connecting readers to project inquiry'
      ]
    },
    local: {
      kicker: 'Design Concept · Desktop & Mobile Mockup',
      title: 'Local Service Responsive Web Concept',
      service: 'Website Designing & SEO Services',
      summary:
        'A sample multi-device concept combining responsive mobile usability with local service-area clarity and inquiry design.',
      bullets: [
        'Consistent content parity across mobile and desktop viewports',
        'Accessible tap targets and clean form validation',
        'Clear local service-area details for regional visibility'
      ]
    }
  };

  function getCurrentPageKey() {
    const path = (window.location.pathname || '/').toLowerCase();
    if (path.endsWith('/website-designing.html') || path.endsWith('/seo-services.html')) return 'services';
    if (path.endsWith('/about.html')) return 'about';
    if (path.endsWith('/portfolio.html')) return 'portfolio';
    if (path.includes('/blog')) return 'blog';
    if (path.endsWith('/contact.html')) return 'contact';
    return 'home';
  }

  function setActiveNav(targetKey) {
    navLinks.forEach(function (link) {
      const isMatch = link.getAttribute('data-nav-link') === targetKey;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  const initialPageKey = getCurrentPageKey();
  setActiveNav(initialPageKey);

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      const href = link.getAttribute('href') || '';
      const key = link.getAttribute('data-nav-link');
      if (href.startsWith('#') && key) {
        setActiveNav(key);
      }
      closeMobileMenu();
      closeServicesDropdown();
    });
  });

  const isHomePage = initialPageKey === 'home';
  const observedSections = isHomePage
    ? ['home', 'about', 'services', 'portfolio', 'blog']
        .map(function (id) {
          return document.getElementById(id);
        })
        .filter(Boolean)
    : [];

  if (isHomePage && 'IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveNav(id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    observedSections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  function openServicesDropdown() {
    if (!servicesTrigger || !servicesMenu) return;
    servicesTrigger.setAttribute('aria-expanded', 'true');
    servicesMenu.hidden = false;
  }

  function closeServicesDropdown() {
    if (!servicesTrigger || !servicesMenu) return;
    servicesTrigger.setAttribute('aria-expanded', 'false');
    servicesMenu.hidden = true;
  }

  if (servicesTrigger && servicesMenu) {
    servicesTrigger.addEventListener('click', function (event) {
      event.stopPropagation();
      const expanded = servicesTrigger.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeServicesDropdown();
      } else {
        openServicesDropdown();
      }
    });
  }

  document.addEventListener('click', function (event) {
    if (servicesDropdown && !servicesDropdown.contains(event.target)) {
      closeServicesDropdown();
    }
    if (siteHeader && mobileDrawer && !mobileDrawer.hidden && !siteHeader.contains(event.target)) {
      closeMobileMenu();
    }
  });

  function preselectService(serviceName) {
    if (!contactServiceSelect || !serviceName) return;
    const match = Array.from(contactServiceSelect.options).find(function (opt) {
      return opt.value === serviceName;
    });
    if (match) contactServiceSelect.value = serviceName;
  }

  if (contactServiceSelect && window.URLSearchParams) {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (serviceParam) {
      preselectService(serviceParam);
    }
  }

  serviceJumpLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeServicesDropdown();
      closeMobileMenu();
      preselectService(link.getAttribute('data-service-jump'));
    });
  });

  quoteCtas.forEach(function (cta) {
    cta.addEventListener('click', function () {
      closeMobileMenu();
      closeServicesDropdown();
      preselectService(cta.getAttribute('data-quote-cta'));
      const nameInput = document.getElementById('contact-name');
      if (nameInput) {
        window.setTimeout(function () {
          nameInput.focus({ preventScroll: true });
        }, 400);
      }
    });
  });

  function openMobileMenu() {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', 'true');
    mobileToggle.setAttribute('aria-label', 'Close navigation menu');
    mobileDrawer.hidden = false;
  }

  function closeMobileMenu() {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.setAttribute('aria-label', 'Open navigation menu');
    mobileDrawer.hidden = true;
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileServicesTrigger && mobileServicesList) {
    mobileServicesTrigger.addEventListener('click', function () {
      const isExpanded = mobileServicesTrigger.getAttribute('aria-expanded') === 'true';
      mobileServicesTrigger.setAttribute('aria-expanded', String(!isExpanded));
      mobileServicesList.hidden = isExpanded;
    });
  }

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1024) {
      closeMobileMenu();
    }
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filterValue = btn.getAttribute('data-portfolio-filter');
      filterButtons.forEach(function (tab) {
        const active = tab === btn;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      portfolioCards.forEach(function (card) {
        const categories = card.getAttribute('data-category') || '';
        card.hidden = !(filterValue === 'all' || categories.includes(filterValue));
      });
    });
  });

  function clearContactErrors() {
    ['error-contact-name', 'error-contact-email', 'error-contact-details'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearContactErrors();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const businessInput = document.getElementById('contact-business');
      const detailsInput = document.getElementById('contact-details');

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const businessVal = businessInput ? businessInput.value.trim() : '';
      const serviceVal = contactServiceSelect ? contactServiceSelect.value : 'Website Designing';
      const detailsVal = detailsInput ? detailsInput.value.trim() : '';

      let isValid = true;

      if (nameVal.length < 2) {
        const err = document.getElementById('error-contact-name');
        if (err) err.textContent = 'Notice: Please enter your name (at least 2 characters).';
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        const err = document.getElementById('error-contact-email');
        if (err) err.textContent = 'Notice: Please enter a valid email address.';
        isValid = false;
      }

      if (detailsVal.length < 10) {
        const err = document.getElementById('error-contact-details');
        if (err) err.textContent = 'Notice: Please share brief project details (at least 10 characters).';
        isValid = false;
      }

      if (!isValid) return;

      contactForm.hidden = true;
      if (contactDemoResult && contactDemoSummary) {
        const businessClause = businessVal ? ' for ' + businessVal : '';
        contactDemoSummary.textContent =
          'Thank you, ' +
          nameVal +
          '. Your inquiry' +
          businessClause +
          ' regarding ' +
          serviceVal +
          ' (' +
          emailVal +
          ') passed local validation.';
        contactDemoResult.hidden = false;
      }
    });
  }

  if (resetContactBtn && contactForm && contactDemoResult) {
    resetContactBtn.addEventListener('click', function () {
      contactForm.reset();
      clearContactErrors();
      contactDemoResult.hidden = true;
      contactForm.hidden = false;
    });
  }

  function openModal(modal) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const focusTarget = modal.querySelector('button, a');
    if (focusTarget) focusTarget.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (modal === videoModal) stopVideoRotation();
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  closeModalButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-close-modal');
      closeModal(document.getElementById(targetId));
    });
  });

  [videoModal, readerModal].forEach(function (modal) {
    if (!modal) return;
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeServicesDropdown();
      closeMobileMenu();
      if (videoModal && !videoModal.hidden) closeModal(videoModal);
      if (readerModal && !readerModal.hidden) closeModal(readerModal);
    }
  });

  function setVideoSlide(index) {
    currentSlide = index % videoSlides.length;
    videoSlides.forEach(function (slide, idx) {
      const active = idx === currentSlide;
      slide.hidden = !active;
      slide.classList.toggle('is-active', active);
    });
    videoChapters.forEach(function (btn, idx) {
      btn.classList.toggle('is-active', idx === currentSlide);
    });
  }

  function startVideoRotation() {
    stopVideoRotation();
    isVideoPlaying = true;
    if (videoPlayLabel) videoPlayLabel.textContent = 'Pause';
    videoTimer = window.setInterval(function () {
      setVideoSlide(currentSlide + 1);
    }, 3600);
  }

  function stopVideoRotation() {
    if (videoTimer) {
      window.clearInterval(videoTimer);
      videoTimer = null;
    }
    isVideoPlaying = false;
    if (videoPlayLabel) videoPlayLabel.textContent = 'Play';
  }

  if (watchVideoBtn) {
    watchVideoBtn.addEventListener('click', function () {
      setVideoSlide(0);
      openModal(videoModal);
      startVideoRotation();
    });
  }

  if (videoPlayToggle) {
    videoPlayToggle.addEventListener('click', function () {
      if (isVideoPlaying) {
        stopVideoRotation();
      } else {
        startVideoRotation();
      }
    });
  }

  videoChapters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetIndex = Number(btn.getAttribute('data-slide-target')) || 0;
      setVideoSlide(targetIndex);
      if (isVideoPlaying) startVideoRotation();
    });
  });

  function openReaderModal(entry, sourceImg) {
    if (!entry || !readerModal || !readerKicker || !readerTitle || !readerBody) return;
    readerKicker.textContent = entry.kicker;
    readerTitle.textContent = entry.title;

    readerBody.innerHTML = '';

    if (sourceImg && (sourceImg.currentSrc || sourceImg.src)) {
      const coverFrame = document.createElement('div');
      coverFrame.className = 'reader-cover-frame';
      const coverImg = document.createElement('img');
      coverImg.src = sourceImg.currentSrc || sourceImg.src;
      coverImg.alt = sourceImg.alt || entry.title;
      coverImg.className = 'reader-cover-img';
      coverImg.setAttribute('referrerpolicy', 'no-referrer');
      coverFrame.appendChild(coverImg);
      readerBody.appendChild(coverFrame);
    }

    if (Array.isArray(entry.paragraphs) && entry.paragraphs.length) {
      entry.paragraphs.forEach(function (text) {
        const p = document.createElement('p');
        p.textContent = text;
        readerBody.appendChild(p);
      });
    } else if (entry.summary) {
      const summaryP = document.createElement('p');
      summaryP.textContent = entry.summary;
      readerBody.appendChild(summaryP);
    }

    if (Array.isArray(entry.bullets) && entry.bullets.length) {
      const subheading = document.createElement('h3');
      subheading.textContent = entry.paragraphs ? 'Actionable Checklist' : 'Key Highlights';
      const list = document.createElement('ul');
      entry.bullets.forEach(function (item) {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
      });
      readerBody.appendChild(subheading);
      readerBody.appendChild(list);
    }

    if (entry.codeTip) {
      const codeHeading = document.createElement('h3');
      codeHeading.textContent = 'Practice in Code';
      const codePre = document.createElement('pre');
      codePre.className = 'seo-code-box';
      codePre.textContent = entry.codeTip;
      readerBody.appendChild(codeHeading);
      readerBody.appendChild(codePre);
    }

    if (readerCta) {
      readerCta.setAttribute('data-quote-cta', entry.service);
      const baseHref = readerCta.getAttribute('href') || '';
      if (baseHref.startsWith('/contact.html')) {
        readerCta.setAttribute('href', '/contact.html?service=' + encodeURIComponent(entry.service));
      }
    }

    openModal(readerModal);
  }

  demoOpenButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const card = btn.closest('.portfolio-card');
      const cardImg = card ? card.querySelector('img') : null;
      openReaderModal(demoCatalog[btn.getAttribute('data-open-demo')], cardImg);
    });
  });

  if (readerCta) {
    readerCta.addEventListener('click', function () {
      const service = readerCta.getAttribute('data-quote-cta');
      closeModal(readerModal);
      preselectService(service);
    });
  }
})();
