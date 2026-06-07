import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataGrid, Button, TextField, SelectBox } from '@ecom-b2b/ui'

const DisputeList = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const disputes = [
    { id: 'DSP-001', type: 'Order', orderType: 'B2B', buyer: 'ABC Corporation', vendor: 'TechStore India', status: 'Open', date: '2024-03-15' },
    { id: 'DSP-002', type: 'RFQ', orderType: 'B2B', buyer: 'XYZ Industries', vendor: 'ElectroWorld', status: 'Under Review', date: '2024-03-12' },
    { id: 'DSP-003', type: 'Order', orderType: 'B2C', buyer: 'Amit Patel', vendor: 'Fashion Hub Ltd', status: 'Resolved', date: '2024-03-10' },
    { id: 'DSP-004', type: 'Order', orderType: 'B2B', buyer: 'Global Trading', vendor: 'Home Decor Plus', status: 'Closed', date: '2024-03-08' },
  ]

  const getTypeBadge = (type: string) => {
    return type === 'B2B'
      ? 'bg-purple-100 text-purple-800'
      : 'bg-blue-100 text-blue-800'
  }

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      Open: 'bg-amber-100 text-amber-800',
      'Under Review': 'bg-blue-100 text-blue-800',
      Resolved: 'bg-green-100 text-green-800',
      Closed: 'bg-gray-100 text-gray-800',
    }
    return `px-3 py-1 rounded-full text-xs font-semibold ${colors[status] || 'bg-gray-100 text-gray-800'}`
  }

  const columns = [
    {
      key: 'id',
      title: 'Dispute ID',
      render: (dispute: any) => (
        <span className="text-sm font-medium text-primary-600">{dispute.id}</span>
      ),
    },
    {
      key: 'type',
      title: 'Type',
      render: (dispute: any) => (
        <span className="text-sm text-gray-700">{dispute.type}</span>
      ),
    },
    {
      key: 'orderType',
      title: 'Order Type',
      render: (dispute: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeBadge(dispute.orderType)}`}>
          {dispute.orderType}
        </span>
      ),
    },
    {
      key: 'buyer',
      title: 'Buyer',
      render: (dispute: any) => (
        <span className="text-sm text-gray-900">{dispute.buyer}</span>
      ),
    },
    {
      key: 'vendor',
      title: 'Vendor',
      render: (dispute: any) => (
        <span className="text-sm text-gray-700">{dispute.vendor}</span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (dispute: any) => (
        <span className={getStatusBadge(dispute.status)}>
          {dispute.status}
        </span>
      ),
    },
    {
      key: 'date',
      title: 'Date',
      render: (dispute: any) => (
        <span className="text-sm text-gray-500">{dispute.date}</span>
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (dispute: any) => (
        <button
          onClick={() => navigate(`/disputes/${dispute.id}`)}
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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Disputes</h1>
        <p className="text-gray-600">Manage customer and vendor disputes</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Search"
            type="text"
            placeholder="Search by ID, buyer, vendor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SelectBox
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'open', label: 'Open' },
              { value: 'review', label: 'Under Review' },
              { value: 'resolved', label: 'Resolved' },
              { value: 'closed', label: 'Closed' },
            ]}
          />
          <div className="flex items-end">
            <Button variant="primary" className="w-full">
              Export Disputes
            </Button>
          </div>
        </div>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <DataGrid
          columns={columns}
          data={disputes}
          showPagination={true}
        />
      </div>
    </div>
  )
}

export default DisputeList
