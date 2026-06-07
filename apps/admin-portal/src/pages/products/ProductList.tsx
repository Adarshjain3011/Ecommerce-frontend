import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataGrid, Button, SelectBox } from '@ecom-b2b/ui'

const ProductList = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [modeFilter, setModeFilter] = useState('all')

  const products = [
    { id: 'PRD-001', name: 'Dell Latitude 5420 Laptop', vendor: 'TechStore India', category: 'Electronics', price: '₹1,20,000', mode: 'Both', approvalStatus: 'Approved', status: 'Active' },
    { id: 'PRD-002', name: 'Designer Kurti Set', vendor: 'Fashion Hub Ltd', category: 'Fashion', price: '₹2,500', mode: 'B2C', approvalStatus: 'Approved', status: 'Active' },
    { id: 'PRD-003', name: 'Office Furniture Set', vendor: 'Home Decor Plus', category: 'Furniture', price: '₹45,000', mode: 'B2B', approvalStatus: 'Pending', status: 'Inactive' },
    { id: 'PRD-004', name: 'Wireless Mouse', vendor: 'TechStore India', category: 'Accessories', price: '₹999', mode: 'Both', approvalStatus: 'Approved', status: 'Active' },
  ]

  const getModeBadge = (mode: string) => {
    const colors: Record<string, string> = {
      'B2B': 'bg-purple-100 text-purple-800',
      'B2C': 'bg-blue-100 text-blue-800',
      'Both': 'bg-green-100 text-green-800',
    }
    return `px-3 py-1 rounded-full text-xs font-semibold ${colors[mode] || 'bg-gray-100 text-gray-800'}`
  }

  const getApprovalBadge = (status: string) => {
    const colors: Record<string, string> = {
      Approved: 'bg-green-100 text-green-800',
      Pending: 'bg-amber-100 text-amber-800',
      Rejected: 'bg-red-100 text-red-800',
    }
    return `px-3 py-1 rounded-full text-xs font-semibold ${colors[status] || 'bg-gray-100 text-gray-800'}`
  }

  const columns = [
    {
      key: 'id',
      title: 'Product ID',
      render: (product: any) => (
        <span className="text-sm font-medium text-primary-600">{product.id}</span>
      ),
    },
    {
      key: 'name',
      title: 'Product Name',
      render: (product: any) => (
        <span className="text-sm font-medium text-gray-900">{product.name}</span>
      ),
    },
    {
      key: 'vendor',
      title: 'Vendor',
      render: (product: any) => (
        <span className="text-sm text-gray-700">{product.vendor}</span>
      ),
    },
    {
      key: 'category',
      title: 'Category',
      render: (product: any) => (
        <span className="text-sm text-gray-700">{product.category}</span>
      ),
    },
    {
      key: 'price',
      title: 'Price',
      render: (product: any) => (
        <span className="text-sm font-medium text-gray-900">{product.price}</span>
      ),
    },
    {
      key: 'mode',
      title: 'Mode',
      render: (product: any) => (
        <span className={getModeBadge(product.mode)}>
          {product.mode}
        </span>
      ),
    },
    {
      key: 'approvalStatus',
      title: 'Approval',
      render: (product: any) => (
        <span className={getApprovalBadge(product.approvalStatus)}>
          {product.approvalStatus}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (product: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${product.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
          {product.status}
        </span>
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (product: any) => (
        <button
          onClick={() => navigate(`/products/${product.id}`)}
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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Products</h1>
        <p className="text-gray-600">Manage products from all vendors</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-end mb-4 justify-end">
          <Button
            variant="primary"
            className="w-full sm:w-auto"
          >
            Export Products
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
              Search by name, vendor, category...
            </label>
          </div>

          <div className="w-full sm:w-65">
            <SelectBox
              className="w-full h-12 px-3 py-2 border border-gray-300 rounded-lg"
              label="Product Mode"
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Modes' },
                { value: 'b2b', label: 'B2B Only' },
                { value: 'b2c', label: 'B2C Only' },
                { value: 'both', label: 'Both' },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <DataGrid
          columns={columns}
          data={products}
          showPagination={true}
        />
      </div>
    </div>
  )
}

export default ProductList
