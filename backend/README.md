# Ecommerce Backend API

Built with Node.js, Express.js, MongoDB, JWT Auth

---

## Setup

1. Install dependencies:
```
npm install
```

2. Create `.env` file and add:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

3. Run the server:
```
npm run dev
```

---

## API Endpoints

### Auth Routes `/api/auth`
| Method | Endpoint       | Access  | Description        |
|--------|----------------|---------|--------------------|
| POST   | /register      | Public  | Register new user  |
| POST   | /login         | Public  | Login user         |
| GET    | /profile       | Private | Get user profile   |

### Product Routes `/api/products`
| Method | Endpoint  | Access  | Description         |
|--------|-----------|---------|---------------------|
| GET    | /         | Public  | Get all products    |
| GET    | /:id      | Public  | Get single product  |
| POST   | /         | Admin   | Create product      |
| PUT    | /:id      | Admin   | Update product      |
| DELETE | /:id      | Admin   | Delete product      |

### Cart Routes `/api/cart`
| Method | Endpoint        | Access  | Description         |
|--------|-----------------|---------|---------------------|
| GET    | /               | Private | Get my cart         |
| POST   | /               | Private | Add item to cart    |
| PUT    | /:productId     | Private | Update item qty     |
| DELETE | /:productId     | Private | Remove item         |
| DELETE | /clear          | Private | Clear entire cart   |

### Order Routes `/api/orders`
| Method | Endpoint  | Access  | Description         |
|--------|-----------|---------|---------------------|
| POST   | /         | Private | Place order         |
| GET    | /my       | Private | Get my orders       |
| GET    | /:id      | Private | Get order by ID     |

### Admin Routes `/api/admin`
| Method | Endpoint              | Access | Description           |
|--------|-----------------------|--------|-----------------------|
| GET    | /stats                | Admin  | Dashboard stats       |
| GET    | /users                | Admin  | Get all users         |
| DELETE | /users/:id            | Admin  | Delete a user         |
| GET    | /orders               | Admin  | Get all orders        |
| PUT    | /orders/:id/status    | Admin  | Update order status   |

---

## How to Test with Fetch API (Frontend)

### Register
```js
fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Aiman', email: 'aiman@gmail.com', password: '123456' })
})
```

### Login
```js
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'aiman@gmail.com', password: '123456' })
})
```

### Get Products (Public)
```js
fetch('http://localhost:5000/api/products')
```

### Add to Cart (with token)
```js
fetch('http://localhost:5000/api/cart', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN_HERE'
  },
  body: JSON.stringify({ productId: 'PRODUCT_ID_HERE', quantity: 2 })
})
```

### Place Order (with token)
```js
fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN_HERE'
  },
  body: JSON.stringify({
    shippingAddress: { street: '123 Main St', city: 'Lahore', country: 'Pakistan' }
  })
})
```
