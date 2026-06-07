import { DataGrid } from '@ecom-b2b/ui'

const Dashboard = () => {
  const getIconBackgroundClass = (index: number) => {
    const classes = [
      'bg-primary-100 text-primary-600',
      'bg-purple-100 text-purple-600',
      'bg-amber-100 text-amber-600',
      'bg-rose-100 text-rose-600',
    ]
    return classes[index] || 'bg-gray-100 text-gray-600'
  }
  const stats = [
    {
      title: 'Total Revenue',
      value: '₹2,45,890',
      change: '+12.5%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-primary-500 to-primary-600',
    },
    {
      title: 'Total Orders',
      value: '1,248',
      change: '+8.2%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Active Products',
      value: '342',
      change: '+3.1%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      color: 'from-amber-500 to-amber-600',
    },
    {
      title: 'Pending Orders',
      value: '23',
      change: '-5.4%',
      trend: 'down',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-rose-500 to-rose-600',
    },
  ]

  const recentOrders = [
    { id: '#ORD-2401', customer: 'John Doe', product: 'Wireless Headphones', amount: '₹2,999', status: 'Delivered', date: '2 hours ago' },
    { id: '#ORD-2400', customer: 'Jane Smith', product: 'Smart Watch Pro', amount: '₹4,999', status: 'Processing', date: '5 hours ago' },
    { id: '#ORD-2399', customer: 'Mike Johnson', product: 'Laptop Backpack', amount: '₹1,499', status: 'Shipped', date: '1 day ago' },
    { id: '#ORD-2398', customer: 'Sarah Williams', product: 'USB-C Cable', amount: '₹399', status: 'Delivered', date: '2 days ago' },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800'
      case 'Processing':
        return 'bg-amber-100 text-amber-800'
      case 'Shipped':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const orderColumns = [
    {
      key: 'id',
      title: 'Order ID',
      render: (order: any) => (
        <span className="text-sm font-medium text-gray-900">{order.id}</span>
      ),
    },
    {
      key: 'customer',
      title: 'Customer',
      render: (order: any) => (
        <span className="text-sm text-gray-700">{order.customer}</span>
      ),
    },
    {
      key: 'product',
      title: 'Product',
      render: (order: any) => (
        <span className="text-sm text-gray-700">{order.product}</span>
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
      key: 'status',
      title: 'Status',
      render: (order: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
          {order.status}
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
      key: 'actions',
      title: 'Actions',
      render: () => (
        <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
          View
        </button>
      ),
    },
  ]

  return (
    <div className="p-6">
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

        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
              <button className="text-sm font-medium text-primary-600 hover:text-primary-700">
                View All →
              </button>
            </div>
          </div>
          <DataGrid
            columns={orderColumns}
            data={recentOrders}
            showPagination={false}
            className="border-0"
            tableClassName="w-full"
          />
        </div>
    </div>
  )
}

export default Dashboard

