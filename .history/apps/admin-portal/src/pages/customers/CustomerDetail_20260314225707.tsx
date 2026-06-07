import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { TextField, SelectBox, Button, DataGrid } from '@ecom-b2b/ui'

const CustomerDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')

  const customer = {
    id: 'CUS-001',
    type: 'B2B',
    companyName: 'ABC Corporation',
    gst: '29ABCDE1234F1Z5',
    address: '456 Business Avenue, Mumbai, Maharashtra, 400001',
    contactPerson: 'Suresh Mehta',
    email: 'purchase@abc.com',
    phone: '+91 9123456789',
    status: 'Active',
    creditLimit: '5000000',
  }

  const orders = [
    { id: 'ORD-2401', type: 'B2B', vendor: 'TechStore India', amount: '₹62,50,000', status: 'Delivered', date: '2024-03-01' },
    { id: 'ORD-2402', type: 'B2B', vendor: 'Fashion Hub Ltd', amount: '₹12,50,000', status: 'Shipped', date: '2024-03-10' },
  ]

  const rfqs = [
    { id: 'RFQ-101', product: 'Laptops (Bulk)', quantity: '50', vendor: 'TechStore India', status: 'Accepted', date: '2024-02-25' },
    { id: 'RFQ-102', product: 'Office Furniture', quantity: '200', vendor: '-', status: 'Pending', date: '2024-03-15' },
  ]

  const creditHistory = [
    { date: '2024-03-01', type: 'Credit Used', amount: '₹62,50,000', balance: '₹-12,50,000', remarks: 'Order ORD-2401' },
    { date: '2024-03-05', type: 'Payment', amount: '₹62,50,000', balance: '₹50,00,000', remarks: 'Payment received' },
  ]

  const tabs = customer.type === 'B2B'
    ? [
        { id: 'profile', label: 'Profile' },
        { id: 'orders', label: 'Orders' },
        { id: 'rfqs', label: 'RFQs' },
        { id: 'credit', label: 'Credit History' },
      ]
    : [
        { id: 'profile', label: 'Profile' },
        { id: 'orders', label: 'Orders' },
      ]

  const orderColumns = [
    { key: 'id', title: 'Order ID', render: (item: any) => <span className="text-sm font-medium text-primary-600">{item.id}</span> },
    { key: 'type', title: 'Type', render: (item: any) => <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">{item.type}</span> },
    { key: 'vendor', title: 'Vendor', render: (item: any) => <span className="text-sm text-gray-900">{item.vendor}</span> },
    { key: 'amount', title: 'Amount', render: (item: any) => <span className="text-sm font-medium text-gray-900">{item.amount}</span> },
    { key: 'status', title: 'Status', render: (item: any) => <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">{item.status}</span> },
    { key: 'date', title: 'Date', render: (item: any) => <span className="text-sm text-gray-500">{item.date}</span> },
  ]

  const rfqColumns = [
    { key: 'id', title: 'RFQ ID', render: (item: any) => <span className="text-sm font-medium text-primary-600">{item.id}</span> },
    { key: 'product', title: 'Product', render: (item: any) => <span className="text-sm text-gray-900">{item.product}</span> },
    { key: 'quantity', title: 'Quantity', render: (item: any) => <span className="text-sm text-gray-700">{item.quantity}</span> },
    { key: 'vendor', title: 'Vendor', render: (item: any) => <span className="text-sm text-gray-700">{item.vendor}</span> },
    { key: 'status', title: 'Status', render: (item: any) => <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">{item.status}</span> },
    { key: 'date', title: 'Date', render: (item: any) => <span className="text-sm text-gray-500">{item.date}</span> },
  ]

  const creditColumns = [
    { key: 'date', title: 'Date', render: (item: any) => <span className="text-sm text-gray-700">{item.date}</span> },
    { key: 'type', title: 'Type', render: (item: any) => <span className="text-sm font-medium text-gray-900">{item.type}</span> },
    { key: 'amount', title: 'Amount', render: (item: any) => <span className="text-sm font-medium text-gray-900">{item.amount}</span> },
    { key: 'balance', title: 'Balance', render: (item: any) => <span className="text-sm font-semibold text-gray-900">{item.balance}</span> },
    { key: 'remarks', title: 'Remarks', render: (item: any) => <span className="text-sm text-gray-600">{item.remarks}</span> },
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate('/customers')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium mb-2 inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Customers
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{customer.companyName}</h1>
          <p className="text-gray-600">Customer ID: {id} • Type: {customer.type}</p>
        </div>
        <Button variant="primary">Edit Customer</Button>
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
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField label="Company/Name" type="text" value={customer.companyName} onChange={() => {}} />
                {customer.type === 'B2B' && (
                  <>
                    <TextField label="GST Number" type="text" value={customer.gst} onChange={() => {}} />
                    <TextField label="Credit Limit (₹)" type="number" value={customer.creditLimit} onChange={() => {}} />
                  </>
                )}
                <TextField label="Contact Person" type="text" value={customer.contactPerson} onChange={() => {}} />
                <TextField label="Email" type="email" value={customer.email} onChange={() => {}} />
                <TextField label="Phone" type="text" value={customer.phone} onChange={() => {}} />
                <SelectBox
                  label="Status"
                  value={customer.status}
                  onChange={() => {}}
                  options={[
                    { value: 'Active', label: 'Active' },
                    { value: 'Inactive', label: 'Inactive' },
                    { value: 'Suspended', label: 'Suspended' },
                  ]}
                />
              </div>
              <TextField label="Address" type="text" value={customer.address} onChange={() => {}} />
              <div className="flex justify-end space-x-4">
                <Button variant="secondary">Cancel</Button>
                <Button variant="primary">Save Changes</Button>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <DataGrid columns={orderColumns} data={orders} showPagination={true} />
          )}

          {/* RFQs Tab */}
          {activeTab === 'rfqs' && customer.type === 'B2B' && (
            <DataGrid columns={rfqColumns} data={rfqs} showPagination={true} />
          )}

          {/* Credit History Tab */}
          {activeTab === 'credit' && customer.type === 'B2B' && (
            <div>
              <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                  <h3 className="text-sm font-medium mb-2">Credit Limit</h3>
                  <p className="text-3xl font-bold">₹50,00,000</p>
                </div>
                <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
                  <h3 className="text-sm font-medium mb-2">Available Credit</h3>
                  <p className="text-3xl font-bold">₹50,00,000</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                  <h3 className="text-sm font-medium mb-2">Credit Used</h3>
                  <p className="text-3xl font-bold">₹0</p>
                </div>
              </div>
              <DataGrid columns={creditColumns} data={creditHistory} showPagination={true} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CustomerDetail
