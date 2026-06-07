import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataGrid, Button, TextField, SelectBox } from '@ecom-b2b/ui'

const OrderList = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const orders = [
    { id: 'ORD-2401', type: 'B2B', customer: 'ABC Corporation', vendor: 'TechStore India', amount: '₹62,50,000', commission: '₹5,00,000', paymentStatus: 'Paid', orderStatus: 'Delivered', date: '2024-03-01' },
    { id: 'ORD-2402', type: 'B2C', customer: 'Amit Patel', vendor: 'Fashion Hub Ltd', amount: '₹4,500', commission: '₹540', paymentStatus: 'Paid', orderStatus: 'Shipped', date: '2024-03-10' },
    { id: 'ORD-2403', type: 'B2B', customer: 'XYZ Industries', vendor: 'ElectroWorld', amount: '₹45,00,000', commission: '₹4,50,000', paymentStatus: 'Pending', orderStatus: 'Processing', date: '2024-03-12' },
    { id: 'ORD-2404', type: 'B2C', customer: 'Priya Sharma', vendor: 'Home Decor Plus', amount: '₹12,000', commission: '₹1,440', paymentStatus: 'Paid', orderStatus: 'Delivered', date: '2024-03-08' },
  ]

  const getTypeBadge = (type: string) => {
    return type === 'B2B'
      ? 'bg-purple-100 text-purple-800'
      : 'bg-blue-100 text-blue-800'
  }

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      Paid: 'bg-green-100 text-green-800',
      Pending: 'bg-amber-100 text-amber-800',
      Failed: 'bg-red-100 text-red-800',
      Delivered: 'bg-green-100 text-green-800',
      Shipped: 'bg-blue-100 text-blue-800',
      Processing: 'bg-amber-100 text-amber-800',
      Cancelled: 'bg-red-100 text-red-800',
    }
    return `px-3 py-1 rounded-full text-xs font-semibold ${colors[status] || 'bg-gray-100 text-gray-800'}`
  }

  const columns = [
    {
      key: 'id',
      title: 'Order ID',
      render: (order: any) => (
        <span className="text-sm font-medium text-primary-600">{order.id}</span>
      ),
    },
    {
      key: 'type',
      title: 'Type',
      render: (order: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeBadge(order.type)}`}>
          {order.type}
        </span>
      ),
    },
    {
      key: 'customer',
      title: 'Customer',
      render: (order: any) => (
        <span className="text-sm text-gray-900">{order.customer}</span>
      ),
    },
    {
      key: 'vendor',
      title: 'Vendor',
      render: (order: any) => (
        <span className="text-sm text-gray-700">{order.vendor}</span>
      ),
    },
    {
      key: 'amount',
      title: 'Amount',
      render: (order: any) => (
        <span className="text-sm font-semibold text-gray-900">{order.amount}</span>
      ),
    },
    {
      key: 'commission',
      title: 'Commission',
      render: (order: any) => (
        <span className="text-sm font-medium text-green-600">{order.commission}</span>
      ),
    },
    {
      key: 'paymentStatus',
      title: 'Payment',
      render: (order: any) => (
        <span className={getStatusBadge(order.paymentStatus)}>
          {order.paymentStatus}
        </span>
      ),
    },
    {
      key: 'orderStatus',
      title: 'Order Status',
      render: (order: any) => (
        <span className={getStatusBadge(order.orderStatus)}>
          {order.orderStatus}
        </span>
      ),
    },
    {
      key: 'date',
      title: 'Date',
      render: (order: any) => (
        <span className="text-sm text-gray-500">{order.date}</span>
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (order: any) => (
        <button
          onClick={() => navigate(`/orders/${order.id}`)}
          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          View
        </button>
      ),
    },
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Orders (B2B + B2C)</h1>
        <p className="text-gray-600">Manage all orders across platforms</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <TextField
            label="Search"
            type="text"
            placeholder="Search by Order ID, customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SelectBox
            label="Order Type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Types' },
              { value: 'b2b', label: 'B2B' },
              { value: 'b2c', label: 'B2C' },
            ]}
          />
          <SelectBox
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'pending', label: 'Pending' },
              { value: 'processing', label: 'Processing' },
              { value: 'shipped', label: 'Shipped' },
              { value: 'delivered', label: 'Delivered' },
            ]}
          />
          <div className="flex items-end">
            <Button variant="primary" className="w-full">
              Export Orders
            </Button>
          </div>
        </div>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <DataGrid
          columns={columns}
          data={orders}
          showPagination={true}
        />
      </div>
    </div>
  )
}

export default OrderList
