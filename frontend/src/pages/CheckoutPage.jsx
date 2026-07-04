import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiMapPin, FiPackage } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { createOrder } from '../api/axios'
import { formatPrice } from '../utils/helpers'
import toast from 'react-hot-toast'

const CheckoutPage = () => {
  const { cart, cartTotal, emptyCart } = useCart()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [address, setAddress] = useState({ street: '', city: '', country: 'Pakistan' })
  const items = cart.items || []

  const handleOrder = async (e) => {
    e.preventDefault()
    if (!address.street || !address.city) { toast.error('Please fill all address fields'); return }
    setLoading(true)
    try {
      const { data } = await createOrder({ shippingAddress: address })
      await emptyCart()
      toast.success('Order placed successfully! 🎉')
      navigate(`/orders/${data._id}`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order')
    } finally { setLoading(false) }
  }

  if (items.length === 0) { navigate('/cart'); return null }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Shipping Form */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
              <FiMapPin className="text-accent" size={20} />
            </div>
            <h2 className="text-xl font-bold text-primary">Shipping Address</h2>
          </div>
          <form onSubmit={handleOrder} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Street Address</label>
              <input type="text" required value={address.street}
                onChange={e => setAddress({ ...address, street: e.target.value })}
                className="input-field" placeholder="House #, Street, Area" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
              <input type="text" required value={address.city}
                onChange={e => setAddress({ ...address, city: e.target.value })}
                className="input-field" placeholder="e.g. Lahore" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
              <input type="text" required value={address.country}
                onChange={e => setAddress({ ...address, country: e.target.value })}
                className="input-field" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-4 flex items-center justify-center gap-2">
              <FiPackage size={18} />
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-primary mb-6">Order Summary</h2>
          <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
            {items.map(({ product, quantity }) => product && (
              <div key={product._id} className="flex items-center gap-3 py-2 border-b last:border-0">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                  {product.image
                    ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-xl">🛍️</div>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 text-sm truncate">{product.name}</p>
                  <p className="text-gray-400 text-xs">Qty: {quantity}</p>
                </div>
                <p className="font-semibold text-gray-800 text-sm">{formatPrice(product.price * quantity)}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2 border-t pt-4">
            <div className="flex justify-between text-gray-600 text-sm">
              <span>Subtotal</span><span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600 text-sm">
              <span>Shipping</span>
              <span className="text-green-600">{cartTotal > 2000 ? 'FREE' : formatPrice(200)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-primary border-t pt-2 mt-2">
              <span>Total</span>
              <span>{formatPrice(cartTotal > 2000 ? cartTotal : cartTotal + 200)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default CheckoutPage
