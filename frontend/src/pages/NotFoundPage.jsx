import { Link } from 'react-router-dom'
import { FiHome } from 'react-icons/fi'

const NotFoundPage = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
    <div className="text-9xl font-extrabold text-primary/10 mb-4">404</div>
    <div className="text-6xl mb-6">😕</div>
    <h1 className="text-3xl font-bold text-primary mb-3">Page Not Found</h1>
    <p className="text-gray-500 mb-8 max-w-md">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <Link to="/" className="btn-primary inline-flex items-center gap-2">
      <FiHome size={18} /> Go Home
    </Link>
  </div>
)
export default NotFoundPage
