import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { FiShoppingCart, FiArrowLeft, FiCheck } from 'react-icons/fi'
import { getProductById } from '../api/axios'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/helpers'
import Spinner from '../components/ui/Spinner'

const ProductDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem, cartLoading } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    getProductById(id).then(({ data }) => setProduct(data))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false))
  }, [id])

  const handleAddToCart = async () => {
    await addItem(product._id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return <Spinner center />

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-accent mb-6 transition-colors">
        <FiArrowLeft size={18} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm aspect-square">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover"
              onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${product.name}&size=600&background=2E75B6&color=fff` }} />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/10 to-primary/10 text-8xl">🛍️</div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="badge bg-accent/10 text-accent mb-3 inline-block px-3 py-1">{product.category}</span>
            <h1 className="text-3xl font-bold text-primary mb-3">{product.name}</h1>
            <p className="text-4xl font-extrabold text-accent mb-6">{formatPrice(product.price)}</p>
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className={`badge px-3 py-1 ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {product.stock > 0 ? `✓ In Stock (${product.stock})` : '✗ Out of Stock'}
              </span>
            </div>
          </div>

          <div>
            {/* Quantity selector */}
            {product.stock > 0 && (
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-medium text-gray-700">Quantity:</span>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="px-4 py-2 bg-gray-50 hover:bg-gray-100 font-bold text-lg transition-colors">−</button>
                  <span className="px-5 py-2 font-semibold text-gray-800">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                    className="px-4 py-2 bg-gray-50 hover:bg-gray-100 font-bold text-lg transition-colors">+</button>
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <button onClick={handleAddToCart} disabled={cartLoading || product.stock === 0}
                className={`flex-1 py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${added ? 'bg-green-500 text-white' : 'btn-primary'}`}>
                {added ? <><FiCheck /> Added!</> : <><FiShoppingCart /> Add to Cart</>}
              </button>
              <Link to="/cart" className="btn-secondary py-3 px-6 rounded-xl font-bold text-center">View Cart</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default ProductDetailPage
