// Common functions for NSTU Portal

// Check if user is logged in (delegate to shared.js if available)
function checkAuth() {
    try {
        if (typeof checkAuthStatus === 'function') {
            checkAuthStatus();
            // update greeting from app.user if available
            const user = (window.app && app.user) || JSON.parse(localStorage.getItem('user') || 'null');
            const greetingEl = document.getElementById('userGreeting');
            if (greetingEl && user) {
                greetingEl.textContent = `Welcome, ${user.name || 'User'}!`;
            }
            return user;
        }
    } catch (_) {}
    // Fallback legacy behavior
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
        if (!window.location.pathname.endsWith('index.html') && !window.location.pathname.endsWith('/')) {
            window.location.href = '../index.html';
        }
        return null;
    }
    const greetingEl = document.getElementById('userGreeting');
    if (greetingEl) {
        greetingEl.textContent = `Welcome, ${user.name || 'User'}!`;
    }
    return user;
}

// No local logout; use shared.js logout()

// Set active navigation link based on current page
function setActiveNav() {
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
}

// Initialize common functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Only run on pages with navigation
    if (document.querySelector('.navbar')) {
        checkAuth();
        if (typeof setActiveNavItem === 'function') {
            setActiveNavItem();
        } else {
            setActiveNav();
        }
    }
});

// Make functions available globally (logout is provided by shared.js)
window.checkAuth = checkAuth;
