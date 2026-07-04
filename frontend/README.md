# ShopZone — Ecommerce Frontend

A complete, production-ready React frontend for the Ecommerce Backend API.

## Stack
- React 18 + Vite
- Tailwind CSS
- React Router DOM v6
- Axios (with interceptors + auth headers)
- Context API (Auth + Cart)
- React Hot Toast

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure backend URL
Open `src/api/axios.js` and update the baseURL if your backend runs on a different port:
```js
const API = axios.create({
  baseURL: 'http://localhost:5000/api', // ← change if needed
})
```

### 3. Allow CORS in your backend
Add this to your backend `server.js`:
```js
const cors = require('cors')
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
```

### 4. Run the frontend
```bash
npm run dev
```
Opens at: http://localhost:5173

---

## Pages

| Route | Page | Access |
|-------|------|--------|
| / | Home | Public |
| /products | All Products | Public |
| /products/:id | Product Detail | Public |
| /cart | Shopping Cart | Public |
| /login | Login | Public |
| /register | Register | Public |
| /checkout | Checkout | User |
| /orders | My Orders | User |
| /orders/:id | Order Detail | User |
| /profile | Profile | User |
| /admin | Admin Dashboard | Admin |
| /admin/products | Manage Products | Admin |
| /admin/orders | Manage Orders | Admin |
| /admin/users | Manage Users | Admin |

## How to become Admin
After registering, go to MongoDB Atlas → find your user → change `role` from `"user"` to `"admin"` → log in again.

## Features
- JWT auth stored in localStorage, auto-attached to all API requests
- Auto logout on 401
- Cart synced with backend
- Admin dashboard with stats, CRUD products, update order status, delete users
- Responsive on mobile, tablet, desktop
- Toast notifications for all actions
- Loading spinners and empty states
- Protected routes for users and admins
