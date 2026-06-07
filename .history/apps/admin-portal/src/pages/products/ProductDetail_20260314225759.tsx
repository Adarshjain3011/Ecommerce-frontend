import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Input, SelectBox, Button, TextField, Checkbox } from '@ecom-b2b/ui'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('info')

  const tabs = [
    { id: 'info', label: 'Product Info' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'rfq', label: 'RFQ Settings' },
    { id: 'approval', label: 'Approval' },
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate('/products')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium mb-2 inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Products
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Product Details</h1>
          <p className="text-gray-600">Product ID: {id}</p>
        </div>
        <Button variant="primary">Save Changes</Button>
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
          {activeTab === 'info' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField label="Product Name" type="text" value="Dell Latitude 5420 Laptop" onChange={() => {}} />
                <TextField label="SKU" type="text" value="DELL-LAT-5420" onChange={() => {}} />
                <SelectBox label="Vendor" value="TechStore India" onChange={() => {}} options={[{ value: 'TechStore India', label: 'TechStore India' }]} />
                <SelectBox label="Category" value="Electronics" onChange={() => {}} options={[{ value: 'Electronics', label: 'Electronics' }, { value: 'Laptops', label: 'Laptops' }]} />
                <SelectBox label="Product Mode" value="Both" onChange={() => {}} options={[{ value: 'B2B', label: 'B2B Only' }, { value: 'B2C', label: 'B2C Only' }, { value: 'Both', label: 'Both' }]} />
                <SelectBox label="Status" value="Active" onChange={() => {}} options={[{ value: 'Active', label: 'Active' }, { value: 'Inactive', label: 'Inactive' }]} />
              </div>
              <TextField label="Description" type="text" value="High-performance business laptop with Intel Core i5" onChange={() => {}} />
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField label="B2C Price (₹)" type="number" value="120000" onChange={() => {}} />
                <TextField label="B2B Price (₹)" type="number" value="110000" onChange={() => {}} />
                <TextField label="Bulk Discount (%)" type="number" value="5" onChange={() => {}} />
                <TextField label="Min Bulk Quantity" type="number" value="10" onChange={() => {}} />
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField label="Stock Quantity" type="number" value="45" onChange={() => {}} />
                <TextField label="Low Stock Alert" type="number" value="10" onChange={() => {}} />
                <TextField label="Reorder Level" type="number" value="20" onChange={() => {}} />
              </div>
            </div>
          )}

          {activeTab === 'rfq' && (
            <div className="space-y-4">
              <Checkbox label="Enable for RFQ (B2B)" checked={true} onChange={() => {}} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField label="Min RFQ Quantity" type="number" value="5" onChange={() => {}} />
                <TextField label="Lead Time (days)" type="number" value="7" onChange={() => {}} />
              </div>
            </div>
          )}

          {activeTab === 'approval' && (
            <div className="space-y-6">
              <div className="bg-green-100 border border-green-200 rounded-lg p-6 text-center">
                <svg className="w-16 h-16 mx-auto text-green-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-bold text-green-900 mb-2">Product Approved</h3>
                <p className="text-green-800">This product has been approved and is live on the platform</p>
                <div className="mt-4 space-x-4">
                  <Button variant="secondary">Suspend Product</Button>
                  <Button variant="primary">View on Platform</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
