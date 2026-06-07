import { useState } from 'react'
import { SelectBox, Button, TextField, Checkbox } from '@ecom-b2b/ui'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general')

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'payment', label: 'Payment Gateway' },
    { id: 'tax', label: 'Tax Settings' },
    { id: 'email', label: 'Email Templates' },
    { id: 'credit', label: 'Credit Settings (B2B)' },
    { id: 'commission', label: 'Commission Settings' },
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage platform settings</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6 overflow-x-auto" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* General Tab */}
          {activeTab === 'general' && (
            <div className="space-y-6 max-w-2xl">
              <div className="relative">
                <input
                  type="text"
                  id="platformName"
                  value="ECOM B2B Platform"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="platformName" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Platform Name
                </label>
              </div>
              <div className="relative">
                <input
                  type="email"
                  id="supportEmail"
                  value="support@ecom-b2b.com"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="supportEmail" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Support Email
                </label>
              </div>
              <div className="relative">
                <input
                  type="text"
                  id="supportPhone"
                  value="+91 1234567890"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="supportPhone" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Support Phone
                </label>
              </div>
              <TextField label="Platform Description" value="Leading B2B and B2C e-commerce platform" onChange={() => {}} />
              <Checkbox label="Enable Maintenance Mode" checked={false} onChange={() => {}} />
              <div className="flex justify-end pt-4">
                <Button variant="primary">Save Changes</Button>
              </div>
            </div>
          )}

          {/* Payment Gateway Tab */}
          {activeTab === 'payment' && (
            <div className="space-y-6 max-w-2xl">
              <SelectBox
                label="Payment Gateway"
                value="razorpay"
                onChange={() => {}}
                options={[
                  { value: 'razorpay', label: 'Razorpay' },
                  { value: 'stripe', label: 'Stripe' },
                  { value: 'paytm', label: 'Paytm' },
                ]}
              />
              <div className="relative">
                <input
                  type="text"
                  id="apiKey"
                  value="rzp_test_1234567890"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="apiKey" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  API Key
                </label>
              </div>
              <div className="relative">
                <input
                  type="password"
                  id="apiSecret"
                  value="••••••••••••"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="apiSecret" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  API Secret
                </label>
              </div>
              <Checkbox label="Enable Test Mode" checked={true} onChange={() => {}} />
              <div className="flex justify-end pt-4">
                <Button variant="primary">Save Changes</Button>
              </div>
            </div>
          )}

          {/* Tax Settings Tab */}
          {activeTab === 'tax' && (
            <div className="space-y-6 max-w-2xl">
              <div className="relative">
                <input
                  type="number"
                  id="gstRate"
                  value="18"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="gstRate" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  GST Rate (%)
                </label>
              </div>
              <div className="relative">
                <input
                  type="text"
                  id="taxRegNumber"
                  value="29ABCDE1234F1Z5"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="taxRegNumber" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Tax Registration Number
                </label>
              </div>
              <Checkbox label="Include Tax in Product Prices" checked={false} onChange={() => {}} />
              <Checkbox label="Enable Inter-State Tax Calculation" checked={true} onChange={() => {}} />
              <div className="flex justify-end pt-4">
                <Button variant="primary">Save Changes</Button>
              </div>
            </div>
          )}

          {/* Email Templates Tab */}
          {activeTab === 'email' && (
            <div className="space-y-6 max-w-2xl">
              <SelectBox
                label="Template Type"
                value="order_confirmation"
                onChange={() => {}}
                options={[
                  { value: 'order_confirmation', label: 'Order Confirmation' },
                  { value: 'rfq_notification', label: 'RFQ Notification' },
                  { value: 'payment_success', label: 'Payment Success' },
                  { value: 'dispute_raised', label: 'Dispute Raised' },
                ]}
              />
              <div className="relative">
                <input
                  type="text"
                  id="emailSubject"
                  value="Order Confirmation - {{order_id}}"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="emailSubject" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Subject
                </label>
              </div>
              <TextField
                label="Email Body"
                value="Dear {{customer_name}}, Your order {{order_id}} has been confirmed."
                onChange={() => {}}
              />
              <div className="flex justify-end space-x-4 pt-4">
                <Button variant="secondary">Preview</Button>
                <Button variant="primary">Save Template</Button>
              </div>
            </div>
          )}

          {/* Credit Settings Tab */}
          {activeTab === 'credit' && (
            <div className="space-y-6 max-w-2xl">
              <div className="relative">
                <input
                  type="number"
                  id="creditLimit"
                  value="5000000"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="creditLimit" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Default Credit Limit (₹)
                </label>
              </div>
              <div className="relative">
                <input
                  type="number"
                  id="creditPeriod"
                  value="30"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="creditPeriod" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Default Credit Period (days)
                </label>
              </div>
              <div className="relative">
                <input
                  type="number"
                  id="maxCreditPeriod"
                  value="90"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="maxCreditPeriod" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Maximum Credit Period (days)
                </label>
              </div>
              <div className="relative">
                <input
                  type="number"
                  id="interestRate"
                  value="12"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="interestRate" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Credit Interest Rate (% p.a.)
                </label>
              </div>
              <Checkbox label="Auto-approve credit requests under limit" checked={false} onChange={() => {}} />
              <div className="flex justify-end pt-4">
                <Button variant="primary">Save Changes</Button>
              </div>
            </div>
          )}

          {/* Commission Settings Tab */}
          {activeTab === 'commission' && (
            <div className="space-y-6 max-w-2xl">
              <div className="relative">
                <input
                  type="number"
                  id="b2bCommission"
                  value="8"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="b2bCommission" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Global B2B Commission (%)
                </label>
              </div>
              <div className="relative">
                <input
                  type="number"
                  id="b2cCommission"
                  value="12"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="b2cCommission" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Global B2C Commission (%)
                </label>
              </div>
              <div className="relative">
                <input
                  type="number"
                  id="minCommission"
                  value="100"
                  placeholder=" "
                  className="peer w-full px-3 pt-5 pb-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <label htmlFor="minCommission" className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-600">
                  Minimum Commission Amount (₹)
                </label>
              </div>
              <SelectBox
                label="Commission Calculation Method"
                value="subtotal"
                onChange={() => {}}
                options={[
                  { value: 'subtotal', label: 'On Subtotal (Before Tax)' },
                  { value: 'total', label: 'On Total (After Tax)' },
                ]}
              />
              <div className="flex justify-end pt-4">
                <Button variant="primary">Save Changes</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings
