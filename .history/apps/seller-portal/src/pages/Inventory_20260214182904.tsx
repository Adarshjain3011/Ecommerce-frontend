import React, { useState } from 'react'
import { DataGrid, Button, Card, TextField, SelectBox, StatusBadge, Modal } from '@ecom-b2b/ui'

interface InventoryItem {
  id: string
  productName: string
  sku: string
  category: string
  stock: number
  reserved: number
  available: number
  reorderLevel: number
  price: number
  lastRestocked: string
  status: 'in_stock' | 'low_stock' | 'out_of_stock'
}

interface StockUpdateErrors {
  quantity?: string
}

// Mock inventory data
const mockInventory: InventoryItem[] = [
  {
    id: 'INV001',
    productName: 'Wireless Headphones Pro',
    sku: 'WHP-001',
    category: 'Electronics',
    stock: 145,
    reserved: 12,
    available: 133,
    reorderLevel: 50,
    price: 2999,
    lastRestocked: '2024-02-10T10:30:00Z',
    status: 'in_stock',
  },
  {
    id: 'INV002',
    productName: 'Smart Watch Series X',
    sku: 'SWX-002',
    category: 'Electronics',
    stock: 28,
    reserved: 5,
    available: 23,
    reorderLevel: 30,
    price: 4999,
    lastRestocked: '2024-02-11T14:20:00Z',
    status: 'low_stock',
  },
  {
    id: 'INV003',
    productName: 'Laptop Stand Aluminum',
    sku: 'LSA-003',
    category: 'Accessories',
    stock: 0,
    reserved: 0,
    available: 0,
    reorderLevel: 20,
    price: 1499,
    lastRestocked: '2024-01-20T09:15:00Z',
    status: 'out_of_stock',
  },
  {
    id: 'INV004',
    productName: '4K Webcam Ultra',
    sku: '4KW-004',
    category: 'Electronics',
    stock: 87,
    reserved: 8,
    available: 79,
    reorderLevel: 25,
    price: 3499,
    lastRestocked: '2024-02-09T16:45:00Z',
    status: 'in_stock',
  },
  {
    id: 'INV005',
    productName: 'Mechanical Keyboard RGB',
    sku: 'MKR-005',
    category: 'Accessories',
    stock: 15,
    reserved: 3,
    available: 12,
    reorderLevel: 20,
    price: 2799,
    lastRestocked: '2024-02-08T11:00:00Z',
    status: 'low_stock',
  },
  {
    id: 'INV006',
    productName: 'USB-C Docking Station',
    sku: 'UDS-006',
    category: 'Accessories',
    stock: 63,
    reserved: 7,
    available: 56,
    reorderLevel: 15,
    price: 5999,
    lastRestocked: '2024-02-07T13:30:00Z',
    status: 'in_stock',
  },
]

const Inventory: React.FC = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  
  const [loading, setLoading] = useState(false)
  const [stockModalOpen, setStockModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [stockQuantity, setStockQuantity] = useState(0)
  const [stockAction, setStockAction] = useState<'add' | 'remove'>('add')
  const [stockErrors, setStockErrors] = useState<StockUpdateErrors>({})

  // Filter inventory
  const filteredInventory = inventory.filter(item => {
    const matchesSearch =
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === 'all' || item.status === statusFilter
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  // Statistics
  const stats = {
    totalProducts: inventory.length,
    totalStock: inventory.reduce((sum, item) => sum + item.stock, 0),
    lowStock: inventory.filter(item => item.status === 'low_stock').length,
    outOfStock: inventory.filter(item => item.status === 'out_of_stock').length,
    totalValue: inventory.reduce((sum, item) => sum + (item.stock * item.price), 0),
  }

  // Validation
  const validateStockUpdate = (): boolean => {
    const errors: StockUpdateErrors = {}

    if (!stockQuantity || stockQuantity <= 0) {
      errors.quantity = 'Quantity must be greater than 0'
    }

    if (stockAction === 'remove' && selectedItem && stockQuantity > selectedItem.available) {
      errors.quantity = `Cannot remove more than ${selectedItem.available} available units`
    }

    setStockErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSelectAll = () => {
    if (selectedItems.length === filteredInventory.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(filteredInventory.map(item => item.id))
    }
  }

  const toggleSelectItem = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const handleUpdateStock = (item: InventoryItem, action: 'add' | 'remove') => {
    setSelectedItem(item)
    setStockAction(action)
    setStockQuantity(0)
    setStockErrors({})
    setStockModalOpen(true)
  }

  const confirmStockUpdate = async () => {
    if (!validateStockUpdate() || !selectedItem) return

    setLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      // Update inventory
      const updatedInventory = inventory.map(item => {
        if (item.id === selectedItem.id) {
          const newStock = stockAction === 'add' 
            ? item.stock + stockQuantity 
            : item.stock - stockQuantity

          const newAvailable = newStock - item.reserved
          
          let newStatus: 'in_stock' | 'low_stock' | 'out_of_stock' = 'in_stock'
          if (newStock === 0) {
            newStatus = 'out_of_stock'
          } else if (newStock <= item.reorderLevel) {
            newStatus = 'low_stock'
          }

          return {
            ...item,
            stock: newStock,
            available: newAvailable,
            status: newStatus,
            lastRestocked: new Date().toISOString(),
          }
        }
        return item
      })

      setInventory(updatedInventory)
      setStockModalOpen(false)
      setSelectedItem(null)
      console.log(`Stock ${stockAction === 'add' ? 'added' : 'removed'} successfully`)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadgeVariant = (status: string): 'active' | 'pending' | 'cancelled' => {
    switch (status) {
      case 'in_stock':
        return 'active'
      case 'low_stock':
        return 'pending'
      case 'out_of_stock':
        return 'cancelled'
      default:
        return 'active'
    }
  }

  const getStatusLabel = (status: string): string => {
    switch (status) {
      case 'in_stock':
        return 'In Stock'
      case 'low_stock':
        return 'Low Stock'
      case 'out_of_stock':
        return 'Out of Stock'
      default:
        return status
    }
  }

  const columns = [
    {
      key: 'select',
      title: (
        <input
          type="checkbox"
          checked={selectedItems.length === filteredInventory.length && filteredInventory.length > 0}
          onChange={handleSelectAll}
          className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
        />
      ) as any,
      render: (item: InventoryItem) => (
        <input
          type="checkbox"
          checked={selectedItems.includes(item.id)}
          onChange={() => toggleSelectItem(item.id)}
          className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
        />
      ),
      cellClassName: 'px-6 py-4 w-12',
      headerClassName: 'px-6 py-4 text-left w-12',
    },
    {
      key: 'product',
      title: 'Product',
      render: (item: InventoryItem) => (
        <div>
          <p className="font-medium text-gray-900">{item.productName}</p>
          <p className="text-sm text-gray-500">SKU: {item.sku}</p>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'category',
      title: 'Category',
      render: (item: InventoryItem) => (
        <span className="text-gray-700">{item.category}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'stock',
      title: 'Stock',
      render: (item: InventoryItem) => (
        <div className="space-y-1">
          <p className="font-semibold text-gray-900">{item.stock} units</p>
          <p className="text-xs text-gray-500">
            Reserved: {item.reserved} | Available: {item.available}
          </p>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'reorder',
      title: 'Reorder Level',
      render: (item: InventoryItem) => (
        <span className="text-gray-700">{item.reorderLevel} units</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'status',
      title: 'Status',
      render: (item: InventoryItem) => (
        <StatusBadge 
          status={getStatusBadgeVariant(item.status)}
          label={getStatusLabel(item.status)}
        />
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'lastRestocked',
      title: 'Last Restocked',
      render: (item: InventoryItem) => (
        <span className="text-gray-700">{new Date(item.lastRestocked).toLocaleDateString()}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (item: InventoryItem) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleUpdateStock(item, 'add')}
            title="Add Stock"
            className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          {item.available > 0 && (
            <button
              onClick={() => handleUpdateStock(item, 'remove')}
              title="Remove Stock"
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
          )}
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Inventory Management</h1>
          <p className="text-gray-600">Track and manage your product stock levels</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Products</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalProducts}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Stock</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalStock}</p>
                <p className="text-xs text-gray-500 mt-1">units</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Stock Value</p>
                <p className="text-2xl font-bold text-gray-900">₹{(stats.totalValue / 100000).toFixed(1)}L</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Low Stock</p>
                <p className="text-3xl font-bold text-amber-600">{stats.lowStock}</p>
                <p className="text-xs text-gray-500 mt-1">items</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Out of Stock</p>
                <p className="text-3xl font-bold text-red-600">{stats.outOfStock}</p>
                <p className="text-xs text-gray-500 mt-1">items</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>
          </Card>
        </div>

        {/* Toolbar */}
        <Card className="border border-gray-200 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 w-full lg:max-w-md">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by product name, SKU, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <SelectBox
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'in_stock', label: 'In Stock' },
                  { value: 'low_stock', label: 'Low Stock' },
                  { value: 'out_of_stock', label: 'Out of Stock' },
                ]}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />

              <SelectBox
                options={[
                  { value: 'all', label: 'All Categories' },
                  { value: 'Electronics', label: 'Electronics' },
                  { value: 'Accessories', label: 'Accessories' },
                  { value: 'Computing', label: 'Computing' },
                ]}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />

              <Button variant="secondary" className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export
              </Button>
            </div>
          </div>

          {selectedItems.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {selectedItems.length} item{selectedItems.length > 1 ? 's' : ''} selected
                </span>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm">
                    Bulk Update
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Inventory Table */}
        <DataGrid
          columns={columns}
          data={filteredInventory}
          emptyMessage="No inventory items found"
          emptyDescription="Try adjusting your search or filters"
          emptyIcon={
            <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
          }
          onClearFilters={() => {
            setSearchQuery('')
            setStatusFilter('all')
            setCategoryFilter('all')
          }}
          className="bg-white rounded-xl shadow-sm"
        />
      </div>

      {/* Stock Update Modal */}
      <Modal 
        isOpen={stockModalOpen} 
        onClose={() => setStockModalOpen(false)}
        title={selectedItem ? `${stockAction === 'add' ? 'Add' : 'Remove'} Stock - ${selectedItem.productName}` : 'Update Stock'}
      >
        {selectedItem && (
          <form onSubmit={(e) => { e.preventDefault(); confirmStockUpdate() }} className="space-y-4">
            <div className="space-y-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-700">
                <span className="font-medium">Current Stock:</span> {selectedItem.stock} units
              </p>
              <p className="text-sm text-blue-700">
                <span className="font-medium">Available:</span> {selectedItem.available} units
              </p>
              <p className="text-sm text-blue-700">
                <span className="font-medium">Reserved:</span> {selectedItem.reserved} units
              </p>
            </div>

            <TextField
              label={`${stockAction === 'add' ? 'Add' : 'Remove'} Quantity`}
              type="number"
              min="0"
              step="1"
              value={stockQuantity}
              onChange={(e) => {
                setStockQuantity(parseInt(e.target.value) || 0)
                setStockErrors({})
              }}
              error={stockErrors.quantity}
              placeholder="Enter quantity"
            />

            {stockAction === 'add' && (
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-700">
                  New stock will be: <span className="font-semibold">{selectedItem.stock + stockQuantity} units</span>
                </p>
              </div>
            )}

            {stockAction === 'remove' && (
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-sm text-amber-700">
                  New stock will be: <span className="font-semibold">{selectedItem.stock - stockQuantity} units</span>
                </p>
              </div>
            )}

            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button 
                type="button"
                variant="secondary"
                onClick={() => setStockModalOpen(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={loading}
              >
                {loading ? 'Updating...' : `Confirm ${stockAction === 'add' ? 'Add' : 'Remove'}`}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  )
}

export default Inventory
