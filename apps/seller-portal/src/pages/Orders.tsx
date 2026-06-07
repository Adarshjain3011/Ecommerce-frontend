// const Orders = () => {
//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
//     </div>
//   )
// }

// export default Orders

import { useState } from 'react'
import { DataGrid, Modal, Button } from '@ecom-b2b/ui'
import type { Order } from '@ecom-b2b/types'

// Extended type to include customer info for display
interface OrderWithCustomer extends Order {
  customerName: string
  email: string
  phone: string
  notes?: string
}

// Mock data for demonstration
const mockOrders: OrderWithCustomer[] = [
  {
    id: 'ORD-001',
    customerId: 'cust-1',
    sellerId: 'seller-1',
    orderNumber: 'ORD-001',
    customerName: 'Rajesh Kumar',
    email: 'rajesh@company.com',
    phone: '+91 9876543210',
    items: [
      { id: 'item-1', productId: '1', productName: 'Wireless Bluetooth Headphones', productImage: '', quantity: 2, price: 2499, total: 4998 },
    ],
    subtotal: 4998,
    tax: 900,
    shippingCost: 100,
    discount: 0,
    total: 5998,
    status: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'credit_card',
    shippingAddress: {
      name: 'Rajesh Kumar',
      phone: '+91 9876543210',
      street: '123 Business Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      country: 'India',
    },
    createdAt: '2024-02-01T10:30:00Z',
    updatedAt: '2024-02-05T15:45:00Z',
    notes: 'Bulk order for corporate gifting',
  },
  {
    id: 'ORD-002',
    customerId: 'cust-2',
    sellerId: 'seller-1',
    orderNumber: 'ORD-002',
    customerName: 'Priya Sharma',
    email: 'priya@business.co.in',
    phone: '+91 9123456789',
    items: [
      { id: 'item-2', productId: '2', productName: 'Smart Watch Pro', productImage: '', quantity: 5, price: 4299, total: 21495 },
    ],
    subtotal: 21495,
    tax: 3869,
    shippingCost: 200,
    discount: 0,
    total: 25564,
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'net_banking',
    shippingAddress: {
      name: 'Priya Sharma',
      phone: '+91 9123456789',
      street: '456 Corporate Plaza',
      city: 'Bangalore',
      state: 'Karnataka',
      zipCode: '560027',
      country: 'India',
    },
    createdAt: '2024-02-06T14:20:00Z',
    updatedAt: '2024-02-06T14:20:00Z',
    notes: 'Urgent order - please prioritize',
  },
  {
    id: 'ORD-003',
    customerId: 'cust-3',
    sellerId: 'seller-1',
    orderNumber: 'ORD-003',
    customerName: 'Amit Patel',
    email: 'amit@enterprise.com',
    phone: '+91 9876512345',
    items: [
      { id: 'item-3', productId: '3', productName: 'Laptop Stand Aluminum', productImage: '', quantity: 20, price: 1199, total: 23980 },
      { id: 'item-4', productId: '4', productName: 'USB-C Hub 7-in-1', productImage: '', quantity: 10, price: 1699, total: 16990 },
    ],
    subtotal: 40970,
    tax: 7375,
    shippingCost: 500,
    discount: 0,
    total: 48845,
    status: 'shipped',
    paymentStatus: 'paid',
    paymentMethod: 'credit_card',
    shippingAddress: {
      name: 'Amit Patel',
      phone: '+91 9876512345',
      street: '789 Tech Park',
      city: 'Pune',
      state: 'Maharashtra',
      zipCode: '411001',
      country: 'India',
    },
    createdAt: '2024-02-03T09:15:00Z',
    updatedAt: '2024-02-04T11:30:00Z',
    notes: '',
  },
  {
    id: 'ORD-004',
    customerId: 'cust-4',
    sellerId: 'seller-1',
    orderNumber: 'ORD-004',
    customerName: 'Sneha Gupta',
    email: 'sneha@startup.io',
    phone: '+91 9999876543',
    items: [
      { id: 'item-5', productId: '5', productName: 'Mechanical Keyboard RGB', productImage: '', quantity: 8, price: 2999, total: 23992 },
    ],
    subtotal: 23992,
    tax: 4318,
    shippingCost: 150,
    discount: 0,
    total: 28460,
    status: 'pending',
    paymentStatus: 'pending',
    paymentMethod: 'cod',
    shippingAddress: {
      name: 'Sneha Gupta',
      phone: '+91 9999876543',
      street: '321 Innovation Avenue',
      city: 'Hyderabad',
      state: 'Telangana',
      zipCode: '500001',
      country: 'India',
    },
    createdAt: '2024-02-07T16:45:00Z',
    updatedAt: '2024-02-07T16:45:00Z',
    notes: 'Awaiting customer confirmation',
  },
  {
    id: 'ORD-005',
    customerId: 'cust-5',
    sellerId: 'seller-1',
    orderNumber: 'ORD-005',
    customerName: 'Vikram Singh',
    email: 'vikram@company.org',
    phone: '+91 9876543211',
    items: [
      { id: 'item-6', productId: '1', productName: 'Wireless Bluetooth Headphones', productImage: '', quantity: 3, price: 2499, total: 7497 },
    ],
    subtotal: 7497,
    tax: 1349,
    shippingCost: 100,
    discount: 0,
    total: 8946,
    status: 'cancelled',
    paymentStatus: 'refunded',
    paymentMethod: 'credit_card',
    shippingAddress: {
      name: 'Vikram Singh',
      phone: '+91 9876543211',
      street: '654 Business District',
      city: 'Delhi',
      state: 'Delhi',
      zipCode: '110001',
      country: 'India',
    },
    createdAt: '2024-01-28T12:00:00Z',
    updatedAt: '2024-01-28T18:30:00Z',
    notes: 'Customer requested cancellation',
  },
]

const Orders = () => {
  const getIconBackgroundClass = (index: number) => {
    const classes = [
      'bg-primary-100 text-primary-600',
      'bg-yellow-100 text-yellow-600',
      'bg-cyan-100 text-cyan-600',
      'bg-green-100 text-green-600',
    ]
    return classes[index] || 'bg-gray-100 text-gray-600'
  }
  const [orders] = useState<OrderWithCustomer[]>(mockOrders)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'>('all')
  const [selectedOrder, setSelectedOrder] = useState<OrderWithCustomer | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // Statistics
  const stats = [
    {
      title: 'Total Orders',
      value: orders.length.toString(),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
      color: 'from-primary-500 to-primary-600',
    },
    {
      title: 'Pending',
      value: orders.filter(o => o.status === 'pending').length.toString(),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      title: 'Shipped',
      value: orders.filter(o => o.status === 'shipped').length.toString(),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      title: 'Delivered',
      value: orders.filter(o => o.status === 'delivered').length.toString(),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-green-500 to-green-600',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'shipped':
        return 'bg-cyan-100 text-cyan-800'
      case 'confirmed':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'refunded':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  // Define columns for DataGrid
  const columns = [
    {
      key: 'id',
      title: 'Order ID',
      render: (order: OrderWithCustomer) => (
        <span className="font-mono text-sm font-semibold text-primary-600">{order.id}</span>
      ),
    },
    {
      key: 'customer',
      title: 'Customer',
      render: (order: OrderWithCustomer) => (
        <div>
          <p className="text-sm font-medium text-gray-900">{order.customerName}</p>
          <p className="text-xs text-gray-500">{order.email}</p>
        </div>
      ),
    },
    {
      key: 'items',
      title: 'Items',
      render: (order: OrderWithCustomer) => (
        <span className="text-sm text-gray-700">{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
      ),
    },
    {
      key: 'amount',
      title: 'Amount',
      render: (order: OrderWithCustomer) => (
        <span className="text-sm font-semibold text-gray-900">₹{order.total.toLocaleString()}</span>
      ),
    },
    {
      key: 'date',
      title: 'Date',
      render: (order: OrderWithCustomer) => (
        <span className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-IN')}</span>
      ),
    },
    {
      key: 'payment',
      title: 'Payment',
      render: (order: OrderWithCustomer) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPaymentStatusColor(order.paymentStatus)}`}>
          {order.paymentStatus === 'paid' ? 'Paid' : order.paymentStatus === 'pending' ? 'Pending' : 'Refunded'}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (order: OrderWithCustomer) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
          {order.status === 'confirmed' ? 'Confirmed' : order.status === 'pending' ? 'Pending' : order.status === 'shipped' ? 'Shipped' : order.status === 'delivered' ? 'Delivered' : 'Cancelled'}
        </span>
      ),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (order: OrderWithCustomer) => (
        <button
          onClick={() => {
            setSelectedOrder(order)
            setModalOpen(true)
          }}
          title="View Details"
          className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 rounded-lg transition-colors inline-block"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </button>
      ),
    },
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
        <p className="text-gray-600 mt-2">Manage and track all your customer orders</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getIconBackgroundClass(index)}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 w-full lg:max-w-md">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search by order ID, customer name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            />
          </div>

          {/* Filter */}
          <div className="flex gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>

            {/* <button className="px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export
            </button> */}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <DataGrid
        columns={columns}
        data={filteredOrders}
        showPagination={true}
        currentPage={1}
        totalPages={1}
        itemsPerPage={filteredOrders.length}
        totalItems={filteredOrders.length}
        emptyMessage="No orders found"
        emptyDescription="Try adjusting your search or filters"
        emptyIcon={
          <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        }
        onClearFilters={() => {
          setSearchQuery('')
          setStatusFilter('all')
        }}
        className="bg-white rounded-xl shadow-sm"
      />

      {/* Order Details Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setSelectedOrder(null)
        }}
        title={selectedOrder ? `Order Details - ${selectedOrder.orderNumber}` : 'Order Details'}
      >
        {selectedOrder && (
          <div className="space-y-6 max-h-[75vh] overflow-y-auto pr-2">
            {/* Metadata & Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-gray-100">
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase">Order Date</p>
                <p className="text-sm font-semibold text-gray-800">
                  {new Date(selectedOrder.createdAt).toLocaleString('en-IN', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
              <div className="flex md:justify-end gap-3 items-center">
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase text-left md:text-right">Status</p>
                  <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold mt-1 ${getStatusColor(selectedOrder.status)}`}>
                    {selectedOrder.status.toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase text-left md:text-right">Payment</p>
                  <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold mt-1 ${getPaymentStatusColor(selectedOrder.paymentStatus)}`}>
                    {selectedOrder.paymentStatus.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Customer & Shipping */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-gray-100">
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Customer Details</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><span className="font-semibold text-gray-700">Name:</span> {selectedOrder.customerName}</p>
                  <p><span className="font-semibold text-gray-700">Email:</span> {selectedOrder.email}</p>
                  <p><span className="font-semibold text-gray-700">Phone:</span> {selectedOrder.phone}</p>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Shipping Address</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p className="font-semibold text-gray-800">{selectedOrder.shippingAddress.name}</p>
                  <p>{selectedOrder.shippingAddress.street}</p>
                  <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.zipCode}</p>
                  <p>{selectedOrder.shippingAddress.country}</p>
                  {selectedOrder.shippingAddress.phone && (
                    <p className="text-xs mt-1 text-gray-500">Contact: {selectedOrder.shippingAddress.phone}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Items */}
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Order Items</h4>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">Product</th>
                      <th className="px-4 py-2.5 text-right text-xs font-semibold text-gray-600 uppercase">Price</th>
                      <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-600 uppercase">Qty</th>
                      <th className="px-4 py-2.5 text-right text-xs font-semibold text-gray-600 uppercase">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {selectedOrder.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.productName}</td>
                        <td className="px-4 py-3 text-sm text-right text-gray-600">₹{item.price.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-center text-gray-600">{item.quantity}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-right text-gray-950">₹{item.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Notes & Pricing Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div>
                {selectedOrder.notes && (
                  <>
                    <h4 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wider">Customer Notes</h4>
                    <p className="text-sm text-gray-600 italic bg-gray-50 p-3 rounded-lg border border-gray-200">
                      "{selectedOrder.notes}"
                    </p>
                  </>
                )}
                <div className="mt-4 text-xs text-gray-500 space-y-1">
                  <p><span className="font-semibold">Payment Method:</span> {selectedOrder.paymentMethod.replace('_', ' ').toUpperCase()}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm border-t md:border-t-0 pt-4 md:pt-0">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span>₹{selectedOrder.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax:</span>
                  <span>₹{selectedOrder.tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping Cost:</span>
                  <span>₹{selectedOrder.shippingCost.toLocaleString()}</span>
                </div>
                {selectedOrder.discount > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount:</span>
                    <span>-₹{selectedOrder.discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-gray-200 font-bold text-gray-950 text-base">
                  <span>Total Amount:</span>
                  <span>₹{selectedOrder.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setModalOpen(false)
                  setSelectedOrder(null)
                }}
              >
                Close Details
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Orders


