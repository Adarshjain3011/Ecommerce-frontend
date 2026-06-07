import { useParams, useNavigate } from 'react-router-dom'
import { TextField, DataGrid } from '@ecom-b2b/ui'

const RFQDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const rfq = {
    id: 'RFQ-101',
    buyerCompany: 'ABC Corporation',
    gst: '29ABCDE1234F1Z5',
    contactPerson: 'Suresh Mehta',
    email: 'purchase@abc.com',
    phone: '+91 9123456789',
    productName: 'Dell Latitude Laptops',
    sku: 'DELL-LAT-5420',
    requiredQuantity: '50',
    targetPrice: '₹75,000',
    deliveryDate: '2024-04-15',
    status: 'Quoted',
    createdDate: '2024-02-25',
    message: 'We need 50 laptops for our new office setup. Bulk discount expected.',
  }

  const quotes = [
    { vendor: 'TechStore India', price: '₹72,500', tax: '18%', shipping: '₹5,000', delivery: '15 days', total: '₹42,77,500', status: 'Active', date: '2024-02-26' },
    { vendor: 'ElectroWorld', price: '₹74,000', tax: '18%', shipping: '₹4,000', delivery: '20 days', total: '₹43,72,000', status: 'Active', date: '2024-02-27' },
    { vendor: 'Digital Imports', price: '₹71,000', tax: '18%', shipping: '₹6,000', delivery: '25 days', total: '₹41,89,000', status: 'Rejected', date: '2024-02-26' },
  ]

  const negotiations = [
    { actor: 'TechStore India', type: 'Seller Quote', price: '₹72,500', qty: '50', total: '₹42,77,500', message: 'Best price for bulk order', date: '2024-02-26' },
    { actor: 'ABC Corporation', type: 'Buyer Counter', price: '₹70,000', qty: '50', total: '₹41,30,000', message: 'Can you match this price?', date: '2024-02-27' },
    { actor: 'TechStore India', type: 'Seller Response', price: '₹71,500', qty: '50', total: '₹42,18,500', message: 'Final offer with warranty', date: '2024-02-28' },
  ]

  const quoteColumns = [
    { key: 'vendor', title: 'Vendor', render: (item: any) => <span className="text-sm font-medium text-gray-900">{item.vendor}</span> },
    { key: 'price', title: 'Unit Price', render: (item: any) => <span className="text-sm text-gray-700">{item.price}</span> },
    { key: 'tax', title: 'Tax', render: (item: any) => <span className="text-sm text-gray-700">{item.tax}</span> },
    { key: 'shipping', title: 'Shipping', render: (item: any) => <span className="text-sm text-gray-700">{item.shipping}</span> },
    { key: 'delivery', title: 'Delivery', render: (item: any) => <span className="text-sm text-gray-700">{item.delivery}</span> },
    { key: 'total', title: 'Total Amount', render: (item: any) => <span className="text-sm font-semibold text-gray-900">{item.total}</span> },
    { key: 'status', title: 'Status', render: (item: any) => <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{item.status}</span> },
    { key: 'date', title: 'Date', render: (item: any) => <span className="text-sm text-gray-500">{item.date}</span> },
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate('/rfqs')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium mb-2 inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to RFQs
          </button>
          <h1 className="text-2xl font-bold text-gray-900">RFQ Details</h1>
          <p className="text-gray-600">RFQ ID: {id}</p>
        </div>
        <span className="px-4 py-2 rounded-full text-sm font-semibold bg-blue-100 text-blue-800">
          {rfq.status}
        </span>
      </div>

      {/* RFQ Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">RFQ Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextField label="Buyer Company" type="text" value={rfq.buyerCompany} onChange={() => {}} disabled />
          <TextField label="GST Number" type="text" value={rfq.gst} onChange={() => {}} disabled />
          <TextField label="Contact Person" type="text" value={rfq.contactPerson} onChange={() => {}} disabled />
          <TextField label="Email" type="email" value={rfq.email} onChange={() => {}} disabled />
          <TextField label="Phone" type="text" value={rfq.phone} onChange={() => {}} disabled />
          <TextField label="Created Date" type="text" value={rfq.createdDate} onChange={() => {}} disabled />
        </div>
        <hr className="my-6" />
        <h3 className="text-md font-bold text-gray-900 mb-4">Product Requirements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextField label="Product Name" type="text" value={rfq.productName} onChange={() => {}} disabled />
          <TextField label="SKU" type="text" value={rfq.sku} onChange={() => {}} disabled />
          <TextField label="Required Quantity" type="text" value={rfq.requiredQuantity} onChange={() => {}} disabled />
          <TextField label="Target Price" type="text" value={rfq.targetPrice} onChange={() => {}} disabled />
          <TextField label="Required Delivery Date" type="text" value={rfq.deliveryDate} onChange={() => {}} disabled />
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
          <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{rfq.message}</p>
        </div>
      </div>

      {/* Vendor Quotes */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Vendor Quotes</h2>
        <DataGrid columns={quoteColumns} data={quotes} showPagination={false} />
      </div>

      {/* Negotiation History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Negotiation History</h2>
        <div className="space-y-4">
          {negotiations.map((neg, index) => (
            <div key={index} className="border-l-4 border-primary-500 bg-gray-50 p-4 rounded-r-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span className="font-semibold text-gray-900">{neg.actor}</span>
                  <span className="ml-2 text-sm text-gray-600">• {neg.type}</span>
                </div>
                <span className="text-sm text-gray-500">{neg.date}</span>
              </div>
              <div className="grid grid-cols-4 gap-4 mb-2 text-sm">
                <div>
                  <span className="text-gray-600">Price:</span>
                  <span className="ml-2 font-medium text-gray-900">{neg.price}</span>
                </div>
                <div>
                  <span className="text-gray-600">Qty:</span>
                  <span className="ml-2 font-medium text-gray-900">{neg.qty}</span>
                </div>
                <div>
                  <span className="text-gray-600">Total:</span>
                  <span className="ml-2 font-semibold text-gray-900">{neg.total}</span>
                </div>
              </div>
              <p className="text-sm text-gray-700 italic">{neg.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RFQDetail
