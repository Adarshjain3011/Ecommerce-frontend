import { DataGrid } from '@ecom-b2b/ui'

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Vendors',
      value: '156',
      change: '+12.5%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'from-primary-500 to-primary-600',
    },
    {
      title: 'Total Customers',
      value: '2,847',
      change: '+18.3%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Total RFQs (B2B)',
      value: '342',
      change: '+24.1%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      title: 'Total Orders',
      value: '8,542',
      change: '+15.7%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      title: 'Platform Revenue',
      value: '₹24,85,450',
      change: '+21.4%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'B2B Revenue',
      value: '₹16,45,890',
      change: '+19.8%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'from-amber-500 to-amber-600',
    },
    {
      title: 'B2C Revenue',
      value: '₹8,39,560',
      change: '+14.2%',
      trend: 'up',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'from-rose-500 to-rose-600',
    },
  ]

  const recentOrders = [
    { id: '#ORD-2401', seller: 'TechStore', customer: 'Rajesh Kumar', product: 'Laptop Dell XPS 15', amount: '₹1,25,000', status: 'Delivered', date: '2 hours ago' },
    { id: '#ORD-2400', seller: 'FashionHub', customer: 'Priya Sharma', product: 'Designer Kurti Set', amount: '₹4,500', status: 'Processing', date: '5 hours ago' },
    { id: '#ORD-2399', seller: 'ElectroWorld', customer: 'Amit Patel', product: 'Samsung Smart TV 55"', amount: '₹65,000', status: 'Shipped', date: '1 day ago' },
    { id: '#ORD-2398', seller: 'HomeDecor', customer: 'Sneha Reddy', product: 'Wooden Dining Table', amount: '₹32,000', status: 'Delivered', date: '2 days ago' },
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
      key: 'seller',
      title: 'Seller',
      render: (order: any) => (
        <span className="text-sm text-gray-700">{order.seller}</span>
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
        <span className="text-sm text-gray-600">{order.date}</span>
      ),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: () => (
        <button className="text-primary-600 hover:text-primary-900 text-sm font-medium">
          View
        </button>
      ),
    },
  ]

  return (
    <div className="dashboard">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}>
                  {stat.icon}
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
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
