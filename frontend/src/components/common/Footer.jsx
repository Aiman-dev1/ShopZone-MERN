import { Link } from 'react-router-dom'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const Footer = () => (
  <footer className="bg-primary text-white mt-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🛍️</span>
            <span className="text-2xl font-bold">ShopZone</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Your one-stop shop for the best products at unbeatable prices. Shop with confidence.
          </p>
          <div className="flex gap-4 mt-6">
            {[FiGithub, FiLinkedin, FiMail].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white/90">Quick Links</h4>
          <ul className="space-y-2 text-white/60 text-sm">
            {[['/', 'Home'], ['/products', 'Products'], ['/cart', 'Cart'], ['/orders', 'My Orders']].map(([to, label]) => (
              <li key={to}><Link to={to} className="hover:text-white transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white/90">Categories</h4>
          <ul className="space-y-2 text-white/60 text-sm">
            {['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books'].map(cat => (
              <li key={cat}>
                <Link to={`/products?category=${cat}`} className="hover:text-white transition-colors">{cat}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/40 text-sm">
        <p>© 2026 ShopZone. All rights reserved.</p>
        <p>Built with React + Node.js + MongoDB</p>
      </div>
    </div>
  </footer>
)
export default Footer
