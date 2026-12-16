-- Restaurant Management System Database Schema

CREATE DATABASE IF NOT EXISTS restaurant_system;
USE restaurant_system;

CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE waiters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    employee_code VARCHAR(50) UNIQUE NOT NULL,
    pin_hash VARCHAR(255) NOT NULL,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tables (
    id INT AUTO_INCREMENT PRIMARY KEY,
    table_number VARCHAR(10) UNIQUE NOT NULL,
    capacity INT NOT NULL,
    status ENUM('available', 'occupied', 'reserved', 'maintenance') DEFAULT 'available',
    current_waiter_id INT NULL,
    FOREIGN KEY (current_waiter_id) REFERENCES waiters(id) ON DELETE SET NULL
);

CREATE TABLE menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category ENUM('appetizer', 'main', 'dessert', 'beverage', 'special') NOT NULL,
    image_url VARCHAR(255),
    is_available BOOLEAN DEFAULT TRUE,
    is_veg BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pure Veg Menu Items Initial Data
INSERT INTO menu_items (name, description, price, category, image_url) VALUES 
('Paneer Butter Masala', 'Soft paneer cubes in a rich, creamy tomato gravy with butter.', 320.00, 'main', 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500'),
('Dal Makhani', 'Slow-cooked black lentils with cream and butter.', 280.00, 'main', 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500'),
('Mix Veg Kadai', 'Assorted seasonal vegetables cooked in a spicy kadai masala.', 260.00, 'main', 'https://images.unsplash.com/photo-1515516089376-88db1e26e9c0?w=500'),
('Palak Paneer', 'Fresh spinach puree with soft paneer cubes and mild spices.', 300.00, 'main', 'https://images.unsplash.com/photo-1601050690597-df0568b70950?w=500'),
('Malai Kofta', 'Fried potato and paneer balls in a rich, creamy white gravy.', 340.00, 'main', 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500'),
('Hara Bhara Kabab', 'Spinach and green pea patties with aromatic spices.', 220.00, 'appetizer', 'https://images.unsplash.com/photo-1589187151003-0dd3c63af52e?w=500'),
('Crispy Corn', 'Fried corn kernels tossed with onions and green chilies.', 200.00, 'appetizer', 'https://images.unsplash.com/photo-1514516313540-344619fbf676?w=500'),
('Vegetable Manchurian', 'Vegetable balls in a spicy, tangy Indo-Chinese sauce.', 240.00, 'appetizer', 'https://images.unsplash.com/photo-1528751004941-49a1a11ba358?w=500'),
('Garlic Naan', 'Soft Indian bread with fresh garlic and butter.', 60.00, 'special', 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500'),
('Butter Roti', 'Whole wheat flatbread with a dollop of butter.', 30.00, 'special', 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500'),
('Veg Hyderabadi Biryani', 'Fragrant basmati rice cooked with assorted vegetables and spices.', 350.00, 'main', 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?w=500'),
('Jeera Rice', 'Fluffy basmati rice tempered with cumin seeds.', 180.00, 'main', 'https://images.unsplash.com/photo-1596797038583-1d16c56cb741?w=500'),
('Gulab Jamun', 'Deep-fried milk solids balls soaked in sugar syrup.', 120.00, 'dessert', 'https://images.unsplash.com/photo-1589119908995-c6800ffecf3c?w=500'),
('Rasmalai', 'Soft paneer discs in a sweetened, thickened milk.', 150.00, 'dessert', 'https://images.unsplash.com/photo-1616031036658-293673c21ca9?w=500'),
('Masala Lassi', 'Traditional yogurt-based drink with salt and spices.', 80.00, 'beverage', 'https://images.unsplash.com/photo-1563223552-30d01ff34693?w=500'),
('Cold Coffee', 'Creamy blended coffee served chilled.', 140.00, 'beverage', 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=500');

CREATE TABLE reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NULL,
    table_id INT NOT NULL,
    reservation_time DATETIME NOT NULL,
    guest_count INT NOT NULL,
    status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
    special_requests TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL,
    FOREIGN KEY (table_id) REFERENCES tables(id) ON DELETE CASCADE
);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NULL,
    waiter_id INT NULL,
    table_id INT NULL,
    status ENUM('pending', 'preparing', 'ready', 'served', 'completed', 'cancelled') DEFAULT 'pending',
    order_type ENUM('dine_in', 'takeout', 'delivery') NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    tax_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL,
    FOREIGN KEY (waiter_id) REFERENCES waiters(id) ON DELETE SET NULL,
    FOREIGN KEY (table_id) REFERENCES tables(id) ON DELETE SET NULL
);

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    menu_item_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10, 2) NOT NULL,
    special_instructions TEXT,
    status ENUM('pending', 'preparing', 'ready', 'served') DEFAULT 'pending',
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE RESTRICT
);

CREATE TABLE invoices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL UNIQUE,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    tax DECIMAL(10, 2) NOT NULL,
    discount DECIMAL(10, 2) DEFAULT 0.00,
    grand_total DECIMAL(10, 2) NOT NULL,
    issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    invoice_id INT NOT NULL,
    payment_method ENUM('cash', 'card', 'online') NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    transaction_id VARCHAR(100),
    paid_at TIMESTAMP NULL,
    FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE
);

CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    order_id INT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL
);

CREATE TABLE store_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Initial settings for Operating Hours
INSERT INTO store_settings (setting_key, setting_value) VALUES 
('operating_hours', '{"monday":{"open":"09:00","close":"22:00","closed":false},"tuesday":{"open":"09:00","close":"22:00","closed":false},"wednesday":{"open":"09:00","close":"22:00","closed":false},"thursday":{"open":"09:00","close":"22:00","closed":false},"friday":{"open":"09:00","close":"23:00","closed":false},"saturday":{"open":"10:00","close":"23:00","closed":false},"sunday":{"open":"10:00","close":"21:00","closed":true}}');
