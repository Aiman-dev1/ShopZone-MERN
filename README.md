# 🛍️ ShopZone — Full Stack MERN Ecommerce

A complete, production-ready Full Stack Ecommerce application built with the MERN stack.

---

## 🚀 Tech Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs (password hashing)
- CORS enabled

### Frontend
- React 18 + Vite
- Tailwind CSS
- React Router DOM v6
- Axios (with interceptors)
- Context API (Auth + Cart)
- React Hot Toast

---

## 📁 Project Structure

```
ShopZone-MERN/
├── backend/               ← Node.js + Express API
│   ├── config/db.js       ← MongoDB connection
│   ├── controllers/       ← Business logic
│   ├── middleware/        ← JWT auth + admin guard
│   ├── models/            ← Mongoose schemas
│   ├── routes/            ← API routes
│   ├── server.js          ← Entry point
│   └── .env               ← Environment variables
│
├── frontend/              ← React + Vite app
│   ├── src/
│   │   ├── api/axios.js   ← Axios instance + all API calls
│   │   ├── context/       ← Auth + Cart state
│   │   ├── pages/         ← All 14 pages
│   │   ├── components/    ← Reusable components
│   │   ├── layouts/       ← Main + Admin layouts
│   │   ├── routes/        ← Protected + Admin guards
│   │   └── utils/         ← Helpers (formatPrice, etc.)
│   └── vite.config.js
│
├── package.json           ← Root scripts (run both servers)
└── README.md
```

---

## ⚙️ Setup & Installation

### Step 1 — Add MongoDB URI

Open `backend/.env` and replace with your MongoDB Atlas connection string:

```
PORT=5000
MONGO_URI=mongodb+srv://youruser:yourpassword@cluster.mongodb.net/shopzone
JWT_SECRET=shopzone_super_secret_jwt_key_2026
```

### Step 2 — Install all dependencies

```bash
npm run install-all
```

This installs root, backend, and frontend dependencies in one command.

### Step 3 — Run both servers simultaneously

```bash
npm run dev
```

- Backend → http://localhost:5000
- Frontend → http://localhost:5173

---

## 🔑 How to Make Yourself Admin

1. Register a new account via the frontend
2. Go to MongoDB Atlas → Collections → users
3. Find your user document
4. Change `"role": "user"` to `"role": "admin"`
5. Log out and log back in
6. You'll now see the Admin Panel option

---

## 📄 API Endpoints

### Auth `/api/auth`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /register | Public | Register |
| POST | /login | Public | Login |
| GET | /profile | Private | Get profile |

### Products `/api/products`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | / | Public | Get all products |
| GET | /:id | Public | Get one product |
| POST | / | Admin | Create product |
| PUT | /:id | Admin | Update product |
| DELETE | /:id | Admin | Delete product |

### Cart `/api/cart`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | / | Private | Get cart |
| POST | / | Private | Add to cart |
| PUT | /:productId | Private | Update qty |
| DELETE | /:productId | Private | Remove item |
| DELETE | /clear | Private | Clear cart |

### Orders `/api/orders`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | / | Private | Place order |
| GET | /my | Private | My orders |
| GET | /:id | Private | Order detail |

### Admin `/api/admin`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /stats | Admin | Dashboard stats |
| GET | /users | Admin | All users |
| DELETE | /users/:id | Admin | Delete user |
| GET | /orders | Admin | All orders |
| PUT | /orders/:id/status | Admin | Update status |

---

## 🎨 Pages

| Page | Route | Access |
|------|-------|--------|
| Home | / | Public |
| Products | /products | Public |
| Product Detail | /products/:id | Public |
| Cart | /cart | Public |
| Login | /login | Public |
| Register | /register | Public |
| Checkout | /checkout | User |
| My Orders | /orders | User |
| Order Detail | /orders/:id | User |
| Profile | /profile | User |
| Admin Dashboard | /admin | Admin |
| Manage Products | /admin/products | Admin |
| Manage Orders | /admin/orders | Admin |
| Manage Users | /admin/users | Admin |

---

## ✨ Features

- ✅ JWT Authentication (login, register, logout, auto-login)
- ✅ Protected routes (user + admin)
- ✅ Full Cart (add, remove, update qty, sync with backend)
- ✅ Order placement with shipping address
- ✅ Order tracking with status progress bar
- ✅ Admin dashboard with live stats
- ✅ Admin CRUD for products (create, edit, delete with confirmation)
- ✅ Admin order status management
- ✅ Admin user management
- ✅ Product search and category filtering
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Toast notifications for all actions
- ✅ Loading spinners and empty states
- ✅ 404 page

---

Built with ❤️ — ShopZone MERN Stack
