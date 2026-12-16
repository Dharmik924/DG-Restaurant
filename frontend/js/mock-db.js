// Core Mock Database for Aura System
(function () {
    window.db = {
        init: function () {
            // Check if we need to force an update (if the old DB version is present)
            const currentDb = JSON.parse(localStorage.getItem('aura_db') || '{}');
            if (currentDb.menu && currentDb.menu.length < 60) {
                localStorage.removeItem('aura_db'); // Force refresh to new 60 item DB
            }

            if (!localStorage.getItem('aura_db')) {
                const initialData = {
                    menu: [
                        // North Indian
                        { id: 1, name: 'Paneer Butter Masala', price: 320, category: 'north-indian', desc: 'Rich and creamy tomato curry.', stock: 45, available: true, img: 'images/menu/norath indian/Paneer Butter Masala.jpeg' },
                        { id: 2, name: 'Dal Makhani', price: 280, category: 'north-indian', desc: 'Slow-cooked black lentils with cream.', stock: 35, available: true, img: 'images/menu/norath indian/Dal Makhani.jpeg' },
                        { id: 3, name: 'Chana Masala', price: 240, category: 'north-indian', desc: 'Spicy and tangy chickpea curry.', stock: 50, available: true, img: 'images/menu/norath indian/Chana Masala.jpeg' },
                        { id: 4, name: 'Malai Kofta', price: 340, category: 'north-indian', desc: 'Fried potato and paneer balls.', stock: 20, available: true, img: 'images/menu/norath indian/Malai Kofta.jpeg' },
                        { id: 5, name: 'Palak Paneer', price: 300, category: 'north-indian', desc: 'Spinach and cottage cheese.', stock: 30, available: true, img: 'images/menu/norath indian/Palak Paneer.jpeg' },
                        { id: 6, name: 'Kadai Paneer', price: 310, category: 'north-indian', desc: 'Spicy tomato and bell pepper paneer.', stock: 25, available: true, img: 'images/menu/norath indian/Kadai Paneer.jpeg' },
                        { id: 7, name: 'Aloo Gobi', price: 220, category: 'north-indian', desc: 'Classic potato and cauliflower.', stock: 40, available: true, img: 'images/menu/norath indian/Aloo Gobi.jpeg' },
                        { id: 8, name: 'Mix Veg Curry', price: 260, category: 'north-indian', desc: 'Mixed vegetables in thick gravy.', stock: 35, available: true, img: 'images/menu/norath indian/Mix Veg Curry.jpeg' },
                        { id: 9, name: 'Bhindi Masala', price: 230, category: 'north-indian', desc: 'Spicy okra with onions.', stock: 30, available: true, img: 'images/menu/norath indian/Bhindi Masala.jpeg' },
                        { id: 10, name: 'Rajma Masala', price: 250, category: 'north-indian', desc: 'Red kidney beans in tomato gravy.', stock: 45, available: true, img: 'images/menu/norath indian/Rajma Masala.jpeg' },
                        // South Indian
                        { id: 11, name: 'Masala Dosa', price: 180, category: 'south-indian', desc: 'Crispy crepe with potato filling.', stock: 60, available: true, img: 'images/menu/south indian/Masala Dosa.jpeg' },
                        { id: 12, name: 'Idli Sambar', price: 120, category: 'south-indian', desc: 'Steamed soft rice cakes.', stock: 80, available: true, img: 'images/menu/south indian/Idli Sambar.jpeg' },
                        { id: 13, name: 'Vada Sambar', price: 140, category: 'south-indian', desc: 'Fried lentil savory donuts.', stock: 70, available: true, img: 'images/menu/south indian/Vada Sambar.jpeg' },
                        { id: 14, name: 'Rava Dosa', price: 190, category: 'south-indian', desc: 'Semolina crispy crepe.', stock: 50, available: true, img: 'images/menu/south indian/Rava Dosa (2).jpeg' },
                        { id: 15, name: 'Onion Uttapam', price: 160, category: 'south-indian', desc: 'Thick savory pancake.', stock: 45, available: true, img: 'images/menu/south indian/Onion Uttapam.jpeg' },
                        { id: 16, name: 'Mysore Dosa', price: 210, category: 'south-indian', desc: 'Spicy red chutney dosa.', stock: 40, available: true, img: 'images/menu/south indian/Mysore Dosa.jpeg' },
                        { id: 17, name: 'Paper Dosa', price: 150, category: 'south-indian', desc: 'Paper-thin crispy crepe.', stock: 55, available: true, img: 'images/menu/south indian/Paper Dosa.jpeg' },
                        { id: 18, name: 'Ven Pongal', price: 130, category: 'south-indian', desc: 'Rice and lentil comfort food.', stock: 30, available: true, img: 'images/menu/south indian/Ven Pongal.jpeg' },
                        { id: 19, name: 'Lemon Rice', price: 140, category: 'south-indian', desc: 'Tangy rice with peanuts.', stock: 40, available: true, img: 'images/menu/south indian/Lemon Rice.jpeg' },
                        { id: 20, name: 'Curd Rice', price: 150, category: 'south-indian', desc: 'Yogurt rice with tadka.', stock: 35, available: true, img: 'images/menu/south indian/Curd Rice.jpeg' },
                        // Breads
                        { id: 21, name: 'Plain Naan', price: 40, category: 'breads', desc: 'Soft leavened tandoor bread.', stock: 100, available: true, img: 'images/menu/breads/Plain Naan.jpeg' },
                        { id: 22, name: 'Butter Naan', price: 50, category: 'breads', desc: 'Buttered soft bread.', stock: 120, available: true, img: 'images/menu/breads/Butter Naan.jpeg' },
                        { id: 23, name: 'Garlic Naan', price: 60, category: 'breads', desc: 'Garlic topped soft bread.', stock: 90, available: true, img: 'images/menu/breads/Garlic Naan.jpeg' },
                        { id: 24, name: 'Tandoori Roti', price: 30, category: 'breads', desc: 'Whole wheat flatbread.', stock: 150, available: true, img: 'images/menu/breads/Tandoori Roti.jpeg' },
                        { id: 25, name: 'Butter Roti', price: 35, category: 'breads', desc: 'Buttered whole wheat flatbread.', stock: 140, available: true, img: 'images/menu/breads/Butter Roti.jpeg' },
                        { id: 26, name: 'Missi Roti', price: 45, category: 'breads', desc: 'Chickpea flour savory bread.', stock: 60, available: true, img: 'images/menu/breads/Missi Roti.jpeg' },
                        { id: 27, name: 'Lachha Paratha', price: 55, category: 'breads', desc: 'Flaky layered whole wheat bread.', stock: 80, available: true, img: 'images/menu/breads/Lachha Paratha.jpeg' },
                        { id: 28, name: 'Aloo Paratha', price: 70, category: 'breads', desc: 'Potato stuffed cooked bread.', stock: 70, available: true, img: 'images/menu/breads/Aloo Paratha.jpeg' },
                        { id: 29, name: 'Paneer Paratha', price: 90, category: 'breads', desc: 'Cottage cheese stuffed bread.', stock: 50, available: true, img: 'images/menu/breads/Paneer Paratha.jpeg' },
                        { id: 30, name: 'Roomali Roti', price: 45, category: 'breads', desc: 'Handkerchief thin soft bread.', stock: 90, available: true, img: 'images/menu/breads/Roomali Roti.jpeg' },
                        // Desserts
                        { id: 31, name: 'Gulab Jamun', price: 120, category: 'desserts', desc: 'Deep-fried sweet milk solids.', stock: 60, available: true, img: 'images/menu/desert/gulab jamun.jpeg' },
                        { id: 32, name: 'Rasgulla', price: 100, category: 'desserts', desc: 'Spongy syrupy cheese balls.', stock: 55, available: true, img: 'images/menu/desert/rusgula.jpeg' },
                        { id: 33, name: 'Rasmalai', price: 140, category: 'desserts', desc: 'Cheese discs in sweetened milk.', stock: 45, available: true, img: 'images/menu/desert/rasmali.jpeg' },
                        { id: 34, name: 'Gajar Ka Halwa', price: 150, category: 'desserts', desc: 'Sweet carrot and ghee pudding.', stock: 35, available: true, img: 'images/menu/desert/gajar halwa.jpeg' },
                        { id: 35, name: 'Moong Dal Halwa', price: 160, category: 'desserts', desc: 'Rich lentil sweet pudding.', stock: 30, available: true, img: 'images/menu/desert/moong dal halwa.jpeg' },
                        { id: 36, name: 'Kheer', price: 110, category: 'desserts', desc: 'Traditional Indian rice pudding.', stock: 40, available: true, img: 'images/menu/desert/khher.jpeg' },
                        { id: 37, name: 'Vanilla Ice Cream', price: 90, category: 'desserts', desc: 'Rich and smooth vanilla scoop.', stock: 80, available: true, img: 'images/menu/desert/venila ice cream.jpeg' },
                        { id: 38, name: 'Chocolate Brownie', price: 180, category: 'desserts', desc: 'Warm chocolate fudgy brownie.', stock: 45, available: true, img: 'images/menu/desert/choclate broweni.jpeg' },
                        { id: 39, name: 'Kulfi Falooda', price: 130, category: 'desserts', desc: 'Traditional Indian dense ice cream.', stock: 50, available: true, img: 'images/menu/desert/kulfi faluda.jpeg' },
                        { id: 40, name: 'Jalebi', price: 140, category: 'desserts', desc: 'Crispy fried sweet spirals.', stock: 60, available: true, img: 'images/menu/desert/jalbi.jpeg' },
                        // Beverages
                        { id: 41, name: 'Sweet Lassi', price: 80, category: 'beverages', desc: 'Sweetened thick blended yogurt.', stock: 70, available: true, img: 'images/menu/beverages/Sweet-Lassy.jpeg' },
                        { id: 42, name: 'Salted Lassi', price: 80, category: 'beverages', desc: 'Savory yogurt roasted cumin drink.', stock: 65, available: true, img: 'images/menu/beverages/salted lassy.jpeg' },
                        { id: 43, name: 'Mango Lassi', price: 110, category: 'beverages', desc: 'Mango flavored blended yogurt.', stock: 50, available: true, img: 'images/menu/beverages/mango lassy.jpeg' },
                        { id: 44, name: 'Fresh Lime Soda', price: 70, category: 'beverages', desc: 'Refreshing lime sweet/salt soda.', stock: 80, available: true, img: 'images/menu/beverages/fresh lime soda.jpeg' },
                        { id: 45, name: 'Masala Chai', price: 40, category: 'beverages', desc: 'Spiced piping hot Indian tea.', stock: 120, available: true, img: 'images/menu/beverages/masala chai.jpeg' },
                        { id: 46, name: 'Filter Coffee', price: 60, category: 'beverages', desc: 'South Indian style frothy coffee.', stock: 90, available: true, img: 'images/menu/beverages/filter coffe.jpeg' },
                        { id: 47, name: 'Cold Coffee', price: 120, category: 'beverages', desc: 'Blended chilled creamy coffee.', stock: 60, available: true, img: 'images/menu/beverages/cold coffe.jpeg' },
                        { id: 48, name: 'Virgin Mojito', price: 140, category: 'beverages', desc: 'Mint and lime mocktail.', stock: 55, available: true, img: 'images/menu/beverages/virgin mojito.jpeg' },
                        { id: 49, name: 'Jaljeera', price: 60, category: 'beverages', desc: 'Tangy cumin cooling summer drink.', stock: 75, available: true, img: 'images/menu/beverages/jaljeera.jpeg' },
                        { id: 50, name: 'Buttermilk (Chaas)', price: 50, category: 'beverages', desc: 'Light and spiced savory buttermilk.', stock: 85, available: true, img: 'images/menu/beverages/butter milk.jpeg' },
                        // Veg Chinese
                        { id: 51, name: 'Veg Manchurian', price: 240, category: 'chinese', desc: 'Vegetarian balls in soy sauce.', stock: 45, available: true, img: 'images/menu/veg chinese/Veg Manchurian.jpeg' },
                        { id: 52, name: 'Chilli Paneer', price: 280, category: 'chinese', desc: 'Spicy tossed paneer cubes.', stock: 40, available: true, img: 'images/menu/veg chinese/Chilli Paneer.jpeg' },
                        { id: 53, name: 'Hakka Noodles', price: 220, category: 'chinese', desc: 'Stir-fried thin savory noodles.', stock: 55, available: true, img: 'images/menu/veg chinese/Hakka Noodles.jpeg' },
                        { id: 54, name: 'Veg Fried Rice', price: 210, category: 'chinese', desc: 'Wok-tossed vegetable fried rice.', stock: 60, available: true, img: 'images/menu/veg chinese/Veg Fried Rice.jpeg' },
                        { id: 55, name: 'Schezwan Noodles', price: 230, category: 'chinese', desc: 'Spicy fiery schezwan noodles.', stock: 50, available: true, img: 'images/menu/veg chinese/Schezwan Noodles.jpeg' },
                        { id: 56, name: 'Gobi Manchurian', price: 200, category: 'chinese', desc: 'Crispy cauliflower bites in sauce.', stock: 45, available: true, img: 'images/menu/veg chinese/Gobi Manchurian.jpeg' },
                        { id: 57, name: 'Spring Rolls', price: 180, category: 'chinese', desc: 'Crunchy vegetable filled rolls.', stock: 65, available: true, img: 'images/menu/veg chinese/Spring Rolls.jpeg' },
                        { id: 58, name: 'Chili Mushroom', price: 260, category: 'chinese', desc: 'Spicy and dark saucy mushrooms.', stock: 35, available: true, img: 'images/menu/veg chinese/Chili Mushroom.jpeg' },
                        { id: 59, name: 'Sweet Corn Soup', price: 140, category: 'chinese', desc: 'Thick and creamy corn kernel soup.', stock: 50, available: true, img: 'images/menu/veg chinese/Sweet Corn Soup.jpeg' },
                        { id: 60, name: 'Hot and Sour Soup', price: 150, category: 'chinese', desc: 'Spicy, tangy and oriental soup.', stock: 45, available: true, img: 'images/menu/veg chinese/Hot and Sour Soup.jpeg' }
                    ],
                    orders: [
                        { id: 'ORD-1024', table: 4, customer: 'Guest User', type: 'Dine-in', status: 'Preparing', total: 640, items_count: 4, items: [{name: 'Paneer Butter Masala', price: 320, quantity: 1}, {name: 'Garlic Naan', price: 60, quantity: 2}], time: new Date().getTime() - 300000 },
                        { id: 'ORD-1025', customer: 'Guest User', type: 'Takeaway', status: 'Pending', total: 430, items_count: 2, items: [{name: 'Bhindi Masala', price: 230, quantity: 1}, {name: 'Masala Dosa', price: 180, quantity: 1}], time: new Date().getTime() - 60000 }
                    ],
                    reservations: [
                        { id: 'RES-1001', customer: 'Sarah Jenkins', phone: '+91 9876543210', date: '2026-03-15', time: '18:30', guests: 4, table: 'Table 3', status: 'Confirmed', notes: 'Window seat preferred' },
                        { id: 'RES-1002', customer: 'Michael Chen', phone: '+91 9988776655', date: '2026-03-15', time: '19:00', guests: 2, table: 'Table 7', status: 'Pending', notes: '' },
                        { id: 'RES-1003', customer: 'Emily Davis', phone: '+91 9123456789', date: '2026-03-15', time: '19:30', guests: 6, table: 'Table 12', status: 'Confirmed', notes: 'Anniversary' }
                    ],
                    users: []
                };
                localStorage.setItem('aura_db', JSON.stringify(initialData));
            }
        },
        get: function (collection) {
            const data = JSON.parse(localStorage.getItem('aura_db'));
            return data[collection] || [];
        },
        save: function (collection, items) {
            const data = JSON.parse(localStorage.getItem('aura_db'));
            data[collection] = items;
            localStorage.setItem('aura_db', JSON.stringify(data));
            // Trigger local update
            window.dispatchEvent(new CustomEvent('aura_db_update', { detail: { collection } }));
        },
        addMenu: function (item) {
            const menus = this.get('menu');
            item.id = menus.length ? menus[menus.length - 1].id + 1 : 1;
            menus.push(item);
            this.save('menu', menus);
            return item;
        },
        deleteMenu: function (id) {
            const menus = this.get('menu');
            this.save('menu', menus.filter(m => m.id !== id));
        },
        addOrder: function (order) {
            const orders = this.get('orders');
            orders.unshift(order);
            this.save('orders', orders);
            return order;
        },
        addReservation: function (reservation) {
            const reservations = this.get('reservations') || [];
            reservation.id = 'RES-' + (1000 + reservations.length + 1);
            reservations.unshift(reservation);
            this.save('reservations', reservations);
            return reservation;
        },
        updateOrderStatus: function (id, status) {
            const orders = this.get('orders');
            const o = orders.find(x => x.id === id);
            if (o) { o.status = status; this.save('orders', orders); }
        },
        deleteReservation: function (id) {
            const res = this.get('reservations');
            this.save('reservations', res.filter(r => r.id !== id));
        },
        updateReservationStatus: function (id, status) {
            const res = this.get('reservations');
            const r = res.find(x => x.id === id);
            if (r) { r.status = status; this.save('reservations', res); }
        }
    };
    
    // Listen for changes from other tabs
    window.addEventListener('storage', (e) => {
        if (e.key === 'aura_db') {
            window.dispatchEvent(new CustomEvent('aura_db_update', { detail: { source: 'external' } }));
        }
    });

    window.db.init();
})();

// Global Action Hook to override "Coming Soon" for standard actions
document.addEventListener('DOMContentLoaded', () => {
    // Intercept clicks on links and buttons to give them fake but satisfying behaviour
    document.body.addEventListener('click', (e) => {
        const target = e.target.closest('a, button');
        if (!target) return;

        const text = target.innerText.trim();
        const href = target.getAttribute('href');

        // Waiter/Admin: Mark Ready / Update Status / Collect Payment
        if (text === 'Mark Ready' || text === 'Collect Payment' || text === 'Serve Order' || text === 'Accept' || text === 'Decline') {
            e.preventDefault();
            alert(`Action '${text}' processed successfully!`);
            e.stopPropagation();
        }

        // Auth
        else if (text === 'Logout') {
            e.preventDefault();
            const path = window.location.pathname;
            if (path.includes('admin') || document.title.includes('Admin')) {
                window.location.href = 'admin-login/';
            } else if (path.includes('waiter') || document.title.includes('Waiter')) {
                window.location.href = 'waiter-login/';
            } else {
                window.location.href = 'login.html';
            }
            e.stopPropagation();
        }

        // Refresh Data
        else if (text.includes('Refresh Data')) {
            e.preventDefault();
            window.location.reload();
            e.stopPropagation();
        }

        // Print
        else if (target.closest('button') && target.closest('button').innerHTML.includes('printer')) {
            e.preventDefault();
            window.print();
            e.stopPropagation();
        }
    }, true); // Use capture phase to intercept before app.js
});
