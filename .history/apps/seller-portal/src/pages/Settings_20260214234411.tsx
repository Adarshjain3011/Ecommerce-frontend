import React, { useState } from 'react'
import { Card, Button, TextField, SelectBox, Checkbox, Modal, DataGrid } from '@ecom-b2b/ui'
import { isValidEmail, isValidPhone, isValidGST, isValidPincode } from '@ecom-b2b/utils'

type SettingsTab = 'profile' | 'security' | 'business' | 'notifications' | 'api'

interface ProfileErrors {
  businessName?: string
  email?: string
  phone?: string
  address?: string
  city?: string
  state?: string
  pincode?: string
}

interface SecurityErrors {
  currentPassword?: string
  newPassword?: string
  confirmPassword?: string
}

interface BusinessErrors {
  gst?: string
  pan?: string
  accountNumber?: string
  ifsc?: string
  accountHolder?: string
}

interface APIKey {
  id: string
  name: string
  key: string
  createdAt: string
  lastUsed: string
  status: 'active' | 'inactive'
}

const mockAPIKeys: APIKey[] = [
  {
    id: 'API001',
    name: 'Production API',
    key: 'sk_live_xxxxxxxxxxxxxxxx',
    createdAt: '2024-01-15T10:30:00Z',
    lastUsed: '2024-02-14T08:20:00Z',
    status: 'active',
  },
  {
    id: 'API002',
    name: 'Development API',
    key: 'sk_test_xxxxxxxxxxxxxxxx',
    createdAt: '2024-01-10T14:20:00Z',
    lastUsed: '2024-02-10T16:45:00Z',
    status: 'active',
  },
]

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile')
  const [loading, setLoading] = useState(false)
  const [showAPIModal, setShowAPIModal] = useState(false)
  const [newAPIKeyName, setNewAPIKeyName] = useState('')

  // Profile State
  const [profileData, setProfileData] = useState({
    businessName: 'Tech Store India',
    email: 'contact@techstore.com',
    phone: '9876543210',
    address: '123, MG Road',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001',
  })
  const [profileErrors, setProfileErrors] = useState<ProfileErrors>({})

  // Security State
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [securityErrors, setSecurityErrors] = useState<SecurityErrors>({})

  // Business State
  const [businessData, setBusinessData] = useState({
    gst: '29ABCDE1234F1Z5',
    pan: 'ABCDE1234F',
    accountNumber: '1234567890',
    ifsc: 'SBIN0001234',
    accountHolder: 'Tech Store India',
    bankName: 'State Bank of India',
  })
  const [businessErrors, setBusinessErrors] = useState<BusinessErrors>({})

  // Notification State
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    paymentAlerts: true,
    inventoryAlerts: true,
    promotionalEmails: false,
    smsNotifications: true,
    emailDigest: true,
  })

  // API Keys State
  const [apiKeys, setApiKeys] = useState<APIKey[]>(mockAPIKeys)

  // Validation Functions
  const validateProfile = (): boolean => {
    const errors: ProfileErrors = {}

    if (!profileData.businessName.trim()) {
      errors.businessName = 'Business name is required'
    } else if (profileData.businessName.length < 3) {
      errors.businessName = 'Business name must be at least 3 characters'
    }

    if (!profileData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!isValidEmail(profileData.email)) {
      errors.email = 'Invalid email address'
    }

    if (!profileData.phone.trim()) {
      errors.phone = 'Phone number is required'
    } else if (!isValidPhone(profileData.phone)) {
      errors.phone = 'Invalid phone number (must be 10 digits)'
    }

    if (!profileData.address.trim()) {
      errors.address = 'Address is required'
    } else if (profileData.address.length < 10) {
      errors.address = 'Address must be at least 10 characters'
    }

    if (!profileData.city.trim()) {
      errors.city = 'City is required'
    }

    if (!profileData.state.trim()) {
      errors.state = 'State is required'
    }

    if (!profileData.pincode.trim()) {
      errors.pincode = 'Pincode is required'
    } else if (!isValidPincode(profileData.pincode)) {
      errors.pincode = 'Invalid pincode (must be 6 digits)'
    }

    setProfileErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validateSecurity = (): boolean => {
    const errors: SecurityErrors = {}

    if (!securityData.currentPassword) {
      errors.currentPassword = 'Current password is required'
    }

    if (!securityData.newPassword) {
      errors.newPassword = 'New password is required'
    } else if (securityData.newPassword.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters'
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(securityData.newPassword)) {
      errors.newPassword = 'Password must contain uppercase, lowercase, and number'
    }

    if (!securityData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password'
    } else if (securityData.newPassword !== securityData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    setSecurityErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validateBusiness = (): boolean => {
    const errors: BusinessErrors = {}

    if (businessData.gst && !isValidGST(businessData.gst)) {
      errors.gst = 'Invalid GST number format'
    }

    if (businessData.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(businessData.pan)) {
      errors.pan = 'Invalid PAN format (e.g., ABCDE1234F)'
    }

    if (!businessData.accountNumber) {
      errors.accountNumber = 'Account number is required'
    } else if (!/^\d{9,18}$/.test(businessData.accountNumber)) {
      errors.accountNumber = 'Invalid account number'
    }

    if (!businessData.ifsc) {
      errors.ifsc = 'IFSC code is required'
    } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(businessData.ifsc)) {
      errors.ifsc = 'Invalid IFSC code format'
    }

    if (!businessData.accountHolder.trim()) {
      errors.accountHolder = 'Account holder name is required'
    }

    setBusinessErrors(errors)
    return Object.keys(errors).length === 0
  }

  // Save Handlers
  const handleSaveProfile = async () => {
    if (!validateProfile()) return

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Profile updated:', profileData)
      alert('Profile updated successfully!')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSecurity = async () => {
    if (!validateSecurity()) return

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Password changed')
      setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      alert('Password changed successfully!')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveBusiness = async () => {
    if (!validateBusiness()) return

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Business settings updated:', businessData)
      alert('Business settings updated successfully!')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveNotifications = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Notifications updated:', notifications)
      alert('Notification preferences updated successfully!')
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateAPIKey = async () => {
    if (!newAPIKeyName.trim()) {
      alert('Please enter a name for the API key')
      return
    }

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const newKey: APIKey = {
        id: `API${String(apiKeys.length + 1).padStart(3, '0')}`,
        name: newAPIKeyName,
        key: `sk_live_${Math.random().toString(36).substring(2, 18)}`,
        createdAt: new Date().toISOString(),
        lastUsed: 'Never',
        status: 'active',
      }
      setApiKeys([...apiKeys, newKey])
      setNewAPIKeyName('')
      setShowAPIModal(false)
      alert('API key generated successfully!')
    } finally {
      setLoading(false)
    }
  }

  const handleRevokeAPIKey = async (id: string) => {
    if (!confirm('Are you sure you want to revoke this API key? This action cannot be undone.')) {
      return
    }

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      setApiKeys(apiKeys.filter(key => key.id !== id))
      alert('API key revoked successfully!')
    } finally {
      setLoading(false)
    }
  }

  // API Keys Table Columns
  const apiKeysColumns = [
    {
      key: 'name',
      title: 'Name',
      render: (apiKey: APIKey) => (
        <span className="font-medium text-gray-900">{apiKey.name}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'key',
      title: 'API Key',
      render: (apiKey: APIKey) => (
        <div className="flex items-center gap-2">
          <code className="px-3 py-1 bg-gray-100 rounded text-sm font-mono text-gray-700">
            {apiKey.key}
          </code>
          <button
            onClick={() => {
              navigator.clipboard.writeText(apiKey.key)
              alert('API key copied to clipboard!')
            }}
            className="p-1 text-gray-400 hover:text-gray-600"
            title="Copy to clipboard"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'created',
      title: 'Created',
      render: (apiKey: APIKey) => (
        <span className="text-gray-700">{new Date(apiKey.createdAt).toLocaleDateString()}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'lastUsed',
      title: 'Last Used',
      render: (apiKey: APIKey) => (
        <span className="text-gray-700">
          {apiKey.lastUsed === 'Never' ? 'Never' : new Date(apiKey.lastUsed).toLocaleDateString()}
        </span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'status',
      title: 'Status',
      render: (apiKey: APIKey) => (
        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
          apiKey.status === 'active' 
            ? 'bg-green-100 text-green-700' 
            : 'bg-gray-100 text-gray-700'
        }`}>
          {apiKey.status === 'active' ? 'Active' : 'Inactive'}
        </span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (apiKey: APIKey) => (
        <button
          onClick={() => handleRevokeAPIKey(apiKey.id)}
          className="text-red-600 hover:text-red-800 font-medium text-sm"
        >
          Revoke
        </button>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
  ]

  const tabs = [
    { id: 'profile' as SettingsTab, label: 'Profile', icon: '👤' },
    { id: 'security' as SettingsTab, label: 'Security', icon: '🔒' },
    { id: 'business' as SettingsTab, label: 'Business', icon: '🏢' },
    { id: 'notifications' as SettingsTab, label: 'Notifications', icon: '🔔' },
    { id: 'api' as SettingsTab, label: 'API Keys', icon: '🔑' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Manage your account and business settings</p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px space-x-8">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Profile Settings */}
        {activeTab === 'profile' && (
          <Card className="border border-gray-200">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Profile Information</h2>
              <p className="text-sm text-gray-600">Update your business profile and contact details</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); handleSaveProfile() }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField
                  label="Business Name"
                  value={profileData.businessName}
                  onChange={(e) => {
                    setProfileData({ ...profileData, businessName: e.target.value })
                    setProfileErrors({ ...profileErrors, businessName: undefined })
                  }}
                  error={profileErrors.businessName}
                  required
                />
                <TextField
                  label="Email Address"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => {
                    setProfileData({ ...profileData, email: e.target.value })
                    setProfileErrors({ ...profileErrors, email: undefined })
                  }}
                  error={profileErrors.email}
                  required
                />
                <TextField
                  label="Phone Number"
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => {
                    setProfileData({ ...profileData, phone: e.target.value })
                    setProfileErrors({ ...profileErrors, phone: undefined })
                  }}
                  error={profileErrors.phone}
                  required
                />
                <TextField
                  label="Pincode"
                  value={profileData.pincode}
                  onChange={(e) => {
                    setProfileData({ ...profileData, pincode: e.target.value })
                    setProfileErrors({ ...profileErrors, pincode: undefined })
                  }}
                  error={profileErrors.pincode}
                  required
                />
              </div>
              <TextField
                label="Address"
                value={profileData.address}
                onChange={(e) => {
                  setProfileData({ ...profileData, address: e.target.value })
                  setProfileErrors({ ...profileErrors, address: undefined })
                }}
                error={profileErrors.address}
                required
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField
                  label="City"
                  value={profileData.city}
                  onChange={(e) => {
                    setProfileData({ ...profileData, city: e.target.value })
                    setProfileErrors({ ...profileErrors, city: undefined })
                  }}
                  error={profileErrors.city}
                  required
                />
                <SelectBox
                  label="State"
                  options={[
                    { value: 'Karnataka', label: 'Karnataka' },
                    { value: 'Maharashtra', label: 'Maharashtra' },
                    { value: 'Tamil Nadu', label: 'Tamil Nadu' },
                    { value: 'Delhi', label: 'Delhi' },
                    { value: 'Gujarat', label: 'Gujarat' },
                  ]}
                  value={profileData.state}
                  onChange={(e) => {
                    setProfileData({ ...profileData, state: e.target.value })
                    setProfileErrors({ ...profileErrors, state: undefined })
                  }}
                  error={profileErrors.state}
                  required
                />
              </div>
              <div className="flex justify-end pt-4 border-t">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Security Settings */}
        {activeTab === 'security' && (
          <Card className="border border-gray-200">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Security Settings</h2>
              <p className="text-sm text-gray-600">Update your password and security preferences</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); handleSaveSecurity() }} className="space-y-6">
              <div className="max-w-md space-y-6">
                <TextField
                  label="Current Password"
                  type="password"
                  value={securityData.currentPassword}
                  onChange={(e) => {
                    setSecurityData({ ...securityData, currentPassword: e.target.value })
                    setSecurityErrors({ ...securityErrors, currentPassword: undefined })
                  }}
                  error={securityErrors.currentPassword}
                  required
                />
                <TextField
                  label="New Password"
                  type="password"
                  value={securityData.newPassword}
                  onChange={(e) => {
                    setSecurityData({ ...securityData, newPassword: e.target.value })
                    setSecurityErrors({ ...securityErrors, newPassword: undefined })
                  }}
                  error={securityErrors.newPassword}
                  required
                />
                <TextField
                  label="Confirm New Password"
                  type="password"
                  value={securityData.confirmPassword}
                  onChange={(e) => {
                    setSecurityData({ ...securityData, confirmPassword: e.target.value })
                    setSecurityErrors({ ...securityErrors, confirmPassword: undefined })
                  }}
                  error={securityErrors.confirmPassword}
                  required
                />
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-700 font-medium mb-2">Password Requirements:</p>
                  <ul className="text-sm text-blue-600 space-y-1 list-disc list-inside">
                    <li>At least 8 characters long</li>
                    <li>Contains uppercase and lowercase letters</li>
                    <li>Contains at least one number</li>
                  </ul>
                </div>
              </div>
              <div className="flex justify-end pt-4 border-t">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Updating...' : 'Update Password'}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Business Settings */}
        {activeTab === 'business' && (
          <Card className="border border-gray-200">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Business Settings</h2>
              <p className="text-sm text-gray-600">Manage your business and banking information</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); handleSaveBusiness() }} className="space-y-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Tax Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TextField
                      label="GST Number"
                      value={businessData.gst}
                      onChange={(e) => {
                        setBusinessData({ ...businessData, gst: e.target.value.toUpperCase() })
                        setBusinessErrors({ ...businessErrors, gst: undefined })
                      }}
                      error={businessErrors.gst}
                      placeholder="29ABCDE1234F1Z5"
                    />
                    <TextField
                      label="PAN Number"
                      value={businessData.pan}
                      onChange={(e) => {
                        setBusinessData({ ...businessData, pan: e.target.value.toUpperCase() })
                        setBusinessErrors({ ...businessErrors, pan: undefined })
                      }}
                      error={businessErrors.pan}
                      placeholder="ABCDE1234F"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Bank Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TextField
                      label="Account Holder Name"
                      value={businessData.accountHolder}
                      onChange={(e) => {
                        setBusinessData({ ...businessData, accountHolder: e.target.value })
                        setBusinessErrors({ ...businessErrors, accountHolder: undefined })
                      }}
                      error={businessErrors.accountHolder}
                      required
                    />
                    <TextField
                      label="Bank Name"
                      value={businessData.bankName}
                      onChange={(e) => {
                        setBusinessData({ ...businessData, bankName: e.target.value })
                      }}
                      required
                    />
                    <TextField
                      label="Account Number"
                      value={businessData.accountNumber}
                      onChange={(e) => {
                        setBusinessData({ ...businessData, accountNumber: e.target.value })
                        setBusinessErrors({ ...businessErrors, accountNumber: undefined })
                      }}
                      error={businessErrors.accountNumber}
                      required
                    />
                    <TextField
                      label="IFSC Code"
                      value={businessData.ifsc}
                      onChange={(e) => {
                        setBusinessData({ ...businessData, ifsc: e.target.value.toUpperCase() })
                        setBusinessErrors({ ...businessErrors, ifsc: undefined })
                      }}
                      error={businessErrors.ifsc}
                      placeholder="SBIN0001234"
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-4 border-t">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Notification Settings */}
        {activeTab === 'notifications' && (
          <Card className="border border-gray-200">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Notification Preferences</h2>
              <p className="text-sm text-gray-600">Choose how you want to receive notifications</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); handleSaveNotifications() }} className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <Checkbox
                    checked={notifications.orderUpdates}
                    onChange={(e) => setNotifications({ ...notifications, orderUpdates: e.target.checked })}
                    label="Order Updates"
                  />
                  <div className="ml-8">
                    <p className="text-sm text-gray-600">Get notified about order status changes</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Checkbox
                    checked={notifications.paymentAlerts}
                    onChange={(e) => setNotifications({ ...notifications, paymentAlerts: e.target.checked })}
                    label="Payment Alerts"
                  />
                  <div className="ml-8">
                    <p className="text-sm text-gray-600">Receive alerts for payment transactions</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Checkbox
                    checked={notifications.inventoryAlerts}
                    onChange={(e) => setNotifications({ ...notifications, inventoryAlerts: e.target.checked })}
                    label="Inventory Alerts"
                  />
                  <div className="ml-8">
                    <p className="text-sm text-gray-600">Get notified about low stock levels</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Checkbox
                    checked={notifications.smsNotifications}
                    onChange={(e) => setNotifications({ ...notifications, smsNotifications: e.target.checked })}
                    label="SMS Notifications"
                  />
                  <div className="ml-8">
                    <p className="text-sm text-gray-600">Receive important updates via SMS</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Checkbox
                    checked={notifications.emailDigest}
                    onChange={(e) => setNotifications({ ...notifications, emailDigest: e.target.checked })}
                    label="Email Digest"
                  />
                  <div className="ml-8">
                    <p className="text-sm text-gray-600">Weekly summary of your business activity</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Checkbox
                    checked={notifications.promotionalEmails}
                    onChange={(e) => setNotifications({ ...notifications, promotionalEmails: e.target.checked })}
                    label="Promotional Emails"
                  />
                  <div className="ml-8">
                    <p className="text-sm text-gray-600">Receive promotional offers and updates</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-4 border-t">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : 'Save Preferences'}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* API Keys */}
        {activeTab === 'api' && (
          <div className="space-y-6">
            <Card className="border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">API Keys</h2>
                  <p className="text-sm text-gray-600">Manage your API keys for integrations</p>
                </div>
                <Button onClick={() => setShowAPIModal(true)}>
                  Generate New Key
                </Button>
              </div>

              <DataGrid
                columns={apiKeysColumns}
                data={apiKeys}
                emptyMessage="No API keys found"
                emptyDescription="Generate your first API key to get started"
                className="bg-white"
              />

              <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex gap-2">
                  <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-amber-800 mb-1">Keep your API keys secure</p>
                    <p className="text-sm text-amber-700">Never share your API keys publicly. Store them securely and rotate them regularly.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Generate API Key Modal */}
      <Modal 
        isOpen={showAPIModal} 
        onClose={() => setShowAPIModal(false)}
        title="Generate New API Key"
      >
        <form onSubmit={(e) => { e.preventDefault(); handleGenerateAPIKey() }} className="space-y-4">
          <TextField
            label="Key Name"
            value={newAPIKeyName}
            onChange={(e) => setNewAPIKeyName(e.target.value)}
            placeholder="e.g., Production API, Development API"
            required
          />
          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-700">
              Give your API key a descriptive name to help you identify it later.
            </p>
          </div>
          <div className="flex gap-3 justify-end pt-4 border-t">
            <Button 
              type="button"
              variant="secondary"
              onClick={() => setShowAPIModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Generating...' : 'Generate Key'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Settings
