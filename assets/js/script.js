document.addEventListener('DOMContentLoaded', () => {

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // DOM Elements
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById('controls-toggle-btn');
  const closeBtn = document.getElementById('controls-close-btn');
  const panel = document.getElementById('controls-panel');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  const themeButtons = document.querySelectorAll('.theme-select-btn');
  const layoutButtons = document.querySelectorAll('.layout-select-btn');
  const activeThemeLabel = document.getElementById('active-theme-label');
  const activeLayoutLabel = document.getElementById('active-layout-label');
  const resetBtn = document.getElementById('reset-controls-btn');

  // Theme names dictionary for human readable display
  const themeNames = {
    'minimal-light': 'Minimal Light',
    'dark-dev': 'Dark Developer',
    'corporate-navy': 'Corporate Navy',
    'vibrant-creative': 'Vibrant Creative',
    'glassmorphism': 'Glassmorphism',
    'warm-earth': 'Warm Earth'
  };

  const layoutNames = {
    'standard': 'Standard Vertical',
    'sidebar': 'Sidebar Navigator',
    'centered': 'Centered Hero'
  };

  // Toggle Panel Drawer
  function openPanel() {
    panel.classList.remove('translate-x-full', 'opacity-0', 'pointer-events-none');
    panel.classList.add('translate-x-0', 'opacity-100');
  }

  function closePanel() {
    panel.classList.add('translate-x-full', 'opacity-0', 'pointer-events-none');
    panel.classList.remove('translate-x-0', 'opacity-100');
  }

  if (toggleBtn && panel) {
    toggleBtn.addEventListener('click', () => {
      if (panel.classList.contains('translate-x-full')) {
        openPanel();
      } else {
        closePanel();
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closePanel);
  }

  // Close panel when clicking outside
  document.addEventListener('click', (e) => {
    if (panel && toggleBtn && !panel.contains(e.target) && !toggleBtn.contains(e.target) && !panel.classList.contains('translate-x-full')) {
      closePanel();
    }
  });

  // Mobile Navbar Toggle
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // Theme Switcher Functionality
  function setTheme(themeVal) {
    htmlEl.setAttribute('data-theme', themeVal);
    if (activeThemeLabel) {
      activeThemeLabel.textContent = themeNames[themeVal] || themeVal;
    }
    
    // Update button UI states
    themeButtons.forEach(btn => {
      const checkIcon = btn.querySelector('.check-icon');
      if (btn.getAttribute('data-theme-val') === themeVal) {
        btn.classList.add('border-theme-accent', 'ring-2', 'ring-blue-500/20');
        if (checkIcon) checkIcon.classList.remove('hidden');
      } else {
        btn.classList.remove('border-theme-accent', 'ring-2', 'ring-blue-500/20');
        if (checkIcon) checkIcon.classList.add('hidden');
      }
    });

    // Persist setting in localStorage
    localStorage.setItem('portfolio_theme', themeVal);
  }

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const themeVal = btn.getAttribute('data-theme-val');
      setTheme(themeVal);
    });
  });

  // Layout Switcher Functionality
  function setLayout(layoutVal) {
    htmlEl.setAttribute('data-layout', layoutVal);
    if (activeLayoutLabel) {
      activeLayoutLabel.textContent = layoutNames[layoutVal] || layoutVal;
    }

    // Update layout button UI states
    layoutButtons.forEach(btn => {
      const checkIcon = btn.querySelector('.check-icon');
      if (btn.getAttribute('data-layout-val') === layoutVal) {
        btn.classList.add('border-theme-accent', 'ring-2', 'ring-blue-500/20');
        if (checkIcon) checkIcon.classList.remove('hidden');
      } else {
        btn.classList.remove('border-theme-accent', 'ring-2', 'ring-blue-500/20');
        if (checkIcon) checkIcon.classList.add('hidden');
      }
    });

    // Persist setting in localStorage
    localStorage.setItem('portfolio_layout', layoutVal);
  }

  layoutButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const layoutVal = btn.getAttribute('data-layout-val');
      setLayout(layoutVal);
    });
  });

  // Reset Button
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      setTheme('minimal-light');
      setLayout('standard');
    });
  }

  // Initialize from localStorage or defaults
  const savedTheme = localStorage.getItem('portfolio_theme') || 'minimal-light';
  const savedLayout = localStorage.getItem('portfolio_layout') || 'standard';

  setTheme(savedTheme);
  setLayout(savedLayout);

  // Active Section Highlighting on Scroll & Click
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.sidebar-link, #top-nav nav a, #mobile-menu a');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;
    // Check if scrolled to the very bottom of the document
    const isAtBottom = (window.innerHeight + scrollY) >= (document.documentElement.scrollHeight - 50);

    let activeSectionId = '';

    if (isAtBottom) {
      // If at the very bottom, activate the Contact section
      const lastSection = sections[sections.length - 1];
      if (lastSection) {
        activeSectionId = lastSection.getAttribute('id');
      }
    } else {
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          activeSectionId = sectionId;
        }
      });
    }

    if (activeSectionId) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${activeSectionId}`) {
          link.classList.add('nav-link-active');
        } else {
          link.classList.remove('nav-link-active');
        }
      });
    }
  }

  window.addEventListener('scroll', highlightNavOnScroll);
  highlightNavOnScroll(); // Run initially on page load

  // Add click listeners to immediately activate clicked link
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetHref = link.getAttribute('href');
      if (targetHref && targetHref.startsWith('#')) {
        navLinks.forEach(l => l.classList.remove('nav-link-active'));
        // Activate all links matching this href (e.g. sidebar + top nav)
        document.querySelectorAll(`a[href="${targetHref}"]`).forEach(l => l.classList.add('nav-link-active'));
      }
    });
  });

  // ==========================================================================
  // THEME MATCHING CURSOR FOLLOWER LOGIC
  // ==========================================================================
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  if (cursorDot && cursorRing && window.matchMedia('(hover: hover)').matches) {
    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Instant movement for small central dot
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    });

    // Smooth Lerp animation loop for trailing outer ring
    function animateCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Hover effect over clickable / interactive elements
    const interactiveElements = 'a, button, input, textarea, select, .theme-select-btn, .layout-select-btn, .card-theme, [role="button"]';
    
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveElements)) {
        document.body.classList.add('cursor-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveElements)) {
        document.body.classList.remove('cursor-hover');
      }
    });

    // Fade out cursor when mouse leaves viewport window
    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '0.5';
    });
  }
});
