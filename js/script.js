/* ============================================================
   TravelGo - Main JavaScript
   Author: Junior Frontend Developer
   Description: All interactive features for the travel website
   ============================================================ */

/* Wait for the DOM to be fully loaded before running code */
document.addEventListener('DOMContentLoaded', function () {

  /* ==========================================================
     1. LOADING SCREEN
     Hide the loading screen after the page loads
     ========================================================== */
  window.addEventListener('load', function () {
    const loadingScreen = document.getElementById('loading-screen');
    // Add a small delay so the loading animation is visible
    setTimeout(function () {
      loadingScreen.classList.add('hidden');
    }, 800);
  });

  /* ==========================================================
     2. MOBILE MENU TOGGLE
     Open/close the navigation menu on mobile devices
     ========================================================== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', function () {
    // Toggle the open classes
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    // Update aria-expanded for accessibility
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close the mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ==========================================================
     3. STICKY NAVBAR + ACTIVE NAV LINK + BACK TO TOP + PROGRESS
     Handles scroll-based behaviors
     ========================================================== */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');
  const scrollProgress = document.getElementById('scroll-progress');
  const sections = document.querySelectorAll('section[id]');
  const navLinkElements = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function () {
    const scrollY = window.pageYOffset;

    // 3a. Add shadow (scrolled state) to navbar
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // 3b. Show/hide back to top button
    if (scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }

    // 3c. Update scroll progress bar width
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollY / totalHeight) * 100;
    scrollProgress.style.width = progress + '%';

    // 3d. Highlight active navigation link based on current section
    let currentSection = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinkElements.forEach(function (link) {
      link.classList.remove('active');
      // Match the href (#id) with the current section id
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  });

  /* ==========================================================
     4. SMOOTH SCROLLING (Back to top)
     Scroll to the top of the page when button is clicked
     ========================================================== */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ==========================================================
     5. DARK MODE TOGGLE
     Switch between light and dark themes
     ========================================================== */
  const darkToggle = document.getElementById('dark-toggle');
  const darkToggleMobile = document.getElementById('dark-toggle-mobile');

  // Function to apply dark mode state
  function applyDarkMode(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    // Update button emoji
    const icon = isDark ? '☀️' : '🌙';
    darkToggle.textContent = icon;
    darkToggleMobile.textContent = icon;
    // Save preference in localStorage
    localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
  }

  // Check for saved preference on page load
  const savedMode = localStorage.getItem('darkMode');
  if (savedMode === 'enabled') {
    applyDarkMode(true);
  }

  // Both toggle buttons use the same handler
  function toggleDarkMode() {
    const isDark = !document.body.classList.contains('dark-mode');
    applyDarkMode(isDark);
  }

  darkToggle.addEventListener('click', toggleDarkMode);
  darkToggleMobile.addEventListener('click', toggleDarkMode);

  /* ==========================================================
     6. REVEAL ANIMATION ON SCROLL
     Element fades in when it enters the viewport
     ========================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  // Use Intersection Observer for performance
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ==========================================================
     7. ANIMATED COUNTERS
     Count up numbers when they enter the viewport
     ========================================================== */
  const counters = document.querySelectorAll('.counter');

  const counterObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // ~60fps

        let current = 0;
        const countUp = setInterval(function () {
          current += step;
          if (current >= target) {
            counter.textContent = target.toLocaleString();
            clearInterval(countUp);
          } else {
            counter.textContent = Math.floor(current).toLocaleString();
          }
        }, 16);

        observer.unobserve(counter); // Count only once
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (counter) {
    counterObserver.observe(counter);
  });

  /* ==========================================================
     8. TESTIMONIAL SLIDER
     Previous/Next navigation through testimonials
     ========================================================== */
  const slider = document.getElementById('slider');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  let currentIndex = 0;

  // Function to update the slider position
  function updateSlider() {
    slider.style.transform = 'translateX(-' + currentIndex * 100 + '%)';
  }

  // Next button: go forward, wrap to start
  nextBtn.addEventListener('click', function () {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  });

  // Previous button: go backward, wrap to end
  prevBtn.addEventListener('click', function () {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
  });

  // Auto-play: advance slide every 5 seconds
  let autoPlay = setInterval(function () {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  }, 5000);

  // Pause auto-play when hovering over the slider
  slider.addEventListener('mouseenter', function () {
    clearInterval(autoPlay);
  });

  // Resume auto-play when leaving the slider
  slider.addEventListener('mouseleave', function () {
    autoPlay = setInterval(function () {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider();
    }, 5000);
  });

  /* ==========================================================
     9. DESTINATION SEARCH FILTER
     Filter destination cards by name as user types
     ========================================================== */
  const searchInput = document.getElementById('destination-search');
  const destinationCards = document.querySelectorAll('.destination-card');

  searchInput.addEventListener('input', function () {
    const query = searchInput.value.toLowerCase().trim();

    destinationCards.forEach(function (card) {
      const name = card.getAttribute('data-name').toLowerCase();
      // Show card if name includes query text, otherwise hide
      if (name.includes(query)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });

  /* ==========================================================
     10. FAQ ACCORDION
     Expand/collapse answer sections
     ========================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Close all items
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // If this item wasn't open, open it
      if (!isOpen) {
        item.classList.add('open');
        item.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ==========================================================
     11. CONTACT FORM VALIDATION
     Validate and submit the contact form
     ========================================================== */
  const contactForm = document.getElementById('contact-form');

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent default page reload

    let isValid = true;

    // Helper to display error messages
    function setError(inputId, errorId, message) {
      document.getElementById(errorId).textContent = message;
      isValid = false;
    }

    function clearError(errorId) {
      document.getElementById(errorId).textContent = '';
    }

    // --- Validate Name ---
    const name = document.getElementById('name').value.trim();
    if (name === '') {
      setError('name', 'name-error', 'Please enter your name.');
    } else if (name.length < 3) {
      setError('name', 'name-error', 'Name must be at least 3 characters.');
    } else {
      clearError('name-error');
    }

    // --- Validate Email ---
    const email = document.getElementById('email').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
      setError('email', 'email-error', 'Please enter your email.');
    } else if (!emailPattern.test(email)) {
      setError('email', 'email-error', 'Please enter a valid email address.');
    } else {
      clearError('email-error');
    }

    // --- Validate Phone ---
    const phone = document.getElementById('phone').value.trim();
    const phonePattern = /^[0-9+\-\s()]{7,}$/;
    if (phone === '') {
      setError('phone', 'phone-error', 'Please enter your phone number.');
    } else if (!phonePattern.test(phone)) {
      setError('phone', 'phone-error', 'Please enter a valid phone number.');
    } else {
      clearError('phone-error');
    }

    // --- Validate Destination ---
    const destination = document.getElementById('destination').value;
    if (destination === '') {
      setError('destination', 'destination-error', 'Please select a destination.');
    } else {
      clearError('destination-error');
    }

    // --- Validate Message ---
    const message = document.getElementById('message').value.trim();
    if (message === '') {
      setError('message', 'message-error', 'Please enter your message.');
    } else if (message.length < 10) {
      setError('message', 'message-error', 'Message must be at least 10 characters.');
    } else {
      clearError('message-error');
    }

    // --- Show success message if valid ---
    const successMsg = document.getElementById('form-success');
    if (isValid) {
      successMsg.textContent = '✅ Your message has been sent successfully! We\'ll get back to you soon.';
      successMsg.className = 'form-msg success';
      contactForm.reset(); // Clear the form fields
    } else {
      successMsg.textContent = '';
    }
  });

  /* ==========================================================
     12. NEWSLETTER FORM VALIDATION
     ========================================================== */
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterMsg = document.getElementById('newsletter-msg');

  newsletterForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const email = document.getElementById('newsletter-email').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === '' || !emailPattern.test(email)) {
      newsletterMsg.textContent = '⚠️ Please enter a valid email address.';
      newsletterMsg.className = 'form-msg error-msg';
    } else {
      newsletterMsg.textContent = '🎉 Thank you for subscribing!';
      newsletterMsg.className = 'form-msg success';
      document.getElementById('newsletter-email').value = '';
    }
  });

  /* ==========================================================
     13. READ MORE BUTTON (About section)
     Toggle hidden text
     ========================================================== */
  const readMoreBtn = document.getElementById('read-more-btn');
  const readMoreText = document.getElementById('read-more-text');

  readMoreBtn.addEventListener('click', function () {
    const isHidden = readMoreText.classList.contains('hidden');
    if (isHidden) {
      readMoreText.classList.remove('hidden');
      readMoreBtn.textContent = 'Read Less';
    } else {
      readMoreText.classList.add('hidden');
      readMoreBtn.textContent = 'Read More';
    }
  });

  /* ==========================================================
     14. BOOK NOW BUTTONS (scroll helpers)
     Attach click listeners to booking buttons
     ========================================================== */
  // Destination card "Book Now" buttons → scroll to packages
  const bookPackageBtns = document.querySelectorAll('.book-package-btn');
  bookPackageBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('packages').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Package "Book Now" buttons → scroll to contact form
  const bookContactBtns = document.querySelectorAll('.book-contact-btn');
  bookContactBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ==========================================================
     15. CURRENT YEAR (Footer)
     Auto-update the copyright year
     ========================================================== */
  const yearElement = document.getElementById('year');
  yearElement.textContent = new Date().getFullYear();

}); // End of DOMContentLoaded
