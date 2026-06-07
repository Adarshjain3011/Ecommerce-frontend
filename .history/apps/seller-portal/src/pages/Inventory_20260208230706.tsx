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
    <div className="space-y-6 p-6 bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
        <p className="text-gray-600 mt-1">Monitor and manage your product inventory across all warehouses</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-blue-600 text-sm font-semibold">Total Items</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
              <p className="text-blue-600 text-xs mt-2">Products in inventory</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m0 0l8 4m-8-4v10l8 4m0-10l8-4m-8 4v10l8-4m0 0l-8-4" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-orange-600 text-sm font-semibold">Low Stock</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.lowStock}</p>
              <p className="text-orange-600 text-xs mt-2">Below reorder level</p>
            </div>
            <div className="bg-orange-500 p-3 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4v2m0 4v2M6.343 3.665c-.915 1.582-1.343 3.601-1.343 5.835 0 8.284 6.716 15 15 15 2.234 0 4.253-.428 6.835-1.343M3.343 3.343l16.314 16.314" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl border border-red-200 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-red-600 text-sm font-semibold">Out of Stock</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.outOfStock}</p>
              <p className="text-red-600 text-xs mt-2">Immediate action needed</p>
            </div>
            <div className="bg-red-500 p-3 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4v2m0 2H8m8 0h-4m-4-4h8m-8 0h-4" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-green-600 text-sm font-semibold">Total Value</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">₹{(stats.totalValue / 100000).toFixed(1)}L</p>
              <p className="text-green-600 text-xs mt-2">At B2B pricing</p>
            </div>
            <div className="bg-green-500 p-3 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 md:items-end">
          <div className="flex-1 min-w-0">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Products</label>
            <input
              type="text"
              placeholder="Product name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>

          <div className="w-full md:w-48">
            <label className="block text-sm font-medium text-gray-700 mb-2">Stock Status</label>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value as 'all' | 'low' | 'out')}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="all">All Items</option>
              <option value="low">Low Stock</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors">
              Reorder
            </button>
            <button className="flex-1 md:flex-none px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedItems.length > 0 && (
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="text-blue-900 font-semibold">{selectedItems.length} item(s) selected</p>
            <p className="text-blue-700 text-sm">Perform bulk actions on selected items</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
              Adjust Stock
            </button>
            <button className="flex-1 sm:flex-none px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors">
              Create Order
            </button>
          </div>
        </div>
      )}

      {/* DataGrid */}
      <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
        <DataGrid columns={columns} data={filteredInventory} />
      </div>
    </div>
  )
}

export default Inventory
