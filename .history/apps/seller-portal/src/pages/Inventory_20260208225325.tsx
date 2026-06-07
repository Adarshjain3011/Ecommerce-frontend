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
    totalValue: inventory.reduce((sum, item) => sum + item.stock * item.b2bPrice, 0),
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
      header: '',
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
      header: 'Product',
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
      header: 'SKU',
      render: (item: InventoryItem) => <span className="text-gray-900">{item.sku}</span>,
    },
    {
      key: 'warehouse',
      header: 'Warehouse Location',
      render: (item: InventoryItem) => <span className="text-gray-900">{item.warehouseLocation}</span>,
    },
    {
      key: 'stock',
      header: 'Current Stock',
      render: (item: InventoryItem) => (
        <span className={`font-semibold ${getStockColor(item.stock, item.reorderLevel)}`}>
          {item.stock}
        </span>
      ),
    },
    {
      key: 'reorderLevel',
      header: 'Reorder Level',
      render: (item: InventoryItem) => <span className="text-gray-900">{item.reorderLevel}</span>,
    },
    {
      key: 'status',
      header: 'Status',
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
      header: 'Actions',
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
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Inventory Management</h1>
        <p className="text-gray-600">Track and manage your product inventory levels</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-gray-600 text-sm font-medium">Total Items</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
          <p className="text-xs text-gray-500 mt-2">Total products in inventory</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-gray-600 text-sm font-medium">Low Stock</p>
          <p className="text-3xl font-bold text-orange-600 mt-2">{stats.lowStock}</p>
          <p className="text-xs text-gray-500 mt-2">Below reorder level</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-gray-600 text-sm font-medium">Out of Stock</p>
          <p className="text-3xl font-bold text-red-600 mt-2">{stats.outOfStock}</p>
          <p className="text-xs text-gray-500 mt-2">Need immediate reorder</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-gray-600 text-sm font-medium">Inventory Value</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">₹{(stats.totalValue / 100000).toFixed(1)}L</p>
          <p className="text-xs text-gray-500 mt-2">At B2B pricing</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex gap-4 items-center flex-wrap">
          <div className="flex-1 min-w-[250px]">
            <input
              type="text"
              placeholder="Search by product name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value as 'all' | 'low' | 'out')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="all">All Items</option>
            <option value="low">Low Stock</option>
            <option value="out">Out of Stock</option>
          </select>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
            Bulk Reorder
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Export
          </button>
        </div>
      </div>

      {/* Bulk Selection Info */}
      {selectedItems.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex justify-between items-center">
          <p className="text-blue-900 font-medium">{selectedItems.length} item(s) selected</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium">
              Adjust Stock
            </button>
            <button className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm font-medium">
              Create Purchase Order
            </button>
          </div>
        </div>
      )}

      {/* DataGrid */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <DataGrid columns={columns} data={filteredInventory} />
      </div>
    </div>
  )
}

export default Inventory
