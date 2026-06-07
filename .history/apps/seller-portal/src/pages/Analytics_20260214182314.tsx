import React, { useState } from 'react'
import { Card, SelectBox, DataGrid, StatusBadge } from '@ecom-b2b/ui'

interface SalesData {
  period: string
  revenue: number
  orders: number
  avgOrderValue: number
  growth: number
}

interface TopProduct {
  id: string
  name: string
  sales: number
  revenue: number
  stock: number
}

interface RevenueByCategory {
  category: string
  revenue: number
  percentage: number
  orders: number
}

// Mock data
const salesByPeriod: Record<string, SalesData[]> = {
  daily: [
    { period: 'Mon', revenue: 12500, orders: 45, avgOrderValue: 278, growth: 5.2 },
    { period: 'Tue', revenue: 15200, orders: 52, avgOrderValue: 292, growth: 8.4 },
    { period: 'Wed', revenue: 13800, orders: 48, avgOrderValue: 288, growth: -2.1 },
    { period: 'Thu', revenue: 16500, orders: 58, avgOrderValue: 284, growth: 12.3 },
    { period: 'Fri', revenue: 18200, orders: 65, avgOrderValue: 280, growth: 15.6 },
    { period: 'Sat', revenue: 21000, orders: 72, avgOrderValue: 292, growth: 18.9 },
    { period: 'Sun', revenue: 19500, orders: 68, avgOrderValue: 287, growth: 16.2 },
  ],
  weekly: [
    { period: 'Week 1', revenue: 85000, orders: 320, avgOrderValue: 266, growth: 12.5 },
    { period: 'Week 2', revenue: 92000, orders: 345, avgOrderValue: 267, growth: 15.2 },
    { period: 'Week 3', revenue: 88500, orders: 332, avgOrderValue: 266, growth: 8.8 },
    { period: 'Week 4', revenue: 95000, orders: 358, avgOrderValue: 265, growth: 18.3 },
  ],
  monthly: [
    { period: 'Jan', revenue: 245000, orders: 980, avgOrderValue: 250, growth: 8.5 },
    { period: 'Feb', revenue: 268000, orders: 1050, avgOrderValue: 255, growth: 15.2 },
    { period: 'Mar', revenue: 252000, orders: 1020, avgOrderValue: 247, growth: 5.8 },
    { period: 'Apr', revenue: 285000, orders: 1120, avgOrderValue: 254, growth: 22.5 },
    { period: 'May', revenue: 298000, orders: 1180, avgOrderValue: 253, growth: 28.2 },
    { period: 'Jun', revenue: 312000, orders: 1250, avgOrderValue: 250, growth: 32.8 },
  ],
}

const topProducts: TopProduct[] = [
  { id: 'PRD001', name: 'Wireless Headphones Pro', sales: 245, revenue: 245000, stock: 45 },
  { id: 'PRD002', name: 'Smart Watch Series X', sales: 189, revenue: 189000, stock: 23 },
  { id: 'PRD003', name: 'Laptop Stand Aluminum', sales: 167, revenue: 83500, stock: 78 },
  { id: 'PRD004', name: '4K Webcam Ultra', sales: 142, revenue: 142000, stock: 34 },
  { id: 'PRD005', name: 'Mechanical Keyboard RGB', sales: 128, revenue: 128000, stock: 56 },
]

const revenueByCategory: RevenueByCategory[] = [
  { category: 'Electronics', revenue: 485000, percentage: 42, orders: 1250 },
  { category: 'Accessories', revenue: 325000, percentage: 28, orders: 980 },
  { category: 'Computing', revenue: 215000, percentage: 19, orders: 560 },
  { category: 'Audio', revenue: 128000, percentage: 11, orders: 340 },
]

const Analytics: React.FC = () => {
  const [timePeriod, setTimePeriod] = useState<'daily' | 'weekly' | 'monthly'>('weekly')
  const salesData = salesByPeriod[timePeriod]

  // Calculate statistics
  const totalRevenue = salesData.reduce((sum, item) => sum + item.revenue, 0)
  const totalOrders = salesData.reduce((sum, item) => sum + item.orders, 0)
  const avgOrderValue = totalRevenue / totalOrders
  const avgGrowth = salesData.reduce((sum, item) => sum + item.growth, 0) / salesData.length

  // Get max revenue for chart scaling
  const maxRevenue = Math.max(...salesData.map(d => d.revenue))

  // Top products columns
  const topProductsColumns = [
    {
      key: 'rank',
      title: 'Rank',
      render: (_: TopProduct, index: number) => (
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-700 font-bold text-sm">
          {index + 1}
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'name',
      title: 'Product Name',
      render: (product: TopProduct) => (
        <div>
          <p className="font-medium text-gray-900">{product.name}</p>
          <p className="text-sm text-gray-500">{product.id}</p>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'sales',
      title: 'Units Sold',
      render: (product: TopProduct) => (
        <span className="font-semibold text-gray-900">{product.sales}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'revenue',
      title: 'Revenue',
      render: (product: TopProduct) => (
        <span className="font-semibold text-gray-900">₹{product.revenue.toLocaleString()}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'stock',
      title: 'Stock',
      render: (product: TopProduct) => (
        <span className={`font-medium ${product.stock < 30 ? 'text-red-600' : 'text-green-600'}`}>
          {product.stock}
        </span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Sales Analytics</h1>
            <p className="text-gray-600">Track your performance and business insights</p>
          </div>
          <div className="flex items-center gap-3">
            <SelectBox
              options={[
                { value: 'daily', label: 'Daily View' },
                { value: 'weekly', label: 'Weekly View' },
                { value: 'monthly', label: 'Monthly View' },
              ]}
              value={timePeriod}
              onChange={(e) => setTimePeriod(e.target.value as 'daily' | 'weekly' | 'monthly')}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-900">₹{(totalRevenue / 100000).toFixed(1)}L</p>
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  +{avgGrowth.toFixed(1)}% growth
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Orders</p>
                <p className="text-3xl font-bold text-gray-900">{totalOrders}</p>
                <p className="text-sm text-gray-500 mt-2">
                  {timePeriod === 'daily' ? 'This week' : timePeriod === 'weekly' ? 'This month' : 'This year'}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Avg Order Value</p>
                <p className="text-3xl font-bold text-gray-900">₹{avgOrderValue.toFixed(0)}</p>
                <p className="text-sm text-gray-500 mt-2">Per transaction</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Products Sold</p>
                <p className="text-3xl font-bold text-gray-900">871</p>
                <p className="text-sm text-blue-600 mt-2 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  +24 from last period
                </p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
          </Card>
        </div>

        {/* Revenue Chart */}
        <Card className="border border-gray-200 mb-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Revenue Trend</h2>
            <p className="text-sm text-gray-600">
              {timePeriod === 'daily' ? 'Daily' : timePeriod === 'weekly' ? 'Weekly' : 'Monthly'} revenue performance
            </p>
          </div>
          <div className="space-y-4">
            {salesData.map((data, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700 w-20">{data.period}</span>
                  <div className="flex items-center gap-4 flex-1 mx-4">
                    <div className="flex-1 bg-gray-200 rounded-full h-8 relative overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-primary-500 to-primary-600 h-full rounded-full flex items-center justify-end pr-3 transition-all duration-500"
                        style={{ width: `${(data.revenue / maxRevenue) * 100}%` }}
                      >
                        <span className="text-white text-xs font-semibold">
                          ₹{(data.revenue / 1000).toFixed(0)}k
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-gray-600 w-16">{data.orders} orders</span>
                  </div>
                  <span className={`font-semibold text-sm w-16 text-right ${data.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {data.growth >= 0 ? '+' : ''}{data.growth.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue by Category */}
          <Card className="border border-gray-200">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Revenue by Category</h2>
              <p className="text-sm text-gray-600">Sales distribution across categories</p>
            </div>
            <div className="space-y-4">
              {revenueByCategory.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">{category.category}</span>
                    <span className="text-sm font-semibold text-gray-900">
                      ₹{(category.revenue / 1000).toFixed(0)}k ({category.percentage}%)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          index === 0 ? 'bg-blue-500' :
                          index === 1 ? 'bg-green-500' :
                          index === 2 ? 'bg-purple-500' :
                          'bg-amber-500'
                        }`}
                        style={{ width: `${category.percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-16">{category.orders} orders</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Payment Methods */}
          <Card className="border border-gray-200">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Payment Methods</h2>
              <p className="text-sm text-gray-600">Popular payment options</p>
            </div>
            <div className="space-y-4">
              {[
                { method: 'Credit Card', amount: 425000, percentage: 38, transactions: 890 },
                { method: 'UPI', amount: 368000, percentage: 33, transactions: 1250 },
                { method: 'Debit Card', amount: 198000, percentage: 18, transactions: 520 },
                { method: 'Net Banking', amount: 122000, percentage: 11, transactions: 195 },
              ].map((payment, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">{payment.method}</span>
                    <span className="text-sm font-semibold text-gray-900">
                      ₹{(payment.amount / 1000).toFixed(0)}k ({payment.percentage}%)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          index === 0 ? 'bg-indigo-500' :
                          index === 1 ? 'bg-teal-500' :
                          index === 2 ? 'bg-pink-500' :
                          'bg-orange-500'
                        }`}
                        style={{ width: `${payment.percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-20">{payment.transactions} txns</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Top Products Table */}
        <Card className="border border-gray-200">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Top Performing Products</h2>
            <p className="text-sm text-gray-600">Best sellers by revenue and units sold</p>
          </div>
          <DataGrid
            columns={topProductsColumns}
            data={topProducts}
            emptyMessage="No products found"
            emptyDescription="Start selling to see your top performers"
            className="bg-white"
          />
        </Card>
      </div>
    </div>
  )
}

export default Analytics
