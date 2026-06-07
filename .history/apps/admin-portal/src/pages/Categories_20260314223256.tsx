import { useState } from 'react'
import { DataGrid, Button, SelectBox, Modal, Checkbox } from '@ecom-b2b/ui'

const Categories = () => {
  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    parent: '',
    commission: '',
    b2bEnabled: true,
    b2cEnabled: true,
    status: 'Active',
  })

  const categories = [
    { id: 'CAT-001', name: 'Electronics', parent: '-', commission: '10%', b2bEnabled: 'Yes', b2cEnabled: 'Yes', status: 'Active' },
    { id: 'CAT-002', name: 'Laptops', parent: 'Electronics', commission: '8%', b2bEnabled: 'Yes', b2cEnabled: 'Yes', status: 'Active' },
    { id: 'CAT-003', name: 'Fashion', parent: '-', commission: '12%', b2bEnabled: 'No', b2cEnabled: 'Yes', status: 'Active' },
    { id: 'CAT-004', name: 'Home Decor', parent: '-', commission: '15%', b2bEnabled: 'Yes', b2cEnabled: 'Yes', status: 'Active' },
  ]

  const getStatusBadge = (status: string) => {
    return status === 'Active'
      ? 'bg-green-100 text-green-800'
      : 'bg-gray-100 text-gray-800'
  }

  const handleAddCategory = () => {
    setEditingCategory(null)
    setFormData({
      name: '',
      parent: '',
      commission: '',
      b2bEnabled: true,
      b2cEnabled: true,
      status: 'Active',
    })
    setShowModal(true)
  }

  const handleEdit = (category: any) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      parent: category.parent === '-' ? '' : category.parent,
      commission: category.commission.replace('%', ''),
      b2bEnabled: category.b2bEnabled === 'Yes',
      b2cEnabled: category.b2cEnabled === 'Yes',
      status: category.status,
    })
    setShowModal(true)
  }

  const handleSave = () => {
    console.log('Saving category:', formData)
    alert('Category saved successfully!')
    setShowModal(false)
  }

  const columns = [
    {
      key: 'name',
      title: 'Category Name',
      render: (cat: any) => (
        <span className="text-sm font-medium text-gray-900">{cat.name}</span>
      ),
    },
    {
      key: 'parent',
      title: 'Parent',
      render: (cat: any) => (
        <span className="text-sm text-gray-700">{cat.parent}</span>
      ),
    },
    {
      key: 'commission',
      title: 'Commission %',
      render: (cat: any) => (
        <span className="text-sm font-medium text-gray-900">{cat.commission}</span>
      ),
    },
    {
      key: 'b2bEnabled',
      title: 'B2B Enabled',
      render: (cat: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${cat.b2bEnabled === 'Yes' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
          {cat.b2bEnabled}
        </span>
      ),
    },
    {
      key: 'b2cEnabled',
      title: 'B2C Enabled',
      render: (cat: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${cat.b2cEnabled === 'Yes' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
          {cat.b2cEnabled}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (cat: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(cat.status)}`}>
          {cat.status}
        </span>
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (cat: any) => (
        <button
          onClick={() => handleEdit(cat)}
          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          Edit
        </button>
      ),
    },
  ]

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Categories</h1>
          <p className="text-gray-600">Manage product categories</p>
        </div>
        <Button variant="primary" onClick={handleAddCategory}>
          Add Category
        </Button>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <DataGrid
          columns={columns}
          data={categories}
          showPagination={true}
        />
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={editingCategory ? 'Edit Category' : 'Add Category'}
        >
          <div className="space-y-4">
            {/* Category Name */}
            <div className="relative">
              <input
                type="text"
                id="categoryName"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder=" "
                className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <label
                htmlFor="categoryName"
                className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
              >
                Category Name
              </label>
            </div>
            
            <SelectBox
              label="Parent Category"
              value={formData.parent}
              onChange={(e) => setFormData({ ...formData, parent: e.target.value })}
              options={[
                { value: '', label: 'None (Top Level)' },
                { value: 'Electronics', label: 'Electronics' },
                { value: 'Fashion', label: 'Fashion' },
                { value: 'Home Decor', label: 'Home Decor' },
              ]}
            />

            {/* Commission */}
            <div className="relative">
              <input
                type="number"
                id="commission"
                name="commission"
                value={formData.commission}
                onChange={(e) => setFormData({ ...formData, commission: e.target.value })}
                placeholder=" "
                min="0"
                max="100"
                className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <label
                htmlFor="commission"
                className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
              >
                Commission (%)
              </label>
            </div>

            <div className="space-y-2">
              <Checkbox
                label="Enable for B2B"
                checked={formData.b2bEnabled}
                onChange={(e) => setFormData({ ...formData, b2bEnabled: e.target.checked })}
              />
              <Checkbox
                label="Enable for B2C"
                checked={formData.b2cEnabled}
                onChange={(e) => setFormData({ ...formData, b2cEnabled: e.target.checked })}
              />
            </div>

            <SelectBox
              label="Status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              options={[
                { value: 'Active', label: 'Active' },
                { value: 'Inactive', label: 'Inactive' },
              ]}
            />

            <div className="flex justify-end space-x-4 pt-4">
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSave}>
                {editingCategory ? 'Update' : 'Create'}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default Categories
