import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataGrid, Button, Input, SelectBox } from '@ecom-b2b/ui'

const VendorList = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const vendors = [
    { id: 'VEN-001', companyName: 'TechStore India', gst: '29ABCDE1234F1Z5', email: 'contact@techstore.com', subscriptionPlan: 'Premium', commission: '8%', status: 'Active', createdDate: '2024-01-15' },
    { id: 'VEN-002', companyName: 'Fashion Hub Ltd', gst: '27XYZAB5678G2Y6', email: 'info@fashionhub.com', subscriptionPlan: 'Basic', commission: '12%', status: 'Active', createdDate: '2024-02-10' },
    { id: 'VEN-003', companyName: 'ElectroWorld', gst: '19PQRST9012H3X7', email: 'sales@electroworld.com', subscriptionPlan: 'Gold', commission: '10%', status: 'Pending', createdDate: '2024-03-05' },
    { id: 'VEN-004', companyName: 'Home Decor Plus', gst: '29LMNOP3456I4W8', email: 'contact@homedecor.com', subscriptionPlan: 'Premium', commission: '9%', status: 'Active', createdDate: '2024-01-20' },
  ]

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      Active: 'bg-green-100 text-green-800',
      Pending: 'bg-amber-100 text-amber-800',
      Inactive: 'bg-gray-100 text-gray-800',
      Suspended: 'bg-red-100 text-red-800',
    }
    return `px-3 py-1 rounded-full text-xs font-semibold ${colors[status] || colors.Inactive}`
  }

  const columns = [
    {
      key: 'id',
      title: 'Vendor ID',
      render: (vendor: any) => (
        <span className="text-sm font-medium text-primary-600">{vendor.id}</span>
      ),
    },
    {
      key: 'companyName',
      title: 'Company Name',
      render: (vendor: any) => (
        <span className="text-sm font-medium text-gray-900">{vendor.companyName}</span>
      ),
    },
    {
      key: 'gst',
      title: 'GST',
      render: (vendor: any) => (
        <span className="text-sm text-gray-700">{vendor.gst}</span>
      ),
    },
    {
      key: 'email',
      title: 'Email',
      render: (vendor: any) => (
        <span className="text-sm text-gray-700">{vendor.email}</span>
      ),
    },
    {
      key: 'subscriptionPlan',
      title: 'Subscription Plan',
      render: (vendor: any) => (
        <span className="text-sm text-gray-700">{vendor.subscriptionPlan}</span>
      ),
    },
    {
      key: 'commission',
      title: 'Commission %',
      render: (vendor: any) => (
        <span className="text-sm font-medium text-gray-900">{vendor.commission}</span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (vendor: any) => (
        <span className={getStatusBadge(vendor.status)}>
          {vendor.status}
        </span>
      ),
    },
    {
      key: 'createdDate',
      title: 'Created Date',
      render: (vendor: any) => (
        <span className="text-sm text-gray-500">{vendor.createdDate}</span>
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (vendor: any) => (
        <button
          onClick={() => navigate(`/vendors/${vendor.id}`)}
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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Vendors</h1>
        <p className="text-gray-600">Manage all vendors and their details</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          {/* Floating Label Search Input */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder=" "
              className="peer w-full px-3 pt-6 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <label
              htmlFor="search"
              className="absolute left-3 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary-600"
            >
              Search by name, email, GST...
            </label>
          </div>

          <div className="w-full sm:w-64">
            <SelectBox
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'active', label: 'Active' },
                { value: 'pending', label: 'Pending' },
                { value: 'inactive', label: 'Inactive' },
                { value: 'suspended', label: 'Suspended' },
              ]}
            />
          </div>

          <Button variant="primary" className="w-full sm:w-auto whitespace-nowrap px-6">
            Add New Vendor
          </Button>
        </div>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <DataGrid
          columns={columns}
          data={vendors}
          showPagination={true}
        />
      </div>
    </div>
  )
}

export default VendorList
