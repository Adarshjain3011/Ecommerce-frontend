import { useState } from 'react'
import { DataGrid, Button, Card, TextField, SelectBox, Badge, StatusBadge, Modal, ConfirmModal } from '@ecom-b2b/ui'
import type { Product } from '@ecom-b2b/types'

interface InventoryItem extends Product {
  warehouseLocation: string
  reorderLevel: number
  reorderQuantity: number
  lastRestocked: string
}

interface StockAdjustment {
  itemId: string
  quantity: number
  type: 'add' | 'subtract'
  reason: string
}

interface StockAdjustmentErrors {
  quantity?: string
  reason?: string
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
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory)
  const [searchQuery, setSearchQuery] = useState('')
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all')
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  
  // Modal states
  const [adjustModal, setAdjustModal] = useState(false)
  const [reorderModal, setReorderModal] = useState(false)
  const [confirmModal, setConfirmModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [modalAction, setModalAction] = useState<'adjust' | 'reorder' | null>(null)
  
  // Form states
  const [adjustment, setAdjustment] = useState<StockAdjustment>({
    itemId: '',
    quantity: 0,
    type: 'add',
    reason: '',
  })
  const [adjustmentErrors, setAdjustmentErrors] = useState<StockAdjustmentErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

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

  // Validation functions
  const validateAdjustment = (): boolean => {
    const errors: StockAdjustmentErrors = {}
    
    if (!adjustment.quantity || adjustment.quantity <= 0) {
      errors.quantity = 'Quantity must be greater than 0'
    }
    
    if (!adjustment.reason.trim()) {
      errors.reason = 'Please provide a reason for adjustment'
    }
    
    setAdjustmentErrors(errors)
    return Object.keys(errors).length === 0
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

  // Modal handlers
  const openAdjustModal = (item: InventoryItem) => {
    setSelectedItem(item)
    setModalAction('adjust')
    setAdjustment({
      itemId: item.id,
      quantity: 0,
      type: 'add',
      reason: '',
    })
    setAdjustmentErrors({})
    setAdjustModal(true)
  }

  const openReorderModal = (item: InventoryItem) => {
    setSelectedItem(item)
    setModalAction('reorder')
    setAdjustment({
      itemId: item.id,
      quantity: item.reorderQuantity,
      type: 'add',
      reason: 'Reorder',
    })
    setAdjustmentErrors({})
    setReorderModal(true)
  }

  const handleAdjustmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateAdjustment()) return
    
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Update inventory
      const updatedInventory = inventory.map(item => {
        if (item.id === adjustment.itemId) {
          const newStock = adjustment.type === 'add' 
            ? item.stock + adjustment.quantity 
            : Math.max(0, item.stock - adjustment.quantity)
          return { ...item, stock: newStock }
        }
        return item
      })
      
      setInventory(updatedInventory)
      setAdjustModal(false)
      setReorderModal(false)
      
      // Success toast would be shown here
      console.log('Adjustment successful')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBulkReorder = () => {
    setConfirmModal(true)
  }

  const handleConfirmBulkReorder = async () => {
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Update inventory for selected items
      const updatedInventory = inventory.map(item => {
        if (selectedItems.includes(item.id)) {
          return { ...item, stock: item.stock + item.reorderQuantity }
        }
        return item
      })
      
      setInventory(updatedInventory)
      setSelectedItems([])
      setConfirmModal(false)
      
      // Success toast would be shown here
      console.log('Bulk reorder successful')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Define columns for DataGrid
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
          onChange={() => toggleSelect(item.id)}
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
        <div className="flex items-center gap-4">
          <img
            src={item.images[0]}
            alt={item.name}
            className="w-16 h-16 rounded-lg object-cover border border-gray-200"
          />
          <div>
            <p className="font-semibold text-gray-900">{item.name}</p>
            <p className="text-sm text-gray-500 line-clamp-1">{item.description}</p>
          </div>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'sku',
      title: 'SKU',
      render: (item: InventoryItem) => (
        <span className="font-mono text-sm text-gray-700">{item.sku}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'warehouse',
      title: 'Warehouse',
      render: (item: InventoryItem) => (
        <span className="text-gray-700">{item.warehouseLocation}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'stock',
      title: 'Stock',
      render: (item: InventoryItem) => (
        <div>
          <span className={`font-semibold ${
            item.stock === 0 ? 'text-red-600' :
            item.stock <= item.reorderLevel ? 'text-orange-600' :
            'text-green-600'
          }`}>
            {item.stock}
          </span>
          {item.stock > 0 && item.stock <= item.reorderLevel && (
            <p className="text-xs text-orange-600 mt-1">Below reorder level</p>
          )}
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'status',
      title: 'Status',
      render: (item: InventoryItem) => (
        <StatusBadge 
          status={
            item.stock === 0 
              ? 'cancelled' 
              : item.stock <= item.reorderLevel 
                ? 'pending' 
                : 'active'
          } 
        />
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
            onClick={() => openAdjustModal(item)}
            title="Adjust Stock"
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => openReorderModal(item)}
            title="Reorder"
            className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
          <button
            title="View Details"
            className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Inventory</h1>
          <p className="text-gray-600">Manage warehouse stock and reorder levels</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Items</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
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
                <p className="text-sm font-medium text-gray-600 mb-1">Low Stock</p>
                <p className="text-3xl font-bold text-orange-600">{stats.lowStock}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Value</p>
                <p className="text-3xl font-bold text-gray-900">₹{(stats.totalValue / 100000).toFixed(1)}L</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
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
                placeholder="Search by name or SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <SelectBox
                options={[
                  { value: 'all', label: 'All Stock' },
                  { value: 'low', label: 'Low Stock' },
                  { value: 'out', label: 'Out of Stock' },
                ]}
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value as any)}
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
                    Bulk Adjust
                  </Button>
                  <Button 
                    onClick={handleBulkReorder}
                    className="text-orange-700 hover:bg-orange-50 border border-orange-300" 
                    variant="secondary" 
                    size="sm"
                  >
                    Bulk Reorder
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
          emptyMessage="No inventory found"
          emptyDescription="Try adjusting your search or filters"
          emptyIcon={
            <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          }
          onClearFilters={() => {
            setSearchQuery('')
            setStockFilter('all')
          }}
          className="bg-white rounded-xl shadow-sm"
        />
      </div>

      {/* Stock Adjustment Modal */}
      <Modal 
        isOpen={adjustModal} 
        onClose={() => setAdjustModal(false)}
        title={selectedItem ? `Adjust Stock - ${selectedItem.name}` : 'Adjust Stock'}
      >
        <form onSubmit={handleAdjustmentSubmit} className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Current Stock: <span className="font-semibold">{selectedItem?.stock}</span></p>
          </div>

          <SelectBox
            label="Adjustment Type"
            options={[
              { value: 'add', label: 'Add Stock' },
              { value: 'subtract', label: 'Reduce Stock' },
            ]}
            value={adjustment.type}
            onChange={(e) => setAdjustment({ ...adjustment, type: e.target.value as 'add' | 'subtract' })}
          />

          <TextField
            label="Quantity"
            type="number"
            min="1"
            value={adjustment.quantity}
            onChange={(e) => setAdjustment({ ...adjustment, quantity: parseInt(e.target.value) || 0 })}
            error={adjustmentErrors.quantity}
          />

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Reason</label>
            <textarea
              value={adjustment.reason}
              onChange={(e) => setAdjustment({ ...adjustment, reason: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                adjustmentErrors.reason ? 'border-red-500' : 'border-gray-300'
              }`}
              rows={3}
              placeholder="Enter reason for adjustment"
            />
            {adjustmentErrors.reason && <p className="text-sm text-red-600">{adjustmentErrors.reason}</p>}
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t">
            <Button 
              type="button"
              variant="secondary"
              onClick={() => setAdjustModal(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : 'Adjust Stock'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Reorder Modal */}
      <Modal 
        isOpen={reorderModal} 
        onClose={() => setReorderModal(false)}
        title={selectedItem ? `Reorder - ${selectedItem.name}` : 'Reorder'}
      >
        <form onSubmit={handleAdjustmentSubmit} className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Current Stock: <span className="font-semibold">{selectedItem?.stock}</span></p>
            <p className="text-sm text-gray-600">Reorder Level: <span className="font-semibold">{selectedItem?.reorderLevel}</span></p>
            <p className="text-sm text-gray-600">Default Reorder Qty: <span className="font-semibold">{selectedItem?.reorderQuantity}</span></p>
          </div>

          <TextField
            label="Quantity to Order"
            type="number"
            min="1"
            value={adjustment.quantity}
            onChange={(e) => setAdjustment({ ...adjustment, quantity: parseInt(e.target.value) || 0 })}
            error={adjustmentErrors.quantity}
          />

          <div className="flex gap-3 justify-end pt-4 border-t">
            <Button 
              type="button"
              variant="secondary"
              onClick={() => setReorderModal(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : 'Confirm Reorder'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Bulk Reorder Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmModal}
        onClose={() => setConfirmModal(false)}
        onConfirm={handleConfirmBulkReorder}
        title="Confirm Bulk Reorder"
        message={`Are you sure you want to reorder for ${selectedItems.length} selected item${selectedItems.length > 1 ? 's' : ''}? This will add the default reorder quantity to each item's stock.`}
        confirmText="Proceed Reorder"
        cancelText="Cancel"
        variant="warning"
        isLoading={isSubmitting}
      />
    </div>
  )
}

export default Inventory
