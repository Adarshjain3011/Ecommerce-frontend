import { useState } from 'react'
import { DataGrid } from '@ecom-b2b/ui'

const Finance = () => {
  const [activeTab, setActiveTab] = useState('revenue')

  const revenueData = [
    { date: '2024-03-01', type: 'B2B', ordersCount: '12', commissionEarned: '₹8,45,000', netRevenue: '₹8,45,000' },
    { date: '2024-03-02', type: 'B2C', ordersCount: '45', commissionEarned: '₹54,000', netRevenue: '₹54,000' },
    { date: '2024-03-03', type: 'B2B', ordersCount: '8', commissionEarned: '₹5,20,000', netRevenue: '₹5,20,000' },
    { date: '2024-03-04', type: 'B2C', ordersCount: '38', commissionEarned: '₹45,600', netRevenue: '₹45,600' },
  ]

  const payoutData = [
    { vendor: 'TechStore India', type: 'B2B', amount: '₹42,77,500', status: 'Pending', dueDate: '2024-04-05' },
    { vendor: 'Fashion Hub Ltd', type: 'B2C', amount: '₹3,960', status: 'Paid', dueDate: '2024-03-15' },
    { vendor: 'ElectroWorld', type: 'B2B', amount: '₹40,50,000', status: 'Pending', dueDate: '2024-04-05' },
  ]

  const transactions = [
    { id: 'TXN-10001', type: 'Commission', order: 'ORD-2401', amount: '₹5,00,000', status: 'Success', date: '2024-03-01' },
    { id: 'TXN-10002', type: 'Payout', vendor: 'Fashion Hub Ltd', amount: '₹3,960', status: 'Success', date: '2024-03-15' },
    { id: 'TXN-10003', type: 'Commission', order: 'ORD-2403', amount: '₹4,50,000', status: 'Pending', date: '2024-03-12' },
  ]

  const creditLedger = [
    { customer: 'ABC Corporation', creditLimit: '₹50,00,000', used: '₹0', available: '₹50,00,000', lastUpdated: '2024-03-05' },
    { customer: 'XYZ Industries Ltd', creditLimit: '₹75,00,000', used: '₹45,00,000', available: '₹30,00,000', lastUpdated: '2024-03-12' },
  ]

  const tabs = [
    { id: 'revenue', label: 'Platform Revenue' },
    { id: 'payouts', label: 'Vendor Payouts' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'credit', label: 'Credit Ledger (B2B)' },
  ]

  const revenueColumns = [
    { key: 'date', title: 'Date', render: (item: any) => <span className="text-sm text-gray-900">{item.date}</span> },
    { key: 'type', title: 'Order Type', render: (item: any) => <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.type === 'B2B' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>{item.type}</span> },
    { key: 'ordersCount', title: 'Orders Count', render: (item: any) => <span className="text-sm text-gray-700">{item.ordersCount}</span> },
    { key: 'commissionEarned', title: 'Commission Earned', render: (item: any) => <span className="text-sm font-semibold text-green-600">{item.commissionEarned}</span> },
    { key: 'netRevenue', title: 'Net Revenue', render: (item: any) => <span className="text-sm font-bold text-gray-900">{item.netRevenue}</span> },
  ]

  const payoutColumns = [
    { key: 'vendor', title: 'Vendor', render: (item: any) => <span className="text-sm font-medium text-gray-900">{item.vendor}</span> },
    { key: 'type', title: 'Order Type', render: (item: any) => <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.type === 'B2B' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>{item.type}</span> },
    { key: 'amount', title: 'Amount', render: (item: any) => <span className="text-sm font-semibold text-gray-900">{item.amount}</span> },
    { key: 'status', title: 'Status', render: (item: any) => <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>{item.status}</span> },
    { key: 'dueDate', title: 'Due Date', render: (item: any) => <span className="text-sm text-gray-500">{item.dueDate}</span> },
    { key: 'action', title: 'Action', render: () => <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">Process</button> },
  ]

  const transactionColumns = [
    { key: 'id', title: 'Transaction ID', render: (item: any) => <span className="text-sm font-medium text-primary-600">{item.id}</span> },
    { key: 'type', title: 'Type', render: (item: any) => <span className="text-sm text-gray-700">{item.type}</span> },
    { key: 'reference', title: 'Reference', render: (item: any) => <span className="text-sm text-gray-700">{item.order || item.vendor}</span> },
    { key: 'amount', title: 'Amount', render: (item: any) => <span className="text-sm font-semibold text-gray-900">{item.amount}</span> },
    { key: 'status', title: 'Status', render: (item: any) => <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === 'Success' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>{item.status}</span> },
    { key: 'date', title: 'Date', render: (item: any) => <span className="text-sm text-gray-500">{item.date}</span> },
  ]

  const creditColumns = [
    { key: 'customer', title: 'Customer', render: (item: any) => <span className="text-sm font-medium text-gray-900">{item.customer}</span> },
    { key: 'creditLimit', title: 'Credit Limit', render: (item: any) => <span className="text-sm font-semibold text-gray-900">{item.creditLimit}</span> },
    { key: 'used', title: 'Used', render: (item: any) => <span className="text-sm text-red-600">{item.used}</span> },
    { key: 'available', title: 'Available', render: (item: any) => <span className="text-sm font-semibold text-green-600">{item.available}</span> },
    { key: 'lastUpdated', title: 'Last Updated', render: (item: any) => <span className="text-sm text-gray-500">{item.lastUpdated}</span> },
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Finance</h1>
        <p className="text-gray-600">Manage platform finances and payouts</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Revenue</p>
              <p className="text-3xl font-bold text-gray-900">₹19,10,200</p>
              <p className="text-sm text-green-600 font-semibold mt-2">+15.3% this month</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">B2B Revenue</p>
              <p className="text-3xl font-bold text-gray-900">₹13,65,000</p>
              <p className="text-sm text-gray-600 font-medium mt-2">71.5% of total</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">B2C Revenue</p>
              <p className="text-3xl font-bold text-gray-900">₹5,45,200</p>
              <p className="text-sm text-gray-600 font-medium mt-2">28.5% of total</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Pending Payouts</p>
              <p className="text-3xl font-bold text-gray-900">₹83,27,500</p>
              <p className="text-sm text-amber-600 font-medium mt-2">Due on 5th April</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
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
          {activeTab === 'revenue' && <DataGrid columns={revenueColumns} data={revenueData} showPagination={true} />}
          {activeTab === 'payouts' && <DataGrid columns={payoutColumns} data={payoutData} showPagination={true} />}
          {activeTab === 'transactions' && <DataGrid columns={transactionColumns} data={transactions} showPagination={true} />}
          {activeTab === 'credit' && <DataGrid columns={creditColumns} data={creditLedger} showPagination={true} />}
        </div>
      </div>
    </div>
  )
}

export default Finance
