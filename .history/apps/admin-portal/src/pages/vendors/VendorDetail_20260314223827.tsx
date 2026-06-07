import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { SelectBox, Button, DataGrid, TextField } from '@ecom-b2b/ui'

const VendorDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')

  const [vendor, setVendor] = useState({
    id: 'VEN-001',
    companyName: '',
    gst: '',
    address: '',
    contactPerson: '',
    email: '',
    phone: '',
    status: 'Active',
    subscriptionPlan: 'Premium',
    commission: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setVendor(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>, field: string) => {
    setVendor(prev => ({ ...prev, [field]: e.target.value }))
  }

  const products = [
    { id: 'PRD-001', name: 'Laptop Dell XPS 15', category: 'Electronics', price: '₹1,25,000', stock: '45', status: 'Active' },
    { id: 'PRD-002', name: 'Wireless Mouse', category: 'Accessories', price: '₹999', stock: '200', status: 'Active' },
  ]

  const rfqs = [
    { id: 'RFQ-101', customer: 'ABC Corp', product: 'Laptop Dell XPS 15', quantity: '50', status: 'Quoted', date: '2024-03-10' },
    { id: 'RFQ-102', customer: 'XYZ Ltd', product: 'Wireless Mouse', quantity: '100', status: 'Pending', date: '2024-03-12' },
  ]

  const orders = [
    { id: 'ORD-2401', type: 'B2B', customer: 'ABC Corp', amount: '₹62,50,000', status: 'Delivered', date: '2024-03-01' },
    { id: 'ORD-2402', type: 'B2C', customer: 'Amit Patel', amount: '₹1,25,000', status: 'Shipped', date: '2024-03-05' },
  ]

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'products', label: 'Products' },
    { id: 'rfqs', label: 'RFQs' },
    { id: 'orders', label: 'Orders' },
    { id: 'finance', label: 'Finance Summary' },
  ]

  const productColumns = [
    { key: 'id', title: 'Product ID', render: (item: any) => <span className="text-sm font-medium text-primary-600">{item.id}</span> },
    { key: 'name', title: 'Product Name', render: (item: any) => <span className="text-sm text-gray-900">{item.name}</span> },
    { key: 'category', title: 'Category', render: (item: any) => <span className="text-sm text-gray-700">{item.category}</span> },
    { key: 'price', title: 'Price', render: (item: any) => <span className="text-sm font-medium text-gray-900">{item.price}</span> },
    { key: 'stock', title: 'Stock', render: (item: any) => <span className="text-sm text-gray-700">{item.stock}</span> },
    { key: 'status', title: 'Status', render: (item: any) => <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">{item.status}</span> },
  ]

  const rfqColumns = [
    { key: 'id', title: 'RFQ ID', render: (item: any) => <span className="text-sm font-medium text-primary-600">{item.id}</span> },
    { key: 'customer', title: 'Customer', render: (item: any) => <span className="text-sm text-gray-900">{item.customer}</span> },
    { key: 'product', title: 'Product', render: (item: any) => <span className="text-sm text-gray-700">{item.product}</span> },
    { key: 'quantity', title: 'Quantity', render: (item: any) => <span className="text-sm text-gray-700">{item.quantity}</span> },
    { key: 'status', title: 'Status', render: (item: any) => <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">{item.status}</span> },
    { key: 'date', title: 'Date', render: (item: any) => <span className="text-sm text-gray-500">{item.date}</span> },
  ]

  const orderColumns = [
    { key: 'id', title: 'Order ID', render: (item: any) => <span className="text-sm font-medium text-primary-600">{item.id}</span> },
    { key: 'type', title: 'Type', render: (item: any) => <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">{item.type}</span> },
    { key: 'customer', title: 'Customer', render: (item: any) => <span className="text-sm text-gray-900">{item.customer}</span> },
    { key: 'amount', title: 'Amount', render: (item: any) => <span className="text-sm font-medium text-gray-900">{item.amount}</span> },
    { key: 'status', title: 'Status', render: (item: any) => <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">{item.status}</span> },
    { key: 'date', title: 'Date', render: (item: any) => <span className="text-sm text-gray-500">{item.date}</span> },
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate('/vendors')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium mb-2 inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Vendors
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{vendor.companyName}</h1>
          <p className="text-gray-600">Vendor ID: {id}</p>
        </div>
        <Button variant="primary">Edit Vendor</Button>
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
              {/* Basic Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Company Name */}
                  <div className="relative">
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      value={vendor.companyName}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <label
                      htmlFor="companyName"
                      className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                    >
                      Company Name
                    </label>
                  </div>

                  {/* GST Number */}
                  <div className="relative">
                    <input
                      type="text"
                      id="gst"
                      name="gst"
                      value={vendor.gst}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <label
                      htmlFor="gst"
                      className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                    >
                      GST Number
                    </label>
                  </div>

                  {/* Contact Person */}
                  <div className="relative">
                    <input
                      type="text"
                      id="contactPerson"
                      name="contactPerson"
                      value={vendor.contactPerson}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <label
                      htmlFor="contactPerson"
                      className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                    >
                      Contact Person
                    </label>
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={vendor.email}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <label
                      htmlFor="email"
                      className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                    >
                      Email
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                  {/* Phone */}
                  <div className="relative">
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={vendor.phone}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <label
                      htmlFor="phone"
                      className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                    >
                      Phone
                    </label>
                  </div>

                  {/* Commission */}
                  <div className="relative">
                    <input
                      type="number"
                      id="commission"
                      name="commission"
                      value={vendor.commission}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <label
                      htmlFor="commission"
                      className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                    >
                      Commission (%)
                    </label>
                  </div>

                  {/* Status */}
                  <SelectBox
                    label="Status"
                    value={vendor.status}
                    onChange={(e) => handleSelectChange(e, 'status')}
                    options={[
                      { value: 'Active', label: 'Active' },
                      { value: 'Inactive', label: 'Inactive' },
                      { value: 'Suspended', label: 'Suspended' },
                    ]}
                  />

                  {/* Subscription Plan */}
                  <SelectBox
                    label="Subscription Plan"
                    value={vendor.subscriptionPlan}
                    onChange={(e) => handleSelectChange(e, 'subscriptionPlan')}
                    options={[
                      { value: 'Basic', label: 'Basic' },
                      { value: 'Premium', label: 'Premium' },
                      { value: 'Gold', label: 'Gold' },
                    ]}
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                {/* <h3 className="text-lg font-semibold text-gray-900 mb-4">Address</h3> */}
                <div className="relative">
                  <textarea
                    id="address"
                    name="address"
                    value={vendor.address}
                    onChange={handleInputChange}
                    placeholder=" "
                    rows={3}
                    className="peer w-full px-3 pt-6 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  />
                  <label
                    htmlFor="address"
                    className="absolute left-3 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary-600"
                  >
                    Address
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
                <Button variant="secondary">Cancel</Button>
                <Button variant="primary">Save Changes</Button>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <DataGrid columns={productColumns} data={products} showPagination={true} />
          )}

          {/* RFQs Tab */}
          {activeTab === 'rfqs' && (
            <DataGrid columns={rfqColumns} data={rfqs} showPagination={true} />
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <DataGrid columns={orderColumns} data={orders} showPagination={true} />
          )}

          {/* Finance Tab */}
          {activeTab === 'finance' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                  <h3 className="text-sm font-medium mb-2">Total Revenue</h3>
                  <p className="text-3xl font-bold">₹85,75,000</p>
                  <p className="text-sm mt-2 opacity-90">+18.5% from last month</p>
                </div>
                <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
                  <h3 className="text-sm font-medium mb-2">Commission Paid</h3>
                  <p className="text-3xl font-bold">₹6,86,000</p>
                  <p className="text-sm mt-2 opacity-90">8% of revenue</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                  <h3 className="text-sm font-medium mb-2">Pending Payout</h3>
                  <p className="text-3xl font-bold">₹2,45,000</p>
                  <p className="text-sm mt-2 opacity-90">Due on 5th April</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default VendorDetail
