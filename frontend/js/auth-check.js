(function() {
    const isLoggedIn = localStorage.getItem('aura_logged_in') === 'true';
    const path = window.location.pathname;

    // 1. Specific Protected Pages (Login is NOT here)
    const protectedPages = [
        'dashboard-admin.html',
        'dashboard-waiter.html',
        'customer-panel.html',
        'admin-menu.html',
        'admin-orders.html',
        'admin-reservations.html',
        'admin-customers-staff.html',
        'admin-payments.html',
        'admin-reviews.html',
        'admin-settings.html'
    ];

    const isProtected = protectedPages.some(p => path.includes(p));

    if (isProtected && !isLoggedIn) {
        console.warn('Unauthorized. Redirecting...');
        // Find the root (handling deeper paths if any)
        const isSubDir = path.includes('/admin-login/') || path.includes('/waiter-login/');
        let redirect = 'index.html';
        
        if (path.includes('admin')) redirect = 'admin-login.html';
        else if (path.includes('waiter')) redirect = 'waiter-login.html';
        else redirect = 'login.html';

        window.location.replace(redirect);
        return;
    }

    // 2. Public UI Update (Login -> Dashboard/Logout)
    document.addEventListener('DOMContentLoaded', () => {
        const navAuth = document.getElementById('nav-links-auth') || document.querySelector('.nav-links');
        if (navAuth && isLoggedIn) {
            const loginBtn = navAuth.querySelector('a[href*="login.html"]');
            if (loginBtn) {
                const user = JSON.parse(localStorage.getItem('aura_user') || '{}');
                const role = user.role || 'customer';
                let dash = 'customer-panel.html';
                if (role === 'admin') dash = 'dashboard-admin.html';
                else if (role === 'waiter') dash = 'dashboard-waiter.html';

                loginBtn.outerHTML = `
                    <a href="${dash}" class="nav-link" style="font-weight:600;">Dashboard</a>
                    <button id="main-logout-btn" onclick="auraLogout()" class="btn btn-secondary" style="margin-left:0.5rem; padding:0.4rem 0.8rem;">Logout</button>
                `;
                if (window.lucide) lucide.createIcons();
            }
        }
    });
})();

window.auraLogout = function() {
    localStorage.removeItem('aura_logged_in');
    localStorage.removeItem('aura_user');
    sessionStorage.removeItem('aura_cart');
    
    // Immediate redirect to Home
    // If we are in a subfolder like 'admin-login/', we need '../'
    let root = '';
    if (window.location.pathname.includes('/admin-login/') || window.location.pathname.includes('/waiter-login/')) {
        root = '../';
    }
    
    window.location.replace(root + 'index.html');
};
