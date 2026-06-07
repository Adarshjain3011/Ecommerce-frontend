import { useState } from 'react'
import { Button, Checkbox } from '@ecom-b2b/ui'

const CommissionSettings = () => {
  const [formData, setFormData] = useState({
    globalCommission: '10',
    categoryCommission: '12',
    vendorCommission: '8',
    minimumCommission: '100',
    appliesTo: 'both',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Validate commission percentage
    if (field.includes('Commission') && value) {
      const num = parseFloat(value)
      if (num < 0 || num > 100) {
        setErrors(prev => ({ ...prev, [field]: 'Commission must be between 0 and 100' }))
      } else {
        setErrors(prev => {
          const newErrors = { ...prev }
          delete newErrors[field]
          return newErrors
        })
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate all fields
    const newErrors: Record<string, string> = {}
    
    if (!formData.globalCommission) {
      newErrors.globalCommission = 'Global commission is required'
    }
    
    if (!formData.minimumCommission) {
      newErrors.minimumCommission = 'Minimum commission is required'
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    console.log('Saving commission settings:', formData)
    alert('Commission settings saved successfully!')
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Commission Settings</h1>
        <p className="text-gray-600">Configure platform commission rates</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="relative">
                <input
                  type="number"
                  id="globalCommission"
                  name="globalCommission"
                  value={formData.globalCommission}
                  onChange={(e) => handleChange('globalCommission', e.target.value)}
                  placeholder=" "
                  min="0"
                  max="100"
                  step="0.1"
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label
                  htmlFor="globalCommission"
                  className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                >
                  Global Commission (%)
                </label>
              </div>
              {errors.globalCommission && <p className="text-xs text-red-600 mt-1">{errors.globalCommission}</p>}
              <p className="text-xs text-gray-500 mt-1">Default commission rate for all transactions</p>
            </div>

            <div>
              <div className="relative">
                <input
                  type="number"
                  id="categoryCommission"
                  name="categoryCommission"
                  value={formData.categoryCommission}
                  onChange={(e) => handleChange('categoryCommission', e.target.value)}
                  placeholder=" "
                  min="0"
                  max="100"
                  step="0.1"
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label
                  htmlFor="categoryCommission"
                  className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                >
                  Category Commission (%)
                </label>
              </div>
              {errors.categoryCommission && <p className="text-xs text-red-600 mt-1">{errors.categoryCommission}</p>}
              <p className="text-xs text-gray-500 mt-1">Special commission for specific categories</p>
            </div>

            <div>
              <div className="relative">
                <input
                  type="number"
                  id="vendorCommission"
                  name="vendorCommission"
                  value={formData.vendorCommission}
                  onChange={(e) => handleChange('vendorCommission', e.target.value)}
                  placeholder=" "
                  min="0"
                  max="100"
                  step="0.1"
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label
                  htmlFor="vendorCommission"
                  className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                >
                  Vendor Specific Commission (%)
                </label>
              </div>
              {errors.vendorCommission && <p className="text-xs text-red-600 mt-1">{errors.vendorCommission}</p>}
              <p className="text-xs text-gray-500 mt-1">Override commission for specific vendors</p>
            </div>

            <div>
              <div className="relative">
                <input
                  type="number"
                  id="minimumCommission"
                  name="minimumCommission"
                  value={formData.minimumCommission}
                  onChange={(e) => handleChange('minimumCommission', e.target.value)}
                  placeholder=" "
                  min="0"
                  step="1"
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label
                  htmlFor="minimumCommission"
                  className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600"
                >
                  Minimum Commission (₹)
                </label>
              </div>
              {errors.minimumCommission && <p className="text-xs text-red-600 mt-1">{errors.minimumCommission}</p>}
              <p className="text-xs text-gray-500 mt-1">Minimum commission per transaction</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Applies To</label>
            <div className="space-y-2">
              <Checkbox
                label="B2B Transactions"
                checked={formData.appliesTo === 'b2b' || formData.appliesTo === 'both'}
                onChange={(e) => handleChange('appliesTo', e.target.checked ? 'b2b' : 'b2c')}
              />
              <Checkbox
                label="B2C Transactions"
                checked={formData.appliesTo === 'b2c' || formData.appliesTo === 'both'}
                onChange={(e) => handleChange('appliesTo', e.target.checked ? 'both' : 'b2b')}
              />
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">Commission Calculation Example</h3>
            <p className="text-sm text-blue-800">
              For an order of ₹1,00,000 with {formData.globalCommission}% commission:
            </p>
            <p className="text-sm font-bold text-blue-900 mt-2">
              Platform Commission = ₹{(100000 * parseFloat(formData.globalCommission || '0') / 100).toLocaleString('en-IN')}
            </p>
          </div>

          <div className="flex justify-end space-x-4 pt-4 border-t">
            <Button type="button" variant="secondary">
              Reset to Default
            </Button>
            <Button type="submit" variant="primary">
              Save Settings
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CommissionSettings
