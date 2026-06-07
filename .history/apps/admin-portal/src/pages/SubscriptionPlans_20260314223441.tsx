import { useState } from 'react'
import { DataGrid, Button, Modal, SelectBox } from '@ecom-b2b/ui'

const SubscriptionPlans = () => {
  const [showModal, setShowModal] = useState(false)
  const [editingPlan, setEditingPlan] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    rfqLimit: '',
    commission: '',
    duration: '',
    features: '',
    status: 'Active',
  })

  const plans = [
    { id: 'PLAN-001', name: 'Basic', price: '₹999/month', rfqLimit: '10', commission: '12%', duration: '1 month', status: 'Active' },
    { id: 'PLAN-002', name: 'Premium', price: '₹2,999/month', rfqLimit: '50', commission: '8%', duration: '1 month', status: 'Active' },
    { id: 'PLAN-003', name: 'Gold', price: '₹4,999/month', rfqLimit: '100', commission: '10%', duration: '1 month', status: 'Active' },
    { id: 'PLAN-004', name: 'Enterprise', price: '₹9,999/month', rfqLimit: 'Unlimited', commission: '6%', duration: '1 month', status: 'Active' },
  ]

  const handleAdd = () => {
    setEditingPlan(null)
    setFormData({
      name: '',
      price: '',
      rfqLimit: '',
      commission: '',
      duration: '',
      features: '',
      status: 'Active',
    })
    setShowModal(true)
  }

  const handleEdit = (plan: any) => {
    setEditingPlan(plan)
    setFormData({
      name: plan.name,
      price: plan.price.replace('/month', '').replace('₹', ''),
      rfqLimit: plan.rfqLimit === 'Unlimited' ? '-1' : plan.rfqLimit,
      commission: plan.commission.replace('%', ''),
      duration: '1',
      features: '',
      status: plan.status,
    })
    setShowModal(true)
  }

  const handleSave = () => {
    console.log('Saving plan:', formData)
    alert('Plan saved successfully!')
    setShowModal(false)
  }

  const columns = [
    {
      key: 'name',
      title: 'Plan Name',
      render: (plan: any) => (
        <span className="text-sm font-medium text-gray-900">{plan.name}</span>
      ),
    },
    {
      key: 'price',
      title: 'Price',
      render: (plan: any) => (
        <span className="text-sm font-semibold text-gray-900">{plan.price}</span>
      ),
    },
    {
      key: 'rfqLimit',
      title: 'RFQ Limit',
      render: (plan: any) => (
        <span className="text-sm text-gray-700">{plan.rfqLimit}</span>
      ),
    },
    {
      key: 'commission',
      title: 'Commission %',
      render: (plan: any) => (
        <span className="text-sm font-medium text-gray-900">{plan.commission}</span>
      ),
    },
    {
      key: 'duration',
      title: 'Duration',
      render: (plan: any) => (
        <span className="text-sm text-gray-700">{plan.duration}</span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (plan: any) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          plan.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {plan.status}
        </span>
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (plan: any) => (
        <button
          onClick={() => handleEdit(plan)}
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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Subscription Plans</h1>
          <p className="text-gray-600">Manage vendor subscription plans</p>
        </div>
        <Button variant="primary" onClick={handleAdd}>
          Add Plan
        </Button>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <DataGrid
          columns={columns}
          data={plans}
          showPagination={true}
        />
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={editingPlan ? 'Edit Plan' : 'Add Plan'}
        >
          <div className="space-y-4">
            {/* Plan Name */}
            <div className="relative">
              <input
                type="text"
                id="planName"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder=" "
                className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <label
                htmlFor="planName"
                className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
              >
                Plan Name
              </label>
            </div>
            
            {/* Monthly Price */}
            <div className="relative">
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder=" "
                className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <label
                htmlFor="price"
                className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
              >
                Monthly Price (₹)
              </label>
            </div>

            {/* RFQ Limit */}
            <div className="relative">
              <input
                type="number"
                id="rfqLimit"
                name="rfqLimit"
                value={formData.rfqLimit}
                onChange={(e) => setFormData({ ...formData, rfqLimit: e.target.value })}
                placeholder=" "
                className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <label
                htmlFor="rfqLimit"
                className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
              >
                RFQ Limit (per month, -1 for unlimited)
              </label>
            </div>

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

            <SelectBox
              label="Duration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              options={[
                { value: '1', label: '1 Month' },
                { value: '3', label: '3 Months' },
                { value: '6', label: '6 Months' },
                { value: '12', label: '12 Months' },
              ]}
            />

            {/* Features */}
            <div className="relative">
              <input
                type="text"
                id="features"
                name="features"
                value={formData.features}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                placeholder=" "
                className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <label
                htmlFor="features"
                className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
              >
                Features (comma separated)
              </label>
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
                {editingPlan ? 'Update' : 'Create'}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default SubscriptionPlans
