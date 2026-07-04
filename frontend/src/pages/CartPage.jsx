import { Link, useNavigate } from 'react-router-dom'
import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../utils/helpers'
import Spinner from '../components/ui/Spinner'

const CartPage = () => {
  const { cart, cartTotal, cartLoading, removeItem, updateQty } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const items = cart.items || []

  if (cartLoading && items.length === 0) return <Spinner center />

  if (items.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="text-8xl mb-6">🛒</div>
      <h2 className="text-2xl font-bold text-primary mb-3">Your cart is empty</h2>
      <p className="text-gray-500 mb-8">Looks like you haven't added anything yet!</p>
      <Link to="/products" className="btn-primary inline-flex items-center gap-2">
        <FiShoppingBag /> Start Shopping
      </Link>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8">Shopping Cart ({items.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => product && (
            <div key={product._id} className="card p-4 flex gap-4 items-center">
              <Link to={`/products/${product._id}`} className="flex-shrink-0">
                {product.image ? (
                  <img src={product.image} alt={product.name}
                    className="w-20 h-20 object-cover rounded-xl"
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${product.name}&size=200&background=2E75B6&color=fff` }} />
                ) : (
                  <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl flex items-center justify-center text-2xl">🛍️</div>
                )}
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/products/${product._id}`}>
                  <h3 className="font-semibold text-gray-800 hover:text-accent truncate">{product.name}</h3>
                </Link>
                <p className="text-accent font-bold text-lg">{formatPrice(product.price)}</p>
                <p className="text-sm text-gray-400">{product.category}</p>
              </div>
              <div className="flex flex-col items-end gap-3">
                <button onClick={() => removeItem(product._id)}
                  className="text-red-400 hover:text-red-600 transition-colors p-1">
                  <FiTrash2 size={18} />
                </button>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button onClick={() => updateQty(product._id, quantity - 1)}
                    className="px-3 py-1 bg-gray-50 hover:bg-gray-100 font-bold transition-colors">−</button>
                  <span className="px-3 py-1 font-semibold min-w-[2rem] text-center">{quantity}</span>
                  <button onClick={() => updateQty(product._id, quantity + 1)}
                    className="px-3 py-1 bg-gray-50 hover:bg-gray-100 font-bold transition-colors">+</button>
                </div>
                <p className="font-bold text-gray-800">{formatPrice(product.price * quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-xl font-bold text-primary mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({items.length} items)</span>
                <span className="font-medium">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">{cartTotal > 2000 ? 'FREE' : formatPrice(200)}</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg text-primary">
                <span>Total</span>
                <span>{formatPrice(cartTotal > 2000 ? cartTotal : cartTotal + 200)}</span>
              </div>
            </div>
            <button onClick={() => user ? navigate('/checkout') : navigate('/login')}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2">
              Proceed to Checkout <FiArrowRight />
            </button>
            <Link to="/products" className="block text-center text-accent hover:underline mt-4 text-sm">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
export default CartPage
