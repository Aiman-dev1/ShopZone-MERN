import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
}, (error) => Promise.reject(error))

// Handle 401 globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ─── Auth ───────────────────────────────────────────────
export const registerUser = (data) => API.post('/auth/register', data)
export const loginUser = (data) => API.post('/auth/login', data)
export const getProfile = () => API.get('/auth/profile')

// ─── Products ────────────────────────────────────────────
export const getProducts = (params) => API.get('/products', { params })
export const getProductById = (id) => API.get(`/products/${id}`)
export const createProduct = (data) => API.post('/products', data)
export const updateProduct = (id, data) => API.put(`/products/${id}`, data)
export const deleteProduct = (id) => API.delete(`/products/${id}`)

// ─── Cart ─────────────────────────────────────────────────
export const getCart = () => API.get('/cart')
export const addToCart = (data) => API.post('/cart', data)
export const updateCartItem = (productId, data) => API.put(`/cart/${productId}`, data)
export const removeFromCart = (productId) => API.delete(`/cart/${productId}`)
export const clearCart = () => API.delete('/cart/clear')

// ─── Orders ──────────────────────────────────────────────
export const createOrder = (data) => API.post('/orders', data)
export const getMyOrders = () => API.get('/orders/my')
export const getOrderById = (id) => API.get(`/orders/${id}`)

// ─── Admin ───────────────────────────────────────────────
export const getAdminStats = () => API.get('/admin/stats')
export const getAllUsers = () => API.get('/admin/users')
export const deleteUser = (id) => API.delete(`/admin/users/${id}`)
export const getAllOrders = () => API.get('/admin/orders')
export const updateOrderStatus = (id, data) => API.put(`/admin/orders/${id}/status`, data)

export default API
