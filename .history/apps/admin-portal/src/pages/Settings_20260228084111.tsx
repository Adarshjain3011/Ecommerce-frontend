import { useState } from 'react'
import { Input, SelectBox, Button, TextField, Checkbox } from '@ecom-b2b/ui'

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
              <Input label="Platform Name" value="ECOM B2B Platform" onChange={() => {}} />
              <Input label="Support Email" type="email" value="support@ecom-b2b.com" onChange={() => {}} />
              <Input label="Support Phone" value="+91 1234567890" onChange={() => {}} />
              <TextField label="Platform Description" value="Leading B2B and B2C e-commerce platform" onChange={() => {}} rows={3} />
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
              <Input label="API Key" value="rzp_test_1234567890" onChange={() => {}} />
              <Input label="API Secret" type="password" value="••••••••••••" onChange={() => {}} />
              <Checkbox label="Enable Test Mode" checked={true} onChange={() => {}} />
              <div className="flex justify-end pt-4">
                <Button variant="primary">Save Changes</Button>
              </div>
            </div>
          )}

          {/* Tax Settings Tab */}
          {activeTab === 'tax' && (
            <div className="space-y-6 max-w-2xl">
              <Input label="GST Rate (%)" type="number" value="18" onChange={() => {}} />
              <Input label="Tax Registration Number" value="29ABCDE1234F1Z5" onChange={() => {}} />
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
              <Input label="Subject" value="Order Confirmation - {{order_id}}" onChange={() => {}} />
              <TextField
                label="Email Body"
                value="Dear {{customer_name}}, Your order {{order_id}} has been confirmed."
                onChange={() => {}}
                rows={6}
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
              <Input label="Default Credit Limit (₹)" type="number" value="5000000" onChange={() => {}} />
              <Input label="Default Credit Period (days)" type="number" value="30" onChange={() => {}} />
              <Input label="Maximum Credit Period (days)" type="number" value="90" onChange={() => {}} />
              <Input label="Credit Interest Rate (% p.a.)" type="number" value="12" onChange={() => {}} />
              <Checkbox label="Auto-approve credit requests under limit" checked={false} onChange={() => {}} />
              <div className="flex justify-end pt-4">
                <Button variant="primary">Save Changes</Button>
              </div>
            </div>
          )}

          {/* Commission Settings Tab */}
          {activeTab === 'commission' && (
            <div className="space-y-6 max-w-2xl">
              <Input label="Global B2B Commission (%)" type="number" value="8" onChange={() => {}} />
              <Input label="Global B2C Commission (%)" type="number" value="12" onChange={() => {}} />
              <Input label="Minimum Commission Amount (₹)" type="number" value="100" onChange={() => {}} />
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
