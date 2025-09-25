// Shared utilities loaded by most pages
// Provides a global logout() used by header.html and small helpers.
(function(){
  // Safely parse JSON
  function safeParse(json, fallback){
    try { return JSON.parse(json); } catch(_) { return fallback; }
  }

  // Expose logout globally so header's onclick="logout()" works everywhere
  window.logout = function logout(){
    try { localStorage.clear(); } catch(_) {}
    // Compute correct redirect path whether we're on /index.html or /pages/*.html
    var path = (window.location.pathname || '').replace(/\\/g, '/');
    var toIndex = path.indexOf('/pages/') !== -1 ? '../index.html' : 'index.html';
    window.location.href = toIndex;
  };

  // Update header username if present
  window.updateHeaderUser = function updateHeaderUser(){
    var el = document.getElementById('userName');
    if (!el) return;
    var user = safeParse(localStorage.getItem('userData'), null) || safeParse(localStorage.getItem('user'), null);
    if (user && (user.name || user.studentId)) {
      el.textContent = user.name || user.studentId;
    }
  };

  // Set active navigation link based on current page
  window.setActiveNavItem = function setActiveNavItem(){
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.endsWith(currentPage)) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  };

  // Mobile menu toggle functionality for header
  window.initMobileMenu = function initMobileMenu(){
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        this.classList.toggle('is-active');
        mobileMenu.classList.toggle('is-active');
      });

      // Close mobile menu when clicking outside
      document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
          hamburger.setAttribute('aria-expanded', 'false');
          hamburger.classList.remove('is-active');
          mobileMenu.classList.remove('is-active');
        }
      });

      // Close mobile menu when clicking on a link
      mobileMenu.addEventListener('click', function(e) {
        if (e.target.classList.contains('nav-link')) {
          hamburger.setAttribute('aria-expanded', 'false');
          hamburger.classList.remove('is-active');
          mobileMenu.classList.remove('is-active');
        }
      });
    }
  };

  // Attempt to update header name on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      updateHeaderUser();
      initMobileMenu();
    });
  } else {
    updateHeaderUser();
    initMobileMenu();
  }
})();