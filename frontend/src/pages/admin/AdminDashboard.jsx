import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiUsers, FiBox, FiShoppingBag, FiDollarSign, FiArrowRight } from 'react-icons/fi'
import { getAdminStats, getAllOrders } from '../../api/axios'
import { formatPrice, formatDate, getStatusColor } from '../../utils/helpers'
import Spinner from '../../components/ui/Spinner'

const StatCard = ({ icon: Icon, label, value, color, to }) => (
  <Link to={to} className="card p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}>
      <Icon className="text-white" size={26} />
    </div>
    <div>
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-2xl font-extrabold text-primary">{value}</p>
    </div>
  </Link>
)

const AdminDashboard = () => {
  const [stats, setStats] = useState(null)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getAdminStats(), getAllOrders()])
      .then(([{ data: s }, { data: o }]) => { setStats(s); setOrders(o.slice(0, 5)) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner center />

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
        <StatCard icon={FiUsers} label="Total Users" value={stats?.totalUsers ?? 0} color="bg-blue-500" to="/admin/users" />
        <StatCard icon={FiBox} label="Total Products" value={stats?.totalProducts ?? 0} color="bg-purple-500" to="/admin/products" />
        <StatCard icon={FiShoppingBag} label="Total Orders" value={stats?.totalOrders ?? 0} color="bg-orange-500" to="/admin/orders" />
        <StatCard icon={FiDollarSign} label="Total Revenue" value={formatPrice(stats?.totalRevenue ?? 0)} color="bg-green-500" to="/admin/orders" />
      </div>

      {/* Recent Orders */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-primary">Recent Orders</h2>
          <Link to="/admin/orders" className="text-accent text-sm flex items-center gap-1 hover:underline">
            View All <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date'].map(h => (
                  <th key={h} className="text-left py-3 px-2 text-gray-500 font-medium text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map(order => (
                <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-2 font-mono text-xs text-gray-600">#{order._id.slice(-8).toUpperCase()}</td>
                  <td className="py-3 px-2 font-medium text-gray-800">{order.user?.name || 'N/A'}</td>
                  <td className="py-3 px-2 text-gray-500">{order.items.length}</td>
                  <td className="py-3 px-2 font-bold text-primary">{formatPrice(order.totalPrice)}</td>
                  <td className="py-3 px-2">
                    <span className={`badge px-2.5 py-0.5 ${getStatusColor(order.status)}`}>{order.status}</span>
                  </td>
                  <td className="py-3 px-2 text-gray-400">{formatDate(order.createdAt)}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={6} className="py-8 text-center text-gray-400">No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
export default AdminDashboard
