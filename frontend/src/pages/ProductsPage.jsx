import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiSearch, FiFilter, FiX } from 'react-icons/fi'
import { getProducts } from '../api/axios'
import ProductCard from '../components/common/ProductCard'
import Spinner from '../components/ui/Spinner'

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Beauty']

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All')
  const [showFilters, setShowFilters] = useState(false)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = {}
      if (search) params.search = search
      if (category && category !== 'All') params.category = category
      const { data } = await getProducts(params)
      setProducts(data)
    } catch { setProducts([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchProducts() }, [category])

  useEffect(() => {
    const cat = searchParams.get('category')
    const s = searchParams.get('search')
    if (cat) setCategory(cat)
    if (s) { setSearch(s); }
  }, [searchParams])

  const handleSearch = (e) => {
    e.preventDefault()
    fetchProducts()
  }

  const clearFilters = () => {
    setSearch(''); setCategory('All'); setSearchParams({})
    getProducts().then(({ data }) => setProducts(data)).catch(() => {}).finally(() => setLoading(false))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">All Products</h1>
          <p className="text-gray-500 text-sm mt-1">{products.length} products found</p>
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="sm:hidden btn-outline flex items-center gap-2">
          <FiFilter size={16} /> Filters
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className={`lg:w-56 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="card p-5 sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Filters</h3>
              {(search || category !== 'All') && (
                <button onClick={clearFilters} className="text-xs text-red-500 hover:underline flex items-center gap-1">
                  <FiX size={12} /> Clear
                </button>
              )}
            </div>

            {/* Search */}
            <form onSubmit={handleSearch} className="mb-6">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Search</label>
              <div className="relative">
                <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search..." className="input-field pr-8 text-sm py-2" />
                <button type="submit" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent">
                  <FiSearch size={15} />
                </button>
              </div>
            </form>

            {/* Categories */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Category</label>
              <ul className="space-y-1">
                {CATEGORIES.map(cat => (
                  <li key={cat}>
                    <button onClick={() => setCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${category === cat ? 'bg-accent text-white font-medium' : 'text-gray-600 hover:bg-gray-100'}`}>
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          {loading ? <Spinner center /> : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-gray-400">
              <p className="text-6xl mb-4">🔍</p>
              <p className="text-lg font-semibold">No products found</p>
              <p className="text-sm mt-1">Try different keywords or filters</p>
              <button onClick={clearFilters} className="btn-outline mt-6">Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default ProductsPage
