import { Link } from 'react-router-dom'
import { FiShoppingCart, FiStar } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import { formatPrice, truncate } from '../../utils/helpers'

const ProductCard = ({ product }) => {
  const { addItem, cartLoading } = useCart()

  return (
    <div className="card group flex flex-col overflow-hidden">
      <Link to={`/products/${product._id}`} className="relative overflow-hidden bg-gray-100 aspect-square">
        {product.image ? (
          <img src={product.image} alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${product.name}&size=400&background=2E75B6&color=fff` }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/20 to-primary/20">
            <span className="text-5xl">🛍️</span>
          </div>
        )}
        <div className="absolute top-2 left-2">
          <span className="badge bg-accent text-white">{product.category}</span>
        </div>
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-red-500 font-bold px-3 py-1 rounded-full text-sm">Out of Stock</span>
          </div>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold text-gray-800 hover:text-accent transition-colors mb-1">
            {truncate(product.name, 45)}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mb-3 flex-1">{truncate(product.description, 60)}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold text-primary">{formatPrice(product.price)}</span>
          <button
            onClick={() => addItem(product._id)}
            disabled={cartLoading || product.stock === 0}
            className="btn-primary flex items-center gap-2 py-1.5 px-3 text-sm"
          >
            <FiShoppingCart size={15} />
            Add
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
        </p>
      </div>
    </div>
  )
}
export default ProductCard
