import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataGrid, Button, TextField, SelectBox } from '@ecom-b2b/ui'

const CustomerList = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const customers = [
    { id: 'CUS-001', type: 'B2B', companyName: 'ABC Corporation', gst: '29ABCDE1234F1Z5', email: 'purchase@abc.com', creditLimit: '₹50,00,000', status: 'Active', createdDate: '2024-01-10' },
    { id: 'CUS-002', type: 'B2C', companyName: 'Amit Patel', gst: '-', email: 'amit.patel@gmail.com', creditLimit: '-', status: 'Active', createdDate: '2024-02-15' },
    { id: 'CUS-003', type: 'B2B', companyName: 'XYZ Industries Ltd', gst: '27XYZAB5678G2Y6', email: 'procurement@xyz.com', creditLimit: '₹75,00,000', status: 'Active', createdDate: '2024-02-20' },
    { id: 'CUS-004', type: 'B2C', companyName: 'Priya Sharma', gst: '-', email: 'priya.s@yahoo.com', creditLimit: '-', status: 'Active', createdDate: '2024-03-01' },
  ]

  const getTypeBadge = (type: string) => {
    return type === 'B2B'
      ? 'bg-purple-100 text-purple-800'
      : 'bg-blue-100 text-blue-800'
  }

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      Active: 'bg-green-100 text-green-800',
      Inactive: 'bg-gray-100 text-gray-800',
      Suspended: 'bg-red-100 text-red-800',
    }
    return colors[status] || colors.Inactive
  }

  const columns = [
    {
      key: 'id',
      title: 'Customer ID',
      render: (customer: any) => (
        <span className="text-sm font-medium text-primary-600">{customer.id}</span>
      ),
    },
    {
      key: 'type',
      title: 'Type',
      render: (customer: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeBadge(customer.type)}`}>
          {customer.type}
        </span>
      ),
    },
    {
      key: 'companyName',
      title: 'Company/Name',
      render: (customer: any) => (
        <span className="text-sm font-medium text-gray-900">{customer.companyName}</span>
      ),
    },
    {
      key: 'gst',
      title: 'GST',
      render: (customer: any) => (
        <span className="text-sm text-gray-700">{customer.gst}</span>
      ),
    },
    {
      key: 'email',
      title: 'Email',
      render: (customer: any) => (
        <span className="text-sm text-gray-700">{customer.email}</span>
      ),
    },
    {
      key: 'creditLimit',
      title: 'Credit Limit',
      render: (customer: any) => (
        <span className="text-sm font-medium text-gray-900">{customer.creditLimit}</span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (customer: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(customer.status)}`}>
          {customer.status}
        </span>
      ),
    },
    {
      key: 'createdDate',
      title: 'Created Date',
      render: (customer: any) => (
        <span className="text-sm text-gray-500">{customer.createdDate}</span>
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (customer: any) => (
        <button
          onClick={() => navigate(`/customers/${customer.id}`)}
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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Customers</h1>
        <p className="text-gray-600">Manage B2B and B2C customers</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Search"
            type="text"
            placeholder="Search by name, email, GST..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SelectBox
            label="Customer Type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Types' },
              { value: 'b2b', label: 'B2B' },
              { value: 'b2c', label: 'B2C' },
            ]}
          />
          <div className="flex items-end">
            <Button variant="primary" className="w-full">
              Add New Customer
            </Button>
          </div>
        </div>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <DataGrid
          columns={columns}
          data={customers}
          showPagination={true}
        />
      </div>
    </div>
  )
}

export default CustomerList
