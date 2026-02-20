# MERN Ecommerce Website

A complete MERN stack ecommerce starter with:
- **MongoDB + Mongoose** models for users, products, carts, and orders.
- **Express + Node.js** REST APIs for authentication, products, cart, and checkout.
- **React** storefront UI (single-page app) served by the backend.

## Features

- User registration/login with JWT authentication.
- Product catalog with search.
- Cart management (add/update/remove items).
- Order placement and order history.
- Admin-only product creation/update/delete.
- Product seed endpoint for demo data.

## Project Structure

```
.
├── client/
│   └── index.html
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── index.js
├── .env.example
└── package.json
```

## Run Locally

1. Copy environment file:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure MongoDB is running and `MONGO_URI` is valid in `.env`.
4. Start the app:
   ```bash
   npm start
   ```
5. Open `http://localhost:5000`.

## Demo Flow

1. Click **Seed** to load sample products.
2. Register a user and login.
3. Add products to cart.
4. Place order and view order history.
5. (Optional) Set `isAdmin: true` for a user in MongoDB and use admin product form.

## Main API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `POST /api/cart`
- `POST /api/orders`
- `POST /api/seed/products`
