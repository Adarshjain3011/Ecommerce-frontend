// const MyProducts = () => {
//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-gray-900">My Products</h1>
//     </div>
//   )
// }

// export default MyProducts

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DataGrid } from '@ecom-b2b/ui'
import type { Product } from '@ecom-b2b/types'

// Mock data for demonstration
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones Premium',
    description: 'Premium quality wireless headphones with active noise cancellation',
    price: 2999,
    b2bPrice: 2499,
    moq: 10,
    sku: 'WBH-001',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'],
    stock: 150,
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-02-06',
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    description: 'Advanced smartwatch with health tracking features',
    price: 4999,
    b2bPrice: 4299,
    moq: 5,
    sku: 'SWP-002',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'],
    stock: 0,
    status: 'out_of_stock',
    createdAt: '2024-01-20',
    updatedAt: '2024-02-05',
  },
  {
    id: '3',
    name: 'Laptop Stand Aluminum',
    description: 'Ergonomic aluminum laptop stand for better posture',
    price: 1499,
    b2bPrice: 1199,
    moq: 20,
    sku: 'LSA-003',
    categoryId: 'accessories',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80'],
    stock: 250,
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-06',
  },
  {
    id: '4',
    name: 'USB-C Hub 7-in-1',
    description: 'Multi-port USB-C hub with HDMI and card reader',
    price: 1999,
    b2bPrice: 1699,
    moq: 15,
    sku: 'UCH-004',
    categoryId: 'accessories',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800&q=80'],
    stock: 85,
    status: 'active',
    createdAt: '2024-02-03',
    updatedAt: '2024-02-06',
  },
  {
    id: '5',
    name: 'Mechanical Keyboard RGB',
    description: 'Gaming mechanical keyboard with RGB lighting',
    price: 3499,
    b2bPrice: 2999,
    moq: 10,
    sku: 'MKR-005',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80'],
    stock: 45,
    status: 'inactive',
    createdAt: '2024-01-25',
    updatedAt: '2024-02-04',
  },
]

const MyProducts = () => {
  const [products] = useState<Product[]>(mockProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'out_of_stock'>('all')
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // Statistics
  const stats = {
    total: products.length,
    active: products.filter(p => p.status === 'active').length,
    outOfStock: products.filter(p => p.status === 'out_of_stock').length,
    inactive: products.filter(p => p.status === 'inactive').length,
  }

  const handleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([])
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id))
    }
  }

  const handleSelectProduct = (id: string) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    )
  }

  const getStatusBadge = (status: string) => {
    const badges = {
      active: 'bg-green-100 text-green-800 border-green-200',
      inactive: 'bg-gray-100 text-gray-800 border-gray-200',
      out_of_stock: 'bg-red-100 text-red-800 border-red-200',
    }
    const labels = {
      active: 'Active',
      inactive: 'Draft',
      out_of_stock: 'Out of Stock',
    }
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${badges[status as keyof typeof badges]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    )
  }

  // Define columns for DataGrid
  const columns = [
    {
      key: 'select',
      title: (
        <input
          type="checkbox"
          checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
          onChange={handleSelectAll}
          className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
        />
      ) as any,
      render: (product: Product) => (
        <input
          type="checkbox"
          checked={selectedProducts.includes(product.id)}
          onChange={() => handleSelectProduct(product.id)}
          className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
        />
      ),
      cellClassName: 'px-6 py-4 w-12',
      headerClassName: 'px-6 py-4 text-left w-12',
    },
    {
      key: 'product',
      title: 'Product',
      render: (product: Product) => (
        <div className="flex items-center gap-4">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-16 h-16 rounded-lg object-cover border border-gray-200"
          />
          <div>
            <p className="font-semibold text-gray-900">{product.name}</p>
            <p className="text-sm text-gray-500 line-clamp-1">{product.description}</p>
          </div>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'sku',
      title: 'SKU',
      render: (product: Product) => (
        <span className="font-mono text-sm text-gray-700">{product.sku}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'price',
      title: 'Price',
      render: (product: Product) => (
        <span className="font-semibold text-gray-900">₹{product.price.toLocaleString()}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'b2bPrice',
      title: 'B2B Price',
      render: (product: Product) => (
        <div>
          <span className="font-semibold text-primary-600">₹{product.b2bPrice?.toLocaleString()}</span>
          {product.moq && (
            <p className="text-xs text-gray-500 mt-1">MOQ: {product.moq}</p>
          )}
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'stock',
      title: 'Stock',
      render: (product: Product) => (
        <div>
          <span className={`font-semibold ${product.stock === 0 ? 'text-red-600' : product.stock < 50 ? 'text-orange-600' : 'text-green-600'}`}>
            {product.stock}
          </span>
          {product.stock < 50 && product.stock > 0 && (
            <p className="text-xs text-orange-600 mt-1">Low stock</p>
          )}
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'status',
      title: 'Status',
      render: (product: Product) => getStatusBadge(product.status),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (_product: Product) => (
        <div className="flex items-center gap-2">
          <button
            title="View"
            className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button
            title="Edit"
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            title="Duplicate"
            className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button
            title="Delete"
            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Products</h1>
          <p className="text-gray-600">Manage your product inventory and listings</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Products</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Active</p>
                <p className="text-3xl font-bold text-green-600">{stats.active}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Out of Stock</p>
                <p className="text-3xl font-bold text-red-600">{stats.outOfStock}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Draft</p>
                <p className="text-3xl font-bold text-gray-600">{stats.inactive}</p>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 w-full lg:max-w-md">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search products by name or SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Draft</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>

              <button className="px-4 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export
              </button>

              <Link
                to="/products/add"
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Product
              </Link>
            </div>
          </div>

          {selectedProducts.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {selectedProducts.length} product{selectedProducts.length > 1 ? 's' : ''} selected
                </span>
                <div className="flex gap-2">
                  <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                    Bulk Edit
                  </button>
                  <button className="px-4 py-2 text-sm border border-red-300 rounded-lg font-medium text-red-700 hover:bg-red-50 transition-colors">
                    Delete Selected
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Products Table */}
        <DataGrid
          columns={columns}
          data={filteredProducts}
          showPagination={true}
          currentPage={1}
          totalPages={1}
          itemsPerPage={filteredProducts.length}
          totalItems={filteredProducts.length}
          emptyMessage="No products found"
          emptyDescription="Try adjusting your search or filters"
          emptyIcon={
            <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          }
          onClearFilters={() => {
            setSearchQuery('')
            setStatusFilter('all')
          }}
          className="bg-white rounded-xl shadow-sm"
        />
      </div>
    </div>
  )
}

export default MyProducts