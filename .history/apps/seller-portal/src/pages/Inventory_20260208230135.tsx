import { useState } from 'react'
import { DataGrid } from '@ecom-b2b/ui'
import type { Product } from '@ecom-b2b/types'

interface InventoryItem extends Product {
  warehouseLocation: string
  reorderLevel: number
  reorderQuantity: number
  lastRestocked: string
}

// Mock inventory data
const mockInventory: InventoryItem[] = [
  {
    id: 'prod-1',
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 2499,
    b2bPrice: 1999,
    moq: 5,
    sku: 'WBH-001',
    categoryId: 'cat-1',
    sellerId: 'seller-1',
    images: [],
    stock: 150,
    status: 'active',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-02-08T10:00:00Z',
    warehouseLocation: 'A-12-05',
    reorderLevel: 50,
    reorderQuantity: 100,
    lastRestocked: '2025-02-01',
  },
  {
    id: 'prod-2',
    name: 'USB-C Charging Cable',
    description: 'Durable 2M USB-C charging cable',
    price: 399,
    b2bPrice: 299,
    moq: 10,
    sku: 'USB-C-002',
    categoryId: 'cat-1',
    sellerId: 'seller-1',
    images: [],
    stock: 8,
    status: 'active',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-02-08T10:00:00Z',
    warehouseLocation: 'B-05-03',
    reorderLevel: 20,
    reorderQuantity: 100,
    lastRestocked: '2025-02-02',
  },
  {
    id: 'prod-3',
    name: 'Screen Protector Set',
    description: 'Pack of 5 tempered glass screen protectors',
    price: 299,
    b2bPrice: 199,
    moq: 20,
    sku: 'SP-SET-003',
    categoryId: 'cat-2',
    sellerId: 'seller-1',
    images: [],
    stock: 0,
    status: 'active',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-02-08T10:00:00Z',
    warehouseLocation: 'C-08-10',
    reorderLevel: 30,
    reorderQuantity: 150,
    lastRestocked: '2025-01-25',
  },
  {
    id: 'prod-4',
    name: 'Phone Case - Premium',
    description: 'Leather phone case with card slots',
    price: 899,
    b2bPrice: 699,
    moq: 5,
    sku: 'PC-PREM-004',
    categoryId: 'cat-2',
    sellerId: 'seller-1',
    images: [],
    stock: 75,
    status: 'active',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-02-08T10:00:00Z',
    warehouseLocation: 'A-15-08',
    reorderLevel: 40,
    reorderQuantity: 80,
    lastRestocked: '2025-02-05',
  },
  {
    id: 'prod-5',
    name: 'Portable Power Bank',
    description: '20000mAh fast charging power bank',
    price: 1499,
    b2bPrice: 1199,
    moq: 3,
    sku: 'PPB-20K-005',
    categoryId: 'cat-1',
    sellerId: 'seller-1',
    images: [],
    stock: 35,
    status: 'active',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-02-08T10:00:00Z',
    warehouseLocation: 'B-10-06',
    reorderLevel: 25,
    reorderQuantity: 75,
    lastRestocked: '2025-02-03',
  },
]

const Inventory = () => {
  const [inventory] = useState<InventoryItem[]>(mockInventory)
  const [searchQuery, setSearchQuery] = useState('')
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all')
  const [selectedItems, setSelectedItems] = useState<string[]>([])

  const filteredInventory = inventory.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase())

    if (stockFilter === 'low') {
      return matchesSearch && item.stock > 0 && item.stock <= item.reorderLevel
    } else if (stockFilter === 'out') {
      return matchesSearch && item.stock === 0
    }
    return matchesSearch
  })

  const stats = {
    total: inventory.length,
    lowStock: inventory.filter(i => i.stock > 0 && i.stock <= i.reorderLevel).length,
    outOfStock: inventory.filter(i => i.stock === 0).length,
    totalValue: inventory.reduce((sum, item) => sum + item.stock * (item.b2bPrice ?? 0), 0),
  }

  const getStockColor = (stock: number, reorderLevel: number) => {
    if (stock === 0) return 'text-red-600'
    if (stock <= reorderLevel) return 'text-orange-600'
    return 'text-green-600'
  }

  const getStockStatus = (stock: number, reorderLevel: number) => {
    if (stock === 0) return 'Out of Stock'
    if (stock <= reorderLevel) return 'Low Stock'
    return 'In Stock'
  }

  const columns = [
    {
      key: 'select',
      title: '',
      render: (item: InventoryItem) => (
        <input
          type="checkbox"
          checked={selectedItems.includes(item.id)}
          onChange={(e) => {
            if (e.target.checked) {
              setSelectedItems([...selectedItems, item.id])
            } else {
              setSelectedItems(selectedItems.filter(id => id !== item.id))
            }
          }}
          className="w-4 h-4 rounded"
        />
      ),
    },
    {
      key: 'product',
      title: 'Product',
      render: (item: InventoryItem) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-xs font-semibold text-gray-600">IMG</span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{item.name}</p>
            <p className="text-sm text-gray-500">{item.description}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'sku',
      title: 'SKU',
      render: (item: InventoryItem) => <span className="text-gray-900">{item.sku}</span>,
    },
    {
      key: 'warehouse',
      title: 'Warehouse Location',
      render: (item: InventoryItem) => <span className="text-gray-900">{item.warehouseLocation}</span>,
    },
    {
      key: 'stock',
      title: 'Current Stock',
      render: (item: InventoryItem) => (
        <span className={`font-semibold ${getStockColor(item.stock, item.reorderLevel)}`}>
          {item.stock}
        </span>
      ),
    },
    {
      key: 'reorderLevel',
      title: 'Reorder Level',
      render: (item: InventoryItem) => <span className="text-gray-900">{item.reorderLevel}</span>,
    },
    {
      key: 'status',
      title: 'Status',
      render: (item: InventoryItem) => (
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
            item.stock === 0
              ? 'bg-red-100 text-red-700'
              : item.stock <= item.reorderLevel
                ? 'bg-orange-100 text-orange-700'
                : 'bg-green-100 text-green-700'
          }`}
        >
          {getStockStatus(item.stock, item.reorderLevel)}
        </span>
      ),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (_item: InventoryItem) => (
        <div className="flex gap-2">
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Adjust</button>
          <button className="text-green-600 hover:text-green-700 text-sm font-medium">Reorder</button>
          <button className="text-gray-600 hover:text-gray-700 text-sm font-medium">History</button>
        </div>
      ),
    },
  ]

  return (
    <div className="bg-gray-50 min-h-screen p-6 lg:p-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Inventory Management</h1>
        <p className="text-lg text-gray-600">Track and manage your product inventory levels across all warehouses</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-600 text-sm font-semibold uppercase tracking-wider">Total Items</p>
            <div className="bg-blue-100 p-3 rounded-lg">
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
                <path d="M3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z" />
                <path d="M14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          <p className="text-sm text-gray-500 mt-2">Total products in inventory</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-600 text-sm font-semibold uppercase tracking-wider">Low Stock</p>
            <div className="bg-orange-100 p-3 rounded-lg">
              <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-orange-600">{stats.lowStock}</p>
          <p className="text-sm text-gray-500 mt-2">Below reorder level</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-600 text-sm font-semibold uppercase tracking-wider">Out of Stock</p>
            <div className="bg-red-100 p-3 rounded-lg">
              <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 2.523a6 6 0 008.367 12.367z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M14.834 7.757a1 1 0 00-1.414-1.414L10 10.586 6.586 7.172a1 1 0 10-1.414 1.414L8.586 12l-3.414 3.414a1 1 0 101.414 1.414L10 13.414l3.414 3.414a1 1 0 001.414-1.414L11.414 12l3.42-3.243z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-red-600">{stats.outOfStock}</p>
          <p className="text-sm text-gray-500 mt-2">Need immediate reorder</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-600 text-sm font-semibold uppercase tracking-wider">Total Value</p>
            <div className="bg-green-100 p-3 rounded-lg">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8.16 5a.75.75 0 00-.712 1.05l1.952 3.9H3.712a.75.75 0 000 1.5h4.952l-1.952 3.9A.75.75 0 008.16 17a.75.75 0 00.712-1.05l-1.952-3.9h4.952a.75.75 0 000-1.5h-4.952l1.952-3.9A.75.75 0 008.16 5z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">₹{(stats.totalValue / 100000).toFixed(1)}L</p>
          <p className="text-sm text-gray-500 mt-2">At B2B pricing</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
          <div className="flex-1 w-full lg:w-auto">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search by product name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="w-full lg:w-auto">
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter</label>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value as 'all' | 'low' | 'out')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="all">All Items</option>
              <option value="low">Low Stock</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>
          <div className="flex gap-3 w-full lg:w-auto">
            <button className="flex-1 lg:flex-none px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors">
              Reorder
            </button>
            <button className="flex-1 lg:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors">
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Bulk Selection Info */}
      {selectedItems.length > 0 && (
        <div className="bg-blue-50 border border-blue-300 rounded-lg p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-blue-900 font-semibold">{selectedItems.length} item(s) selected</p>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors">
              Adjust Stock
            </button>
            <button className="flex-1 sm:flex-none px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium transition-colors">
              Purchase Order
            </button>
          </div>
        </div>
      )}

      {/* DataGrid */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <DataGrid columns={columns} data={filteredInventory} />
      </div>
    </div>
  )
}

export default Inventory
