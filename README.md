# 🛒 Mini Amazon — MERN Stack E-Commerce

A full-stack e-commerce application built with **MongoDB, Express, React, Node.js** for a college web engineering lab project.

---

## 📁 Project Structure

```
we/
├── client/          # React + Vite frontend
│   └── src/
│       ├── components/    # Navbar, ProductCard
│       ├── context/       # AuthContext, CartContext
│       ├── pages/         # All page components
│       └── services/      # api.js (axios)
└── server/          # Express backend
    ├── controllers/ # Business logic
    ├── middleware/  # JWT auth
    ├── models/      # Mongoose schemas
    └── routes/      # API route definitions
```

---

## ⚙️ Prerequisites

Install these before running:
- **Node.js** v18+ → https://nodejs.org/
- **MongoDB** (local) → https://www.mongodb.com/try/download/community  
  OR use **MongoDB Atlas** (free cloud) → https://www.mongodb.com/atlas

---

## 🚀 Setup & Run

### Step 1 — Install Node.js
Download and install Node.js from https://nodejs.org (LTS version recommended).
After install, restart your terminal and verify: `node -v` and `npm -v`

### Step 2 — Setup Backend

```bash
cd server
npm install
```

Edit `server/.env` with your MongoDB URI:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mini-amazon
JWT_SECRET=mini_amazon_super_secret_key_2024
```

Seed the database with sample products and users:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```
> Server runs at http://localhost:5000

### Step 3 — Setup Frontend

```bash
cd client
npm install
npm run dev
```
> App runs at http://localhost:5173

---

## 🔑 Demo Credentials

| Role  | Email                    | Password  |
|-------|--------------------------|-----------|
| Admin | admin@miniamazon.com     | admin123  |
| User  | user@miniamazon.com      | user123   |

---

## 🔌 API Endpoints

| Method | Route                        | Access | Description            |
|--------|------------------------------|--------|------------------------|
| POST   | `/api/auth/register`         | Public | Register user          |
| POST   | `/api/auth/login`            | Public | Login, get JWT         |
| GET    | `/api/products`              | Public | List products (w/ filter) |
| GET    | `/api/products/:id`          | Public | Single product         |
| POST   | `/api/products`              | Admin  | Add product            |
| PUT    | `/api/products/:id`          | Admin  | Update product         |
| DELETE | `/api/products/:id`          | Admin  | Delete product         |
| GET    | `/api/cart`                  | Auth   | Get user cart          |
| POST   | `/api/cart/add`              | Auth   | Add to cart            |
| PUT    | `/api/cart/:itemId`          | Auth   | Update quantity        |
| DELETE | `/api/cart/:itemId`          | Auth   | Remove item            |
| POST   | `/api/orders`                | Auth   | Place order            |
| GET    | `/api/orders`                | Auth   | Get orders             |
| PUT    | `/api/orders/:id/status`     | Admin  | Update order status    |

---

## ✨ Features

- ✅ User Registration & Login (JWT + bcrypt)
- ✅ Product catalog with search, category filter, price filter, sort
- ✅ Product detail page with quantity selector
- ✅ Shopping cart (add, update, remove)
- ✅ Order placement (clears cart automatically)
- ✅ Order history page
- ✅ Admin panel — product CRUD + order management
- ✅ Responsive design (mobile-friendly)
- ✅ Amazon-inspired UI with orange (#FF9900) accent

---

## 🧑‍💻 Tech Stack

- **Frontend**: React 18, React Router v6, Axios, React Hot Toast
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Auth**: JWT + bcryptjs
- **Build Tool**: Vite
