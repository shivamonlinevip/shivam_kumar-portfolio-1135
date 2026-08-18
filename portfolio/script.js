/**
 * ============================================================================
 * PORTFOLIO JAVASCRIPT - SHIVAM KUMAR
 * Vanilla JavaScript (ES6) - Zero Dependencies - AWS S3 Static Ready
 * ============================================================================
 * 
 * Features Included:
 * 1. Mobile Hamburger Navigation Toggle & Auto-Close
 * 2. Header Scroll Shadow & Elevation Effect
 * 3. Active Nav Link on Scroll (ScrollSpy)
 * 4. Client-Side Contact Form Validation & Friendly Confirmation (No Backend)
 * 5. Smooth Scroll Helper for Anchors
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. DOM Elements Selection
  // --------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const header = document.getElementById('main-header');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const sections = document.querySelectorAll('section[id]');

  // --------------------------------------------------------------------------
  // 2. Mobile Hamburger Menu Toggle
  // --------------------------------------------------------------------------
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
      hamburgerBtn.classList.toggle('is-active');
      navMenu.classList.toggle('is-open');
    });

    // Auto-close mobile menu when any navigation link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('is-open')) {
          hamburgerBtn.classList.remove('is-active');
          hamburgerBtn.setAttribute('aria-expanded', 'false');
          navMenu.classList.remove('is-open');
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. Header Scroll Styling
  // --------------------------------------------------------------------------
  const handleHeaderScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // Run on initial load

  // --------------------------------------------------------------------------
  // 4. ScrollSpy: Highlight Active Nav Link on Scroll
  // --------------------------------------------------------------------------
  const handleScrollSpy = () => {
    const scrollPosition = window.scrollY + 120; // Offset for sticky header

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', handleScrollSpy, { passive: true });

  // --------------------------------------------------------------------------
  // 5. Contact Form Client-Side Validation (Zero-Backend S3 Hosting)
  // --------------------------------------------------------------------------
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      // Prevent actual form submission to non-existent server
      event.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      const nameValue = nameInput ? nameInput.value.trim() : '';
      const emailValue = emailInput ? emailInput.value.trim() : '';
      const messageValue = messageInput ? messageInput.value.trim() : '';

      // Basic Email Regex Pattern
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Validation Checks
      if (!nameValue || !emailValue || !messageValue) {
        showFormMessage('Please fill in all required fields (Name, Email, and Message).', 'error');
        return;
      }

      if (!emailPattern.test(emailValue)) {
        showFormMessage('Please provide a valid email address.', 'error');
        return;
      }

      // Successful Client-side Validation (Friendly notification for Static S3 Website)
      showFormMessage(
        `Thank you, ${nameValue}! Your message has been prepared. Since this portfolio is hosted statically on Amazon S3, you can also reach me directly at shivam.kumar2025@vitstudent.ac.in or +91 8434609360.`,
        'success'
      );

      // Reset Form fields
      contactForm.reset();
    });
  }

  /**
   * Helper function to display form alert message
   * @param {string} message 
   * @param {'success' | 'error'} type 
   */
  function showFormMessage(message, type) {
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    formStatus.style.display = 'block';

    // Auto-scroll status into view if on mobile
    formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});
