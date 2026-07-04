import { useState, useEffect } from 'react'
import { FiSearch } from 'react-icons/fi'
import { getAllOrders, updateOrderStatus } from '../../api/axios'
import { formatPrice, formatDate, getStatusColor } from '../../utils/helpers'
import Spinner from '../../components/ui/Spinner'
import toast from 'react-hot-toast'

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

const AdminOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const fetch = async () => {
    setLoading(true)
    try { const { data } = await getAllOrders(); setOrders(data) }
    catch { toast.error('Failed to load orders') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const handleStatusChange = async (orderId, status) => {
    setUpdatingId(orderId)
    try {
      await updateOrderStatus(orderId, { status })
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status } : o))
      toast.success('Status updated!')
    } catch { toast.error('Failed to update status') }
    finally { setUpdatingId(null) }
  }

  const filtered = orders.filter(o =>
    o._id.includes(search) ||
    o.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
    o.user?.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">Orders</h1>
        <p className="text-gray-500 text-sm mt-1">{orders.length} total orders</p>
      </div>

      {/* Search */}
      <div className="card p-4 mb-6">
        <div className="relative max-w-xs">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by ID or customer..." className="input-field pl-9 py-2 text-sm" />
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? <Spinner center /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  {['Order ID', 'Customer', 'Items', 'Total', 'Address', 'Status', 'Date'].map(h => (
                    <th key={h} className="text-left py-3 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(order => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-mono text-xs text-gray-600">#{order._id.slice(-8).toUpperCase()}</td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-800">{order.user?.name || 'N/A'}</p>
                      <p className="text-gray-400 text-xs">{order.user?.email}</p>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{order.items.length}</td>
                    <td className="py-3 px-4 font-bold text-primary">{formatPrice(order.totalPrice)}</td>
                    <td className="py-3 px-4 text-gray-500 text-xs max-w-[120px] truncate">
                      {order.shippingAddress?.city}, {order.shippingAddress?.country}
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={order.status}
                        disabled={updatingId === order._id}
                        onChange={e => handleStatusChange(order._id, e.target.value)}
                        className={`text-xs font-medium px-2 py-1 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer ${getStatusColor(order.status)}`}>
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-xs">{formatDate(order.createdAt)}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={7} className="py-12 text-center text-gray-400">No orders found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
export default AdminOrders
