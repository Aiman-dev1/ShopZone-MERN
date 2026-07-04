import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FiShoppingCart, FiUser, FiMenu, FiX, FiSearch, FiLogOut, FiPackage, FiSettings } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [search, setSearch] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) { navigate(`/products?search=${search.trim()}`); setSearch('') }
  }

  const handleLogout = () => { logout(); navigate('/'); setDropdownOpen(false) }

  return (
    <nav className="bg-primary shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🛍️</span>
            <span className="text-white font-bold text-xl hidden sm:block">ShopZone</span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-8">
            <div className="relative w-full max-w-xl">
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-4 pr-10 py-2 rounded-lg text-sm bg-white/10 text-white placeholder-white/60 border border-white/20 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all" />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
                <FiSearch size={16} />
              </button>
            </div>
          </form>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-4">
            <NavLink to="/products" className={({ isActive }) =>
              `text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-white/70 hover:text-white'}`}>
              Products
            </NavLink>

            {/* Cart */}
            <Link to="/cart" className="relative text-white/80 hover:text-white transition-colors p-1">
              <FiShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* User dropdown */}
            {user ? (
              <div className="relative">
                <button onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold text-white">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl py-2 z-50">
                    <div className="px-4 py-2 border-b">
                      <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
                      <p className="text-gray-500 text-xs truncate">{user.email}</p>
                    </div>
                    <Link to="/profile" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <FiUser size={15} /> Profile
                    </Link>
                    <Link to="/orders" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <FiPackage size={15} /> My Orders
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-accent hover:bg-blue-50 transition-colors">
                        <FiSettings size={15} /> Admin Panel
                      </Link>
                    )}
                    <hr className="my-1" />
                    <button onClick={handleLogout}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-left">
                      <FiLogOut size={15} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary py-1.5 px-4 text-sm">Login</Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-3 md:hidden">
            <Link to="/cart" className="relative text-white p-1">
              <FiShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-white">
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-white/10 mt-2 pt-4 space-y-3">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-3 py-2 rounded-lg text-sm bg-white/10 text-white placeholder-white/60 border border-white/20 focus:outline-none" />
              <button type="submit" className="bg-accent text-white px-3 py-2 rounded-lg"><FiSearch size={16} /></button>
            </form>
            <Link to="/products" onClick={() => setMenuOpen(false)} className="block text-white/80 hover:text-white py-2">Products</Link>
            {user ? (
              <>
                <Link to="/profile" onClick={() => setMenuOpen(false)} className="block text-white/80 hover:text-white py-2">Profile</Link>
                <Link to="/orders" onClick={() => setMenuOpen(false)} className="block text-white/80 hover:text-white py-2">My Orders</Link>
                {isAdmin && <Link to="/admin" onClick={() => setMenuOpen(false)} className="block text-accent py-2">Admin Panel</Link>}
                <button onClick={handleLogout} className="block text-red-400 py-2 w-full text-left">Logout</button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-primary block text-center">Login</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
export default Navbar
