import { useState } from 'react'
import { DataGrid } from '@ecom-b2b/ui'
import type { Product } from '@ecom-b2b/types'

interface InventoryItem extends Product {
  warehouseLocation: string
  reorderLevel: number
  reorderQuantity: number
  lastRestocked: string
}

const mockInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium quality wireless headphones',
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
    warehouseLocation: 'Warehouse A',
    reorderLevel: 50,
    reorderQuantity: 100,
    lastRestocked: '2024-02-01',
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    description: 'Advanced smartwatch with health tracking',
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
    warehouseLocation: 'Warehouse B',
    reorderLevel: 20,
    reorderQuantity: 50,
    lastRestocked: '2024-01-15',
  },
  {
    id: '3',
    name: 'Laptop Stand Aluminum',
    description: 'Ergonomic aluminum laptop stand',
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
    warehouseLocation: 'Warehouse A',
    reorderLevel: 100,
    reorderQuantity: 200,
    lastRestocked: '2024-02-05',
  },
  {
    id: '4',
    name: 'USB-C Hub 7-in-1',
    description: 'Multi-port USB-C hub',
    price: 1999,
    b2bPrice: 1699,
    moq: 15,
    sku: 'UCH-004',
    categoryId: 'accessories',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800&q=80'],
    stock: 35,
    status: 'active',
    createdAt: '2024-02-03',
    updatedAt: '2024-02-06',
    warehouseLocation: 'Warehouse C',
    reorderLevel: 50,
    reorderQuantity: 100,
    lastRestocked: '2024-01-28',
  },
]

const Inventory = () => {
  const [inventory] = useState<InventoryItem[]>(mockInventory)
  const [searchQuery, setSearchQuery] = useState('')
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all')
  const [selectedItems, setSelectedItems] = useState<string[]>([])

  // Filter inventory
  const filteredInventory = inventory.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase())

    if (stockFilter === 'low') return matchesSearch && item.stock > 0 && item.stock <= item.reorderLevel
    if (stockFilter === 'out') return matchesSearch && item.stock === 0
    return matchesSearch
  })

  // Statistics
  const stats = {
    total: inventory.length,
    lowStock: inventory.filter(i => i.stock > 0 && i.stock <= i.reorderLevel).length,
    outOfStock: inventory.filter(i => i.stock === 0).length,
    totalValue: inventory.reduce((sum, i) => sum + i.stock * (i.b2bPrice ?? 0), 0),
  }

  const handleSelectAll = () => {
    if (selectedItems.length === filteredInventory.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(filteredInventory.map(i => i.id))
    }
  }

  const toggleSelect = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  // ---- COLUMNS ----
  const columns = [
    {
      key: 'select',
      title: '',
      render: (item: InventoryItem) => (
        <input
          type="checkbox"
          checked={selectedItems.includes(item.id)}
          onChange={() => toggleSelect(item.id)}
          className="w-4 h-4 rounded"
        />
      ),
      cellClassName: 'px-6 py-4 w-12',
      headerClassName: 'px-6 py-4 w-12',
    },
    {
      key: 'product',
      title: 'Product',
      render: (item: InventoryItem) => (
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-500">
            IMG
          </div>
          <div>
            <p className="font-semibold text-gray-900">{item.name}</p>
            <p className="text-sm text-gray-500 line-clamp-1">{item.description}</p>
          </div>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-xs font-semibold text-gray-600 uppercase',
    },
    {
      key: 'sku',
      title: 'SKU',
      render: (i: InventoryItem) => <span className="font-mono text-sm">{i.sku}</span>,
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-xs font-semibold text-gray-600 uppercase',
    },
    {
      key: 'warehouse',
      title: 'Warehouse',
      render: (i: InventoryItem) => <span>{i.warehouseLocation}</span>,
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-xs font-semibold text-gray-600 uppercase',
    },
    {
      key: 'stock',
      title: 'Stock',
      render: (i: InventoryItem) => (
        <span className={`font-semibold ${
          i.stock === 0 ? 'text-red-600' :
          i.stock <= i.reorderLevel ? 'text-orange-600' :
          'text-green-600'
        }`}>
          {i.stock}
        </span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-xs font-semibold text-gray-600 uppercase',
    },
    {
      key: 'status',
      title: 'Status',
      render: (i: InventoryItem) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          i.stock === 0
            ? 'bg-red-100 text-red-700'
            : i.stock <= i.reorderLevel
              ? 'bg-orange-100 text-orange-700'
              : 'bg-green-100 text-green-700'
        }`}>
          {i.stock === 0 ? 'Out of Stock' : i.stock <= i.reorderLevel ? 'Low Stock' : 'In Stock'}
        </span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-xs font-semibold text-gray-600 uppercase',
    },
    {
      key: 'actions',
      title: 'Actions',
      render: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="secondary">Adjust</Button>
          <Button size="sm" variant="primary">Reorder</Button>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-xs font-semibold text-gray-600 uppercase',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Inventory</h1>
          <p className="text-gray-600">Manage warehouse stock & reorder levels</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            ['Total Items', stats.total],
            ['Low Stock', stats.lowStock],
            ['Out of Stock', stats.outOfStock],
            ['Total Value', `₹${(stats.totalValue / 100000).toFixed(1)}L`],
          ].map(([label, value]) => (
            <div key={label} className="bg-white border rounded-xl p-6 shadow-sm">
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-3xl font-bold mt-2">{value}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="bg-white border rounded-xl p-6 mb-6 flex flex-col lg:flex-row gap-4">
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search product or SKU..."
            className="flex-1 px-4 py-2.5 border rounded-lg"
          />

          <select
            value={stockFilter}
            onChange={e => setStockFilter(e.target.value as any)}
            className="px-4 py-2.5 border rounded-lg"
          >
            <option value="all">All</option>
            <option value="low">Low Stock</option>
            <option value="out">Out of Stock</option>
          </select>
        </div>

        {/* Table */}
        <DataGrid
          columns={columns}
          data={filteredInventory}
          className="bg-white rounded-xl shadow-sm"
          emptyMessage="No inventory found"
        />
      </div>
    </div>
  )
}

export default Inventory
