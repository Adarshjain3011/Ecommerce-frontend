import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataGrid, Button, SelectBox } from '@ecom-b2b/ui'

const RFQList = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const rfqs = [
    { id: 'RFQ-101', buyerCompany: 'ABC Corporation', product: 'Laptops (Bulk Order)', quantity: '50 units', assignedVendors: '3 vendors', status: 'Quoted', createdDate: '2024-02-25' },
    { id: 'RFQ-102', buyerCompany: 'XYZ Industries Ltd', product: 'Office Furniture Set', quantity: '200 pieces', assignedVendors: '2 vendors', status: 'Pending', createdDate: '2024-03-10' },
    { id: 'RFQ-103', buyerCompany: 'Global Trading Co', product: 'Industrial Equipment', quantity: '10 units', assignedVendors: '4 vendors', status: 'Negotiation', createdDate: '2024-03-12' },
    { id: 'RFQ-104', buyerCompany: 'ABC Corporation', product: 'Printers & Scanners', quantity: '25 units', assignedVendors: '2 vendors', status: 'Accepted', createdDate: '2024-03-01' },
  ]

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      Pending: 'bg-amber-100 text-amber-800',
      Quoted: 'bg-blue-100 text-blue-800',
      Negotiation: 'bg-purple-100 text-purple-800',
      Accepted: 'bg-green-100 text-green-800',
      Rejected: 'bg-red-100 text-red-800',
      Expired: 'bg-gray-100 text-gray-800',
    }
    return `px-3 py-1 rounded-full text-xs font-semibold ${colors[status] || colors.Pending}`
  }

  const columns = [
    {
      key: 'id',
      title: 'RFQ ID',
      render: (rfq: any) => (
        <span className="text-sm font-medium text-primary-600">{rfq.id}</span>
      ),
    },
    {
      key: 'buyerCompany',
      title: 'Buyer Company',
      render: (rfq: any) => (
        <span className="text-sm font-medium text-gray-900">{rfq.buyerCompany}</span>
      ),
    },
    {
      key: 'product',
      title: 'Product',
      render: (rfq: any) => (
        <span className="text-sm text-gray-700">{rfq.product}</span>
      ),
    },
    {
      key: 'quantity',
      title: 'Quantity',
      render: (rfq: any) => (
        <span className="text-sm text-gray-700">{rfq.quantity}</span>
      ),
    },
    {
      key: 'assignedVendors',
      title: 'Assigned Vendors',
      render: (rfq: any) => (
        <span className="text-sm text-gray-700">{rfq.assignedVendors}</span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (rfq: any) => (
        <span className={getStatusBadge(rfq.status)}>
          {rfq.status}
        </span>
      ),
    },
    {
      key: 'createdDate',
      title: 'Created Date',
      render: (rfq: any) => (
        <span className="text-sm text-gray-500">{rfq.createdDate}</span>
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (rfq: any) => (
        <button
          onClick={() => navigate(`/rfqs/${rfq.id}`)}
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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">RFQs (B2B Only)</h1>
        <p className="text-gray-600">Manage Request for Quotations</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-end mb-4 justify-end">
          <Button
            variant="primary"
            className="w-full sm:w-auto"
          >
            Create RFQ
          </Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          {/* Floating Label Search Input */}
          <div className="relative w-full sm:w-65">
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder=" "
              className="peer w-full h-12 px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <label
              htmlFor="search"
              className="absolute left-3 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary-600"
            >
              Search by RFQ ID, company, product...
            </label>
          </div>

          <div className="w-full sm:w-65">
            <SelectBox
              className="w-full h-12 px-3 py-2 border border-gray-300 rounded-lg"
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'pending', label: 'Pending' },
                { value: 'quoted', label: 'Quoted' },
                { value: 'negotiation', label: 'Negotiation' },
                { value: 'accepted', label: 'Accepted' },
                { value: 'rejected', label: 'Rejected' },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <DataGrid
          columns={columns}
          data={rfqs}
          showPagination={true}
        />
      </div>
    </div>
  )
}

export default RFQList
