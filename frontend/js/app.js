/**
 * Aura | Restaurant Management System
 * Core JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // 0. Check Login Expiry (3 Days)
    const storedUser = localStorage.getItem('aura_user');
    if (storedUser) {
        try {
            const userObj = JSON.parse(storedUser);
            if (userObj.expires && new Date().getTime() > userObj.expires) {
                localStorage.removeItem('aura_user');
                localStorage.removeItem('aura_logged_in');
            }
        } catch(e) {}
    }

    // 1. Initialize Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Auto-set login state if on customer panel
    if (window.location.pathname.includes('customer-panel.html')) {
        localStorage.setItem('aura_logged_in', 'true');
    }

    // Login/Logout state handling moved to auth-check.js or specific page logic

    // 2. Form Validation & Submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            let isValid = true;
            const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--danger)';
                    input.style.boxShadow = '0 0 0 1px var(--danger)';
                    input.style.animation = 'shake 0.4s';
                    setTimeout(() => input.style.animation = '', 400);
                } else {
                    input.style.borderColor = 'var(--border-color)';
                    input.style.boxShadow = 'none';
                }
            });

            if (!isValid) {
                e.preventDefault();
            } else {
                if (form.id === 'reservation-form') {
                    e.preventDefault();
                    
                    if (window.db && window.db.addReservation) {
                        const date = document.getElementById('date').value;
                        const time = document.getElementById('time').value;
                        const guests = document.getElementById('guests').value;
                        const name = document.getElementById('name').value;
                        window.db.addReservation({
                            customer: name,
                            date: date,
                            time: time,
                            guests: guests,
                            status: 'Confirmed'
                        });
                    }

                    document.getElementById('reservation-success').style.display = 'block';
                    form.reset();
                } else if (form.getAttribute('action') === 'customer-panel.html') {
                    // Set login session for customer
                    e.preventDefault();
                    localStorage.setItem('aura_logged_in', 'true');
                    window.location.href = 'customer-panel.html';
                }
            }
        });

        // Clear error styling on input
        form.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('input', () => {
                input.style.borderColor = 'var(--accent)';
                input.style.boxShadow = '0 0 0 1px var(--accent)';
            });
            input.addEventListener('blur', () => {
                input.style.borderColor = 'var(--border-color)';
                input.style.boxShadow = 'none';
            });
        });
    });

    // 3. True Cart Logic
    let cart = JSON.parse(sessionStorage.getItem('aura_cart') || '[]');

    function updateCartUI() {
        const cartBtns = document.querySelectorAll('.cart-nav-btn, .btn-primary[href="cart.html"]');
        let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

        cartBtns.forEach(btn => {
            btn.innerHTML = `<i data-lucide="shopping-cart" style="width: 16px; height: 16px;"></i> Cart (${totalItems})`;
        });

        // If on cart page
        const cartContainer = document.getElementById('cart-items-container');
        if (cartContainer) {
            renderCartPage();
        }

        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    // Use Event Delegation for dynamically added menu items
    document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('.menu-card .btn-secondary');
        if (!btn) return;
        if (!btn.innerText.toLowerCase().includes('add to cart')) return;

        e.preventDefault();
        const card = btn.closest('.menu-card');
        const name = card.querySelector('h3').innerText;
        const priceText = card.querySelector('.price').innerText;
        const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
        const imgEl = card.querySelector('img');
        const img = imgEl ? imgEl.src : '';

        const existingItem = cart.find(i => i.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price, quantity: 1, img });
        }
        sessionStorage.setItem('aura_cart', JSON.stringify(cart));

        // Button feedback animation
        const originalText = btn.innerHTML;
        btn.innerHTML = `<i data-lucide="check" style="width:14px;height:14px;color:var(--success);"></i> Added`;
        btn.style.borderColor = 'var(--success)';
        btn.style.color = 'var(--success)';
        btn.style.backgroundColor = '#D1FAE5';
        if (typeof lucide !== 'undefined') lucide.createIcons();

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.borderColor = 'var(--border-color)';
            btn.style.color = 'var(--text-primary)';
            btn.style.backgroundColor = 'var(--card-bg)';
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 1000);

        updateCartUI();
    });

    function renderCartPage() {
        const container = document.getElementById('cart-items-container');
        const emptyMsg = document.getElementById('empty-cart-msg');
        const subtotalEl = document.getElementById('summary-subtotal');
        const taxEl = document.getElementById('summary-tax');
        const totalEl = document.getElementById('summary-total');

        if (!container) return; // Not on cart page

        // Clear existing rows (keep the empty msg template)
        Array.from(container.children).forEach(child => {
            if (child.id !== 'empty-cart-msg') container.removeChild(child);
        });

        if (cart.length === 0) {
            emptyMsg.style.display = 'block';
            subtotalEl.innerText = '₹0';
            taxEl.innerText = '₹0';
            totalEl.innerText = '₹0';
            return;
        }

        emptyMsg.style.display = 'none';
        let subtotal = 0;

        cart.forEach((item, index) => {
            subtotal += item.price * item.quantity;
            const row = document.createElement('div');
            row.className = 'cart-item px-6';
            row.innerHTML = `
                <img src="${item.img || 'https://via.placeholder.com/80'}" class="cart-item-img" alt="${item.name}">
                <div class="cart-item-details">
                    <h3 style="font-size: 1rem; margin-bottom:0.25rem;">${item.name}</h3>
                    <div class="flex items-center gap-3">
                        <div class="flex items-center gap-2" style="background: var(--bg-color); border-radius: var(--radius-full); padding: 0.15rem 0.5rem; border: 1px solid var(--border-color);">
                            <button class="qty-btn" onclick="updateCartQty(${index}, -1)" style="border:none; background:none; cursor:pointer; color:var(--text-secondary); display:flex; align-items:center;"><i data-lucide="minus" style="width:12px; height:12px;"></i></button>
                            <span style="font-size: 0.875rem; font-weight: 600; min-width: 20px; text-align: center;">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateCartQty(${index}, 1)" style="border:none; background:none; cursor:pointer; color:var(--accent); display:flex; align-items:center;"><i data-lucide="plus" style="width:12px; height:12px;"></i></button>
                        </div>
                    </div>
                </div>
                <div class="text-right">
                    <p class="cart-item-price mb-2">₹${(item.price * item.quantity).toFixed(2)}</p>
                    <span class="cart-item-remove text-sm font-medium" onclick="removeCartItem(${index})">Remove</span>
                </div>
            `;
            container.appendChild(row);
        });

        const tax = subtotal * 0.05;
        const total = subtotal + tax;

        subtotalEl.innerText = '₹' + subtotal.toFixed(2);
        taxEl.innerText = '₹' + tax.toFixed(2);
        totalEl.innerText = '₹' + total.toFixed(2);

        // Add remove listeners (if not using onclick)
        // Manual helpers for quantity
        window.updateCartQty = function(index, delta) {
            cart[index].quantity += delta;
            if (cart[index].quantity < 1) {
                cart.splice(index, 1);
            }
            sessionStorage.setItem('aura_cart', JSON.stringify(cart));
            updateCartUI();
        };

        window.removeCartItem = function(index) {
            cart.splice(index, 1);
            sessionStorage.setItem('aura_cart', JSON.stringify(cart));
            updateCartUI();
        };
    }

    // Checkout handler
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Your cart is empty!');
                return;
            }
            // Redirect to the new payment page instead of clearing here
            window.location.href = 'payment.html';
        });
    }

    updateCartUI();

    // 4. Menu Filter & Search Logic (Removed - Handled dynamically by per-page render logic)

    // 5. Dashboard Sidebar Switching (Simulated)
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
            if (link.getAttribute('href') === '#') {
                e.preventDefault();
                sidebarLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                showToast(`${text} section clicked. This feature is being simulated.`);
            }
    });

    // Customer logout handled by window.auraLogout in auth-check.js

    // 5.1 Global Unimplemented Feature Catch
    document.addEventListener('click', (e) => {
        const target = e.target.closest('a, button');
        if (!target) return;

        const href = target.getAttribute('href');
        const isPlaceholder = href === '#' || (target.tagName === 'BUTTON' && !target.id && !target.type === 'submit' && !target.getAttribute('onclick'));

        // Ignore if it has a specific action already or is a menu filter
        if (isPlaceholder && !target.classList.contains('filter-btn') && !target.classList.contains('cart-item-remove')) {
            e.preventDefault();
            const text = target.innerText.trim() || 'This feature';
            showToast(`${text} is coming soon in the next update!`);
        }
    });

    // 6. Print Bill Logic
    const printBtn = document.getElementById('print-bill-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            prepareBill();
            window.print();
        });
    }

    function prepareBill() {
        const billNo = document.getElementById('bill-no');
        const billTable = document.getElementById('bill-table');
        const billDate = document.getElementById('bill-date');
        const billItems = document.querySelector('#bill-items tbody');
        const billSubtotal = document.getElementById('bill-subtotal');
        const billTax = document.getElementById('bill-tax');
        const billTotal = document.getElementById('bill-total');

        if (!billItems) return;

        // Set date
        billDate.innerText = new Date().toLocaleDateString();

        // If on Waiter Dashboard, pull from the visible order list
        const activeOrderItems = document.querySelectorAll('.order-item-row');
        if (activeOrderItems.length > 0) {
            billItems.innerHTML = '';
            let subtotal = 0;
            activeOrderItems.forEach(row => {
                const qtyText = row.querySelector('div[style*="font-weight:600"]').innerText.replace('x', '');
                const name = row.querySelector('p[style*="font-weight:500"]').innerText;
                const priceText = row.querySelector('.text-right p').innerText;
                const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
                const total = price; // In the UI the price shown is already the total for that row or we assume it's unit price. Let's assume total.

                subtotal += total;

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${name}</td>
                    <td>${qtyText}</td>
                    <td>₹${(total / parseInt(qtyText)).toFixed(2)}</td>
                    <td style="text-align: right;">₹${total.toFixed(2)}</td>
                `;
                billItems.appendChild(tr);
            });

            const tax = subtotal * 0.05;
            billSubtotal.innerText = '₹' + subtotal.toFixed(2);
            billTax.innerText = '₹' + tax.toFixed(2);
            billTotal.innerText = '₹' + (subtotal + tax).toFixed(2);
        }
    }

    // 7. Toast Notification System
    function showToast(message) {
        let toast = document.getElementById('aura-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'aura-toast';
            document.body.appendChild(toast);
        }

        toast.innerText = message;
        toast.className = 'show';
        setTimeout(() => { toast.className = toast.className.replace('show', ''); }, 3000);
    }

    // 9. Mobile Sidebar Toggle
    const sidebar = document.querySelector('.sidebar');
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const header = document.querySelector('.page-header') || document.querySelector('.navbar-content');

    if (toggleBtn && sidebar) {
        // Create overlay if it doesn't exist
        let overlay = document.querySelector('.sidebar-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            document.body.appendChild(overlay);
        }

        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('active');
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
        });
    }

    // 10. Public Mobile Nav (if exists)
    const navLinksParent = document.querySelector('.nav-links');
    if (toggleBtn && navLinksParent && document.querySelector('.navbar')) {
        toggleBtn.addEventListener('click', () => {
            navLinksParent.classList.toggle('mobile-open');
        });
    }

    // 8. Inject global styles for animations and Toast
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        .cart-item-remove { cursor: pointer; color: var(--danger); }
        .cart-item-remove:hover { color: #991b1b; }

        #aura-toast {
            visibility: hidden;
            min-width: 250px;
            background-color: var(--accent);
            color: #fff;
            text-align: center;
            border-radius: var(--radius-md);
            padding: 1rem;
            position: fixed;
            z-index: 1000;
            left: 50%;
            bottom: 30px;
            transform: translateX(-50%);
            font-size: 0.875rem;
            box-shadow: var(--shadow-lg);
        }

        #aura-toast.show {
            visibility: visible;
            animation: fadein 0.5s, fadeout 0.5s 2.5s;
        }

        @keyframes fadein {
            from {bottom: 0; opacity: 0;}
            to {bottom: 30px; opacity: 1;}
        }

        @keyframes fadeout {
            from {bottom: 30px; opacity: 1;}
            to {bottom: 0; opacity: 0;}
        }

        /* Mobile Nav Overwrite */
        @media (max-width: 768px) {
            .nav-links.mobile-open {
                display: flex !important;
                flex-direction: column;
                position: absolute;
                top: 4rem;
                left: 0;
                right: 0;
                background: var(--card-bg);
                padding: 1rem;
                border-bottom: 1px solid var(--border-color);
                box-shadow: var(--shadow-lg);
                gap: 1rem;
            }
            .nav-links.mobile-open .btn {
                width: 100%;
            }
        }

        /* Waiter Mobile POS */
        @media (max-width: 768px) {
            .pos-layout {
                flex-direction: column !important;
                height: auto !important;
            }
            .order-panel {
                width: 100% !important;
                border-left: none !important;
                border-top: 1px solid var(--border-color);
                position: static !important;
                height: auto !important;
            }
            .tables-section {
                width: 100% !important;
                padding: 1rem !important;
            }
        }
    `;
    document.head.appendChild(style);
});
