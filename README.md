# Aura | Modern Restaurant Management System

A minimalistic, premium-looking web application for restaurant management. Designed with inspiration from modern SaaS dashboards (Stripe, Linear, Notion), focusing on clean typography, soft neutral colors, and subtle interactions.

## Features

- **Customer Journey**: Clean landing page, digital menu browsing, and cart logic simulation.
- **Admin Dashboard**: Comprehensive overview of revenue, orders, active tables, alerts, and recent transactions.
- **Waiter POS Desktop**: Tablet-optimized POS for waiters to manage tables, active orders, and billing.
- **Authentication**: Minimalistic Stripe-style login page.
- **Backend Schema**: Complete MySQL schema covering everything from reservations and orders to invoices and reviews.

## Structure

- `/database/schema.sql` - Complete MySQL schema mapping all tables, relationships, and ENUMs.
- `/frontend/` - Contains all HTML, CSS, and Vanilla JS UI logic.
  - `/css/style.css` - Custom minimal design system using CSS variables.
  - `/js/app.js` - Global interactivity and logic simulation.

## How to Run the Prototype

To view the frontend prototype, simply launch a local HTTP server in the `frontend` directory:

If you have Python installed, run:
```bash
cd frontend
python -m http.server 8000
```
Then open `http://localhost:8000` in your web browser.

Alternatively, if you have Node.js installed, you can use `npx serve`:
```bash
npx serve frontend
```

## Integrating the Backend

When connecting this to your preferred backend framework (e.g., Node.js/Express, Laravel, Django):
1. **Database:** Execute `database/schema.sql` in your MySQL database to structure your data.
2. **API Logic:** Create RESTful APIs or GraphQL endpoints corresponding to the models (e.g. `GET /api/menu`, `POST /api/orders`).
3. **Frontend Connectivity:** Update `frontend/js/app.js` to replace the sessionStorage and mock HTML elements with standard `fetch()` or `axios` requests directed at your backend API routes.
