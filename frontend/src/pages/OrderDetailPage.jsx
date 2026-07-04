import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiMapPin, FiPackage } from 'react-icons/fi'
import { getOrderById } from '../api/axios'
import { formatPrice, formatDate, getStatusColor } from '../utils/helpers'
import Spinner from '../components/ui/Spinner'

const STEPS = ['pending', 'processing', 'shipped', 'delivered']

const OrderDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getOrderById(id).then(({ data }) => setOrder(data)).catch(() => navigate('/orders')).finally(() => setLoading(false))
  }, [id])

  if (loading) return <Spinner center />
  if (!order) return null

  const stepIndex = STEPS.indexOf(order.status)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button onClick={() => navigate('/orders')} className="flex items-center gap-2 text-gray-500 hover:text-accent mb-6 transition-colors">
        <FiArrowLeft /> Back to Orders
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Order Details</h1>
          <p className="text-gray-500 text-sm mt-1">#{order._id.slice(-8).toUpperCase()} • {formatDate(order.createdAt)}</p>
        </div>
        <span className={`badge px-4 py-1.5 text-sm ${getStatusColor(order.status)}`}>{order.status}</span>
      </div>

      {/* Progress Tracker */}
      {order.status !== 'cancelled' && (
        <div className="card p-6 mb-6">
          <h3 className="font-semibold text-gray-800 mb-4">Order Progress</h3>
          <div className="flex items-center justify-between">
            {STEPS.map((step, i) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${i <= stepIndex ? 'bg-accent text-white' : 'bg-gray-200 text-gray-400'}`}>
                    {i <= stepIndex ? '✓' : i + 1}
                  </div>
                  <span className="text-xs text-gray-500 mt-1 capitalize hidden sm:block">{step}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 rounded ${i < stepIndex ? 'bg-accent' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Shipping Info */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <FiMapPin className="text-accent" size={18} />
            <h3 className="font-semibold text-gray-800">Shipping Address</h3>
          </div>
          <p className="text-gray-600">{order.shippingAddress?.street}</p>
          <p className="text-gray-600">{order.shippingAddress?.city}</p>
          <p className="text-gray-600">{order.shippingAddress?.country}</p>
        </div>

        {/* Order Info */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <FiPackage className="text-accent" size={18} />
            <h3 className="font-semibold text-gray-800">Order Info</h3>
          </div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Total</span><span className="font-bold text-primary">{formatPrice(order.totalPrice)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Items</span><span>{order.items.length}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Payment</span><span className={order.isPaid ? 'text-green-600' : 'text-yellow-600'}>{order.isPaid ? 'Paid' : 'Pending'}</span></div>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="card p-6">
        <h3 className="font-semibold text-gray-800 mb-4">Items Ordered</h3>
        <div className="space-y-3">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center gap-4 py-3 border-b last:border-0">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">🛍️</div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 truncate">{item.name}</p>
                <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-800">{formatPrice(item.price * item.quantity)}</p>
                <p className="text-xs text-gray-400">{formatPrice(item.price)} each</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t pt-4 mt-4 flex justify-between items-center">
          <span className="font-bold text-lg text-primary">Total</span>
          <span className="font-extrabold text-xl text-primary">{formatPrice(order.totalPrice)}</span>
        </div>
      </div>
    </div>
  )
}
export default OrderDetailPage
