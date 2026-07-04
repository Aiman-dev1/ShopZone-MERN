import { createContext, useContext, useState, useEffect } from 'react'
import { getCart, addToCart, removeFromCart, updateCartItem, clearCart } from '../api/axios'
import { useAuth } from './AuthContext'
import toast from 'react-hot-toast'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const { user } = useAuth()
  const [cart, setCart] = useState({ items: [] })
  const [cartLoading, setCartLoading] = useState(false)

  const fetchCart = async () => {
    if (!user) { setCart({ items: [] }); return }
    try {
      const { data } = await getCart()
      setCart(data || { items: [] })
    } catch { setCart({ items: [] }) }
  }

  useEffect(() => { fetchCart() }, [user])

  const addItem = async (productId, quantity = 1) => {
    if (!user) { toast.error('Please login to add items to cart'); return }
    setCartLoading(true)
    try {
      await addToCart({ productId, quantity })
      await fetchCart()
      toast.success('Added to cart!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add item')
    } finally { setCartLoading(false) }
  }

  const removeItem = async (productId) => {
    setCartLoading(true)
    try {
      await removeFromCart(productId)
      await fetchCart()
      toast.success('Item removed')
    } catch { toast.error('Failed to remove item') }
    finally { setCartLoading(false) }
  }

  const updateQty = async (productId, quantity) => {
    if (quantity < 1) return removeItem(productId)
    setCartLoading(true)
    try {
      await updateCartItem(productId, { quantity })
      await fetchCart()
    } catch { toast.error('Failed to update quantity') }
    finally { setCartLoading(false) }
  }

  const emptyCart = async () => {
    try { await clearCart(); setCart({ items: [] }) } catch {}
  }

  const cartCount = cart.items?.reduce((acc, i) => acc + i.quantity, 0) || 0
  const cartTotal = cart.items?.reduce((acc, i) => acc + (i.product?.price || 0) * i.quantity, 0) || 0

  return (
    <CartContext.Provider value={{ cart, cartCount, cartTotal, cartLoading, addItem, removeItem, updateQty, emptyCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
