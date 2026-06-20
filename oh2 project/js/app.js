/* ==========================================================================
   TaskFlow SaaS Landing Page JavaScript Controller
   Controls interactive widgets, calculators, dark mode engine, & API feeds.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. PREVENT TRANSITION FLASH & INITIATE THEME ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Initialize theme based on localStorage or system preferences
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    body.classList.add('dark-mode');
    themeToggleBtn.setAttribute('aria-pressed', 'true');
  } else {
    body.classList.remove('dark-mode');
    themeToggleBtn.setAttribute('aria-pressed', 'false');
  }

  // Add the theme transition class to body after paint to avoid initial load transition flashes
  setTimeout(() => {
    body.classList.add('theme-transition');
  }, 100);

  // Theme switch action listener
  themeToggleBtn.addEventListener('click', () => {
    const isDarkActive = body.classList.contains('dark-mode');
    if (isDarkActive) {
      body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
      themeToggleBtn.setAttribute('aria-pressed', 'false');
    } else {
      body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
      themeToggleBtn.setAttribute('aria-pressed', 'true');
    }
  });


  // --- 2. STICKY HEADER & SCROLL BEHAVIOR ---
  const siteHeader = document.getElementById('site-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  });


  // --- 3. RESPONSIVE MOBILE NAVIGATION DRAWER ---
  const hamburgerMenu = document.getElementById('hamburger-menu');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const mobileDrawerClose = document.getElementById('mobile-drawer-close');
  const mobileDrawerLinks = document.querySelectorAll('.mobile-drawer-link');
  
  function openMobileMenu() {
    mobileMenuDrawer.classList.add('open');
    mobileMenuDrawer.setAttribute('aria-hidden', 'false');
    hamburgerMenu.setAttribute('aria-expanded', 'true');
    body.style.overflow = 'hidden'; // Stop background scrolling
    
    // Accessibility - Set focus to close button in drawer
    setTimeout(() => {
      mobileDrawerClose.focus();
    }, 100);
  }

  function closeMobileMenu() {
    mobileMenuDrawer.classList.remove('open');
    mobileMenuDrawer.setAttribute('aria-hidden', 'true');
    hamburgerMenu.setAttribute('aria-expanded', 'false');
    body.style.overflow = ''; // Resume background scrolling
    hamburgerMenu.focus();
  }

  hamburgerMenu.addEventListener('click', openMobileMenu);
  mobileDrawerClose.addEventListener('click', closeMobileMenu);

  // Close drawer when a nav link is clicked
  mobileDrawerLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close drawer if user clicks outside the drawer
  document.addEventListener('click', (e) => {
    if (mobileMenuDrawer.classList.contains('open') && 
        !mobileMenuDrawer.contains(e.target) && 
        !hamburgerMenu.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Escape key handler to close navigation drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenuDrawer.classList.contains('open')) {
      closeMobileMenu();
    }
  });


  // --- 4. VALUE SAVINGS CALCULATOR (ROI) ---
  const sliderTeamSize = document.getElementById('slider-team-size');
  const sliderHoursWasted = document.getElementById('slider-hours-wasted');
  const valTeamSize = document.getElementById('val-team-size');
  const valHoursWasted = document.getElementById('val-hours-wasted');
  const roiHours = document.getElementById('roi-hours');
  const roiSavings = document.getElementById('roi-savings');

  // Value formatting helpers
  function animateCounter(element, targetValue, prefix = '', suffix = '') {
    let startValue = parseInt(element.textContent.replace(/[^0-9]/g, '')) || 0;
    const duration = 400; // milliseconds
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsedTime = currentTime - startTime;
      if (elapsedTime >= duration) {
        element.textContent = prefix + targetValue.toLocaleString() + suffix;
      } else {
        const progress = elapsedTime / duration;
        // Ease-out quad formula
        const easeProgress = progress * (2 - progress);
        const currentValue = Math.floor(startValue + (targetValue - startValue) * easeProgress);
        element.textContent = prefix + currentValue.toLocaleString() + suffix;
        requestAnimationFrame(updateCounter);
      }
    }
    requestAnimationFrame(updateCounter);
  }

  function calculateSavings() {
    const teamSize = parseInt(sliderTeamSize.value);
    const hoursWasted = parseInt(sliderHoursWasted.value);
    
    // Set labels
    valTeamSize.textContent = teamSize;
    valHoursWasted.textContent = hoursWasted + ' hrs';
    
    // Formula: Size * WastedHours * 52 weeks * 0.70 efficiency multiplier
    const totalHoursReclaimed = Math.round(teamSize * hoursWasted * 52 * 0.70);
    // Budget recovered at average hourly tech rate of $50
    const totalBudgetSaved = totalHoursReclaimed * 50;

    animateCounter(roiHours, totalHoursReclaimed);
    animateCounter(roiSavings, totalBudgetSaved, '$');
  }

  // Trigger calculations on sliders inputs
  sliderTeamSize.addEventListener('input', calculateSavings);
  sliderHoursWasted.addEventListener('input', calculateSavings);
  
  // Initial run
  calculateSavings();


  // --- 5. PRICING FREQUENCY TOGGLE ---
  const pricingToggleBtn = document.getElementById('pricing-toggle-btn');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearly = document.getElementById('label-yearly');
  
  const priceStarter = document.getElementById('price-starter');
  const priceProfessional = document.getElementById('price-professional');
  const priceEnterprise = document.getElementById('price-enterprise');

  // Rates definitions
  const monthlyRates = { starter: 0, professional: 19, enterprise: 49 };
  const yearlyRates = { starter: 0, professional: 15, enterprise: 39 };

  pricingToggleBtn.addEventListener('click', () => {
    const isYearly = pricingToggleBtn.getAttribute('aria-checked') === 'true';
    
    if (isYearly) {
      // Switch back to Monthly
      pricingToggleBtn.setAttribute('aria-checked', 'false');
      labelMonthly.classList.add('text-bold');
      labelYearly.classList.remove('text-bold');
      
      animateCounter(priceStarter, monthlyRates.starter);
      animateCounter(priceProfessional, monthlyRates.professional);
      animateCounter(priceEnterprise, monthlyRates.enterprise);
      
      document.querySelectorAll('.billing-cycle').forEach(el => el.textContent = '/month');
    } else {
      // Switch to Yearly (discounted)
      pricingToggleBtn.setAttribute('aria-checked', 'true');
      labelMonthly.classList.remove('text-bold');
      labelYearly.classList.add('text-bold');
      
      animateCounter(priceStarter, yearlyRates.starter);
      animateCounter(priceProfessional, yearlyRates.professional);
      animateCounter(priceEnterprise, yearlyRates.enterprise);
      
      document.querySelectorAll('.billing-cycle').forEach(el => el.textContent = '/month (billed annually)');
    }
  });


  // --- 6. WHAT'S NEW BLOG (JSONPLACEHOLDER API LOAD) ---
  const blogGrid = document.getElementById('blog-grid');
  const blogErrorState = document.getElementById('blog-error-state');
  const blogRetryBtn = document.getElementById('blog-retry-btn');
  
  // Mock tags and authors for richer design
  const blogTags = ['PRODUCT', 'ENGINEERING', 'CASE STUDY', 'TIPS & TRICKS', 'SECURITY', 'COLLABORATION'];
  const authorNames = ['Sarah Chen', 'Marcus Vance', 'Linus Odegard', 'Chloe Mitchell', 'David Miller', 'Elena Rostova'];

  async function fetchLatestUpdates() {
    // Show skeleton grids, hide error alerts
    blogGrid.classList.remove('hidden');
    blogErrorState.classList.add('hidden');
    
    // Re-render empty skeletons to show fresh loader animations if retrying
    blogGrid.innerHTML = Array(6).fill(0).map(() => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-img"></div>
        <div class="skeleton-line skeleton-title"></div>
        <div class="skeleton-line skeleton-body-1"></div>
        <div class="skeleton-line skeleton-body-2"></div>
      </div>
    `).join('');

    try {
      // Fetch data
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
      
      if (!response.ok) {
        throw new Error('Failed to retrieve news feed.');
      }
      
      const posts = await response.json();
      
      // Simulate slight network latency (e.g. 800ms) to ensure users see skeleton transitions
      await new Promise(resolve => setTimeout(resolve, 800));
      
      renderBlogPosts(posts);
      
    } catch (error) {
      console.error('Error loading blog feeds:', error);
      blogGrid.classList.add('hidden');
      blogErrorState.classList.remove('hidden');
    }
  }

  function renderBlogPosts(posts) {
    blogGrid.innerHTML = ''; // Clear skeleton elements
    
    posts.forEach((post, index) => {
      const card = document.createElement('article');
      card.classList.add('blog-card');
      
      // Assign tag and author
      const tag = blogTags[index % blogTags.length];
      const author = authorNames[index % authorNames.length];
      const date = new Date(2026, 5, 20 - index).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
      
      card.innerHTML = `
        <span class="blog-tag">${tag}</span>
        <h3 class="blog-card-title">${post.title}</h3>
        <p class="blog-card-body">${post.body}</p>
        <div class="blog-card-footer">
          <div class="blog-author">
            <div class="blog-author-avatar" aria-hidden="true">${author.substring(0,2)}</div>
            <span>${author}</span>
          </div>
          <time datetime="2026-06-20">${date}</time>
        </div>
      `;
      
      blogGrid.appendChild(card);
    });
  }

  // Event handlers for blog updates
  blogRetryBtn.addEventListener('click', fetchLatestUpdates);
  
  // Initial fetch
  fetchLatestUpdates();


  // --- 7. CONTACT FORM CLIENT-SIDE VALIDATION ---
  const contactForm = document.getElementById('contact-form');
  const inputName = document.getElementById('contact-name');
  const inputEmail = document.getElementById('contact-email');
  const inputMessage = document.getElementById('contact-message');
  const submitBtn = document.getElementById('contact-submit-btn');
  const successState = document.getElementById('contact-success-state');
  const resetBtn = document.getElementById('contact-reset-btn');

  // Input fields validation error element map
  const fields = [
    { input: inputName, error: document.getElementById('name-error'), validate: val => val.trim().length > 0 },
    { input: inputEmail, error: document.getElementById('email-error'), validate: val => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(val.trim());
      } 
    },
    { input: inputMessage, error: document.getElementById('message-error'), validate: val => val.trim().length > 0 }
  ];

  function validateField(field) {
    const isValid = field.validate(field.input.value);
    if (isValid) {
      field.error.classList.add('hidden');
      field.input.removeAttribute('aria-invalid');
    } else {
      field.error.classList.remove('hidden');
      field.input.setAttribute('aria-invalid', 'true');
    }
    return isValid;
  }

  // Instantly validate elements on input keys or when losing focus
  fields.forEach(field => {
    field.input.addEventListener('input', () => {
      // Clear errors immediately once text becomes valid
      if (field.validate(field.input.value)) {
        field.error.classList.add('hidden');
        field.input.removeAttribute('aria-invalid');
      }
    });

    field.input.addEventListener('blur', () => {
      validateField(field);
    });
  });

  // Handle form submission
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Run validation across all fields
    let formIsValid = true;
    fields.forEach(field => {
      const fieldValid = validateField(field);
      if (!fieldValid) formIsValid = false;
    });

    if (formIsValid) {
      // Show loading spinner inside submit button
      const btnText = submitBtn.querySelector('.btn-text');
      const spinner = submitBtn.querySelector('.spinner');
      
      submitBtn.disabled = true;
      btnText.textContent = 'Sending Message';
      spinner.classList.remove('hidden');
      
      try {
        // Mock API validation delay (e.g. 1.2 seconds)
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        // Hide form inputs card, display success state
        contactForm.classList.add('hidden');
        successState.classList.remove('hidden');
        
        // Accessibility alert
        successState.focus();
        
      } catch (error) {
        console.error('Submission failed:', error);
      } finally {
        // Reset loader properties
        submitBtn.disabled = false;
        btnText.textContent = 'Send Message';
        spinner.classList.add('hidden');
      }
    } else {
      // Focus on the first invalid field for better accessibility
      const firstInvalidField = fields.find(field => field.error.classList.contains('hidden') === false);
      if (firstInvalidField) {
        firstInvalidField.input.focus();
      }
    }
  });

  // Handle form reset
  resetBtn.addEventListener('click', () => {
    // Clear field entries
    fields.forEach(field => {
      field.input.value = '';
      field.error.classList.add('hidden');
      field.input.removeAttribute('aria-invalid');
    });
    
    // Toggle card overlays
    successState.classList.add('hidden');
    contactForm.classList.remove('hidden');
    
    inputName.focus();
  });
});
