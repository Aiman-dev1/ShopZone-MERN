import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw, FiHeadphones } from 'react-icons/fi'
import { getProducts } from '../api/axios'
import ProductCard from '../components/common/ProductCard'
import Spinner from '../components/ui/Spinner'

const CATEGORIES = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Beauty']
const CAT_ICONS = { Electronics: '💻', Fashion: '👗', 'Home & Garden': '🏡', Sports: '⚽', Books: '📚', Beauty: '💄' }

const features = [
  { icon: FiTruck, title: 'Free Delivery', desc: 'On orders over PKR 2,000' },
  { icon: FiShield, title: 'Secure Payment', desc: '100% secure transactions' },
  { icon: FiRefreshCw, title: 'Easy Returns', desc: '30-day return policy' },
  { icon: FiHeadphones, title: '24/7 Support', desc: 'Always here to help' },
]

const HomePage = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    getProducts().then(({ data }) => setProducts(data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const featured = products.slice(0, 4)
  const latest = products.slice(4, 8)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary to-accent text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <span className="badge bg-white/20 text-white mb-4 inline-block px-4 py-1.5 text-sm">🔥 New Arrivals Every Week</span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Shop Smarter,<br /><span className="text-yellow-400">Live Better</span>
            </h1>
            <p className="text-white/70 text-lg mb-8 max-w-md mx-auto lg:mx-0">
              Discover thousands of products at unbeatable prices. From electronics to fashion — we've got it all.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button onClick={() => navigate('/products')} className="bg-white text-primary font-bold px-8 py-3 rounded-xl hover:bg-yellow-400 transition-colors flex items-center gap-2">
                Shop Now <FiArrowRight />
              </button>
              <button onClick={() => navigate('/products')} className="border-2 border-white/40 text-white font-bold px-8 py-3 rounded-xl hover:border-white transition-colors">
                Browse Categories
              </button>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4 max-w-md">
            {['💻', '👟', '🎧', '📱'].map((emoji, i) => (
              <div key={i} className={`bg-white/10 backdrop-blur rounded-2xl p-6 flex items-center justify-center text-5xl ${i === 1 ? 'mt-8' : ''}`}>
                {emoji}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon className="text-accent" size={18} />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-800">{title}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-primary mb-6">Shop by Category</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map(cat => (
            <Link key={cat} to={`/products?category=${cat}`}
              className="card p-4 flex flex-col items-center gap-2 hover:border-accent border border-transparent transition-all cursor-pointer text-center">
              <span className="text-3xl">{CAT_ICONS[cat]}</span>
              <span className="text-xs font-medium text-gray-700">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-primary">Featured Products</h2>
          <Link to="/products" className="text-accent font-medium hover:underline flex items-center gap-1">
            View All <FiArrowRight size={16} />
          </Link>
        </div>
        {loading ? <Spinner center /> : (
          featured.length > 0
            ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featured.map(p => <ProductCard key={p._id} product={p} />)}
              </div>
            : <div className="text-center py-16 text-gray-400">
                <p className="text-5xl mb-4">🛍️</p>
                <p>No products yet. Check back soon!</p>
              </div>
        )}
      </section>

      {/* Banner */}
      <section className="bg-gradient-to-r from-accent to-primary mx-4 md:mx-8 rounded-3xl p-10 mb-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-3">Special Offer 🎉</h2>
        <p className="text-white/70 mb-6">Get up to 50% off on selected items this week only!</p>
        <Link to="/products" className="bg-white text-primary font-bold px-8 py-3 rounded-xl hover:bg-yellow-400 transition-colors inline-block">
          Shop the Sale
        </Link>
      </section>

      {/* Latest Products */}
      {latest.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-primary">Latest Arrivals</h2>
            <Link to="/products" className="text-accent font-medium hover:underline flex items-center gap-1">View All <FiArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latest.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}
export default HomePage
