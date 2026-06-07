import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { TextField } from '@ecom-b2b/ui'

const OrderDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('order')

  const order = {
    id: 'ORD-2401',
    type: 'B2B',
    customer: 'ABC Corporation',
    vendor: 'TechStore India',
    orderStatus: 'Delivered',
    paymentStatus: 'Paid',
    date: '2024-03-01',
    items: [
      { name: 'Dell Latitude Laptops', sku: 'DELL-LAT-5420', qty: '50', price: '₹1,20,000', total: '₹60,00,000' },
      { name: 'Laptop Bags', sku: 'BAG-DELL-001', qty: '50', price: '₹2,000', total: '₹1,00,000' },
    ],
    subtotal: '₹61,00,000',
    tax: '₹10,98,000',
    shipping: '₹50,000',
    discount: '₹9,98,000',
    total: '₹62,50,000',
    commission: '₹5,00,000',
    commissionRate: '8%',
  }

  const tabs = [
    { id: 'order', label: 'Order Info' },
    { id: 'payment', label: 'Payment Info' },
    { id: 'shipment', label: 'Shipment Info' },
    { id: 'commission', label: 'Commission Info' },
    { id: 'refund', label: 'Refund Info' },
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate('/orders')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium mb-2 inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Orders
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
          <p className="text-gray-600">Order ID: {id} • Type: {order.type}</p>
        </div>
        <div className="flex gap-2">
          <span className={`px-4 py-2 rounded-full text-sm font-semibold ${order.type === 'B2B' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
            {order.type}
          </span>
          <span className="px-4 py-2 rounded-full text-sm font-semibold bg-green-100 text-green-800">
            {order.orderStatus}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Order Info Tab */}
          {activeTab === 'order' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField label="Customer" type="text" value={order.customer} onChange={() => {}} disabled />
                <TextField label="Vendor" type="text" value={order.vendor} onChange={() => {}} disabled />
                <TextField label="Order Date" type="text" value={order.date} onChange={() => {}} disabled />
                <TextField label="Order Status" type="text" value={order.orderStatus} onChange={() => {}} disabled />
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h3>
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-600">SKU: {item.sku}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-700">Qty: {item.qty} × {item.price}</p>
                        <p className="font-semibold text-gray-900">{item.total}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="max-w-md ml-auto space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium text-gray-900">{order.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (18%):</span>
                    <span className="font-medium text-gray-900">{order.tax}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping:</span>
                    <span className="font-medium text-gray-900">{order.shipping}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Discount:</span>
                    <span className="font-medium text-red-600">-{order.discount}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total:</span>
                    <span>{order.total}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Payment Info Tab */}
          {activeTab === 'payment' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField label="Payment Status" type="text" value={order.paymentStatus} onChange={() => {}} disabled />
                <TextField label="Payment Method" type="text" value="Credit (30 days)" onChange={() => {}} disabled />
                <TextField label="Total Amount" type="text" value={order.total} onChange={() => {}} disabled />
                <TextField label="Payment Date" type="text" value="2024-03-01" onChange={() => {}} disabled />
              </div>
            </div>
          )}

          {/* Shipment Info Tab */}
          {activeTab === 'shipment' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField label="Shipping Address" type="text" value="456 Business Avenue, Mumbai" onChange={() => {}} disabled />
                <TextField label="Tracking Number" type="text" value="TRACK123456789" onChange={() => {}} disabled />
                <TextField label="Courier" type="text" value="BlueDart" onChange={() => {}} disabled />
                <TextField label="Delivery Date" type="text" value="2024-03-05" onChange={() => {}} disabled />
              </div>
            </div>
          )}

          {/* Commission Info Tab */}
          {activeTab === 'commission' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                  <h3 className="text-sm font-medium mb-2">Order Total</h3>
                  <p className="text-3xl font-bold">{order.total}</p>
                </div>
                <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
                  <h3 className="text-sm font-medium mb-2">Commission Rate</h3>
                  <p className="text-3xl font-bold">{order.commissionRate}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                  <h3 className="text-sm font-medium mb-2">Commission Earned</h3>
                  <p className="text-3xl font-bold">{order.commission}</p>
                </div>
              </div>
            </div>
          )}

          {/* Refund Info Tab */}
          {activeTab === 'refund' && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-gray-600">No refund requests for this order</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default OrderDetail
