/* =========================================================
   KISHORE KANNAN — PORTFOLIO SCRIPTS v4
   Mobile menu, typing effect, scroll spy, counter animation,
   header scroll state, smooth scroll with header offset.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const menuIcon = document.getElementById('menu-icon');
  const navLinks = document.querySelectorAll('.nav-link');

  // ===== MOBILE MENU =====
  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navbar.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuIcon.classList.toggle('bx-menu-alt-right');
      menuIcon.classList.toggle('bx-x');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuIcon.classList.add('bx-menu-alt-right');
        menuIcon.classList.remove('bx-x');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('click', (e) => {
      if (navbar.classList.contains('active') && 
          !navbar.contains(e.target) && 
          !menuToggle.contains(e.target)) {
        navbar.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuIcon.classList.add('bx-menu-alt-right');
        menuIcon.classList.remove('bx-x');
        document.body.style.overflow = '';
      }
    });
  }

  // ===== HEADER SCROLL EFFECT =====
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // ===== TYPING EFFECT =====
  if (typeof Typed !== 'undefined') {
    new Typed('.typing-text', {
      strings: [
        'Java Full Stack Developer',
        'Spring Boot Engineer',
        'React.js Developer',
        'REST API Designer',
        'AI Integration Specialist'
      ],
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 2200,
      startDelay: 400,
      loop: true,
      showCursor: false
    });
  }

  // ===== SCROLL SPY =====
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    root: null,
    rootMargin: '-15% 0px -55% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // ===== SMOOTH SCROLL WITH HEADER OFFSET =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 64;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== STAT COUNTER ANIMATION =====
  const statNumbers = document.querySelectorAll('.stat-box h2[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const duration = 2000;
        const start = performance.now();

        const animate = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current + '+';

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(num => counterObserver.observe(num));

  // ===== SCROLL REVEAL FALLBACK =====
  const supportsScrollAnim = CSS.supports('animation-timeline', 'scroll()');

  if (!supportsScrollAnim && typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
      origin: 'bottom',
      distance: '24px',
      duration: 700,
      delay: 80,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      reset: false
    });

    sr.reveal('.section-title', { interval: 80 });
    sr.reveal('.stat-box', { interval: 80, distance: '16px' });
    sr.reveal('.about-image', { origin: 'left', distance: '30px' });
    sr.reveal('.about-content', { origin: 'right', distance: '30px', delay: 150 });
    sr.reveal('.about-card', { interval: 80, distance: '16px' });
    sr.reveal('.timeline-item', { interval: 120, origin: 'left', distance: '24px' });
    sr.reveal('.skill-card', { interval: 80, distance: '20px' });
    sr.reveal('.project-card', { interval: 100, distance: '24px' });
    sr.reveal('.client-card', { interval: 80, distance: '20px' });
    sr.reveal('.mini-project', { interval: 60, distance: '16px' });
    sr.reveal('.contact-box', { interval: 80, origin: 'left', distance: '16px' });
    sr.reveal('.contact-form', { origin: 'right', distance: '24px', delay: 150 });
  }

  // ===== CONTACT FORM =====
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your message! I will get back to you soon.');
      contactForm.reset();
    });
  }
});