const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// --- API Endpoints ---

// 1. Menu Items
app.get('/api/menu', (req, res) => {
    db.query('SELECT * FROM menu_items', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

app.post('/api/menu', (req, res) => {
    const { name, description, price, category, image_url } = req.body;
    db.query('INSERT INTO menu_items (name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?)', 
    [name, description, price, category, image_url], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ id: result.insertId, ...req.body });
    });
});

// 2. Orders & Invoices
app.post('/api/orders', (req, res) => {
    const { customer_id, waiter_id, table_id, items, total_amount, tax_amount } = req.body;
    
    db.beginTransaction(err => {
        if (err) return res.status(500).json(err);

        db.query('INSERT INTO orders (customer_id, waiter_id, table_id, order_type, total_amount, tax_amount) VALUES (?, ?, ?, "dine_in", ?, ?)',
        [customer_id, waiter_id, table_id, total_amount, tax_amount], (err, orderResult) => {
            if (err) {
                return db.rollback(() => res.status(500).json(err));
            }

            const orderId = orderResult.insertId;
            const itemValues = items.map(item => [orderId, item.menu_item_id, item.quantity, item.unit_price]);

            db.query('INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price) VALUES ?',
            [itemValues], (err) => {
                if (err) {
                    return db.rollback(() => res.status(500).json(err));
                }

                // Create Invoice automatically
                const invoiceNumber = 'INV-' + Date.now();
                db.query('INSERT INTO invoices (order_id, invoice_number, subtotal, tax, grand_total) VALUES (?, ?, ?, ?, ?)',
                [orderId, invoiceNumber, total_amount, tax_amount, total_amount + tax_amount], (err, invoiceResult) => {
                    if (err) {
                        return db.rollback(() => res.status(500).json(err));
                    }

                    db.commit(err => {
                        if (err) {
                            return db.rollback(() => res.status(500).json(err));
                        }
                        res.status(201).json({ orderId, invoiceId: invoiceResult.insertId, invoiceNumber });
                    });
                });
            });
        });
    });
});

// 3. Payments
app.post('/api/payments', (req, res) => {
    const { invoice_id, payment_method, amount } = req.body;
    db.query('INSERT INTO payments (invoice_id, payment_method, amount, status, paid_at) VALUES (?, ?, ?, "completed", CURRENT_TIMESTAMP)',
    [invoice_id, payment_method, amount], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ id: result.insertId, ...req.body });
    });
});

// 4. Reviews
app.post('/api/reviews', (req, res) => {
    const { customer_id, rating, comment } = req.body;
    db.query('INSERT INTO reviews (customer_id, rating, comment) VALUES (?, ?, ?)',
    [customer_id, rating, comment], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ id: result.insertId, ...req.body });
    });
});

// 5. Reservations
app.post('/api/reservations', (req, res) => {
    const { customer_id, table_id, reservation_time, guest_count, special_requests } = req.body;
    db.query('INSERT INTO reservations (customer_id, table_id, reservation_time, guest_count, special_requests) VALUES (?, ?, ?, ?, ?)',
    [customer_id, table_id, reservation_time, guest_count, special_requests], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ id: result.insertId, ...req.body });
    });
});

// 6. Settings (Operating Hours)
app.get('/api/settings/hours', (req, res) => {
    db.query('SELECT setting_value FROM store_settings WHERE setting_key = "operating_hours"', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(JSON.parse(results[0].setting_value));
    });
});

app.put('/api/settings/hours', (req, res) => {
    const hours = JSON.stringify(req.body);
    db.query('UPDATE store_settings SET setting_value = ? WHERE setting_key = "operating_hours"',
    [hours], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Operating hours updated' });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
