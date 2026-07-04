import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiPackage, FiArrowRight } from 'react-icons/fi'
import { getMyOrders } from '../api/axios'
import { formatPrice, formatDate, getStatusColor } from '../utils/helpers'
import Spinner from '../components/ui/Spinner'

const OrdersPage = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMyOrders().then(({ data }) => setOrders(data)).catch(() => setOrders([])).finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner center />

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-7xl mb-4">📦</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No orders yet</h2>
          <p className="text-gray-400 mb-8">Place your first order and it will show up here</p>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="card p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <FiPackage className="text-accent" size={20} />
                    <span className="font-mono text-sm text-gray-500">#{order._id.slice(-8).toUpperCase()}</span>
                    <span className={`badge px-2.5 py-0.5 ${getStatusColor(order.status)}`}>{order.status}</span>
                  </div>
                  <p className="text-gray-500 text-sm">{formatDate(order.createdAt)} • {order.items.length} item(s)</p>
                  <p className="text-sm text-gray-500 mt-1">
                    📍 {order.shippingAddress?.street}, {order.shippingAddress?.city}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">{formatPrice(order.totalPrice)}</p>
                  <Link to={`/orders/${order._id}`}
                    className="text-accent hover:underline text-sm font-medium flex items-center gap-1 mt-2 justify-end">
                    View Details <FiArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
export default OrdersPage
