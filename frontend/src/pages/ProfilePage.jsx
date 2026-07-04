import { Link } from 'react-router-dom'
import { FiUser, FiMail, FiShield, FiPackage, FiLogOut } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const ProfilePage = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8">My Profile</h1>

      {/* Avatar & Name */}
      <div className="card p-8 text-center mb-6">
        <div className="w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <h2 className="text-2xl font-bold text-primary">{user?.name}</h2>
        <p className="text-gray-500">{user?.email}</p>
        <span className={`badge mt-3 inline-block px-4 py-1.5 ${user?.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
          {user?.role === 'admin' ? '⭐ Admin' : '👤 Customer'}
        </span>
      </div>

      {/* Info */}
      <div className="card p-6 mb-6">
        <h3 className="font-semibold text-gray-800 mb-4">Account Information</h3>
        <div className="space-y-4">
          {[
            { icon: FiUser, label: 'Full Name', value: user?.name },
            { icon: FiMail, label: 'Email Address', value: user?.email },
            { icon: FiShield, label: 'Account Role', value: user?.role === 'admin' ? 'Administrator' : 'Customer' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 py-3 border-b last:border-0">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon className="text-accent" size={18} />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
                <p className="font-medium text-gray-800">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="card p-6 mb-6">
        <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/orders" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 border border-gray-100 transition-colors">
            <FiPackage className="text-accent" size={20} />
            <span className="font-medium text-gray-700 text-sm">My Orders</span>
          </Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 border border-purple-100 transition-colors">
              <FiShield className="text-purple-500" size={20} />
              <span className="font-medium text-purple-700 text-sm">Admin Panel</span>
            </Link>
          )}
        </div>
      </div>

      <button onClick={handleLogout}
        className="btn-danger w-full py-3 flex items-center justify-center gap-2">
        <FiLogOut size={18} /> Sign Out
      </button>
    </div>
  )
}
export default ProfilePage
