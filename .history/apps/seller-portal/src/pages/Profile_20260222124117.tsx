import React, { useState } from 'react'
import { Card, Button, TextField, SelectBox, Checkbox, Modal } from '@ecom-b2b/ui'
import { isValidEmail, isValidPhone, isValidGST, isValidPincode } from '@ecom-b2b/utils'

type ProfileTab = 'profile' | 'security' | 'business' | 'notifications'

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
}

interface BankAccount {
  id: string
  accountHolderName: string
  bankName: string
  accountNumber: string
  ifscCode: string
  branchName: string
  accountType: 'savings' | 'current'
  upiId?: string
  isPrimary: boolean
}

interface BankAccountFormData {
  accountHolderName: string
  bankName: string
  accountNumber: string
  confirmAccountNumber: string
  ifscCode: string
  branchName: string
  accountType: 'savings' | 'current'
  upiId: string
}

interface BankAccountErrors {
  accountHolderName?: string
  bankName?: string
  accountNumber?: string
  confirmAccountNumber?: string
  ifscCode?: string
  branchName?: string
  accountType?: string
  upiId?: string
}

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('profile')
  const [loading, setLoading] = useState(false)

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
  })
  const [businessErrors, setBusinessErrors] = useState<BusinessErrors>({})

  // Bank Accounts State
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([
    {
      id: 'BA001',
      accountHolderName: 'Tech Store India',
      bankName: 'State Bank of India',
      accountNumber: '1234567890',
      ifscCode: 'SBIN0001234',
      branchName: 'MG Road Branch',
      accountType: 'current',
      upiId: 'techstore@sbi',
      isPrimary: true,
    },
  ])
  const [showBankModal, setShowBankModal] = useState(false)
  const [editingBankId, setEditingBankId] = useState<string | null>(null)
  const [bankFormData, setBankFormData] = useState<BankAccountFormData>({
    accountHolderName: '',
    bankName: '',
    accountNumber: '',
    confirmAccountNumber: '',
    ifscCode: '',
    branchName: '',
    accountType: 'savings',
    upiId: '',
  })
  const [bankFormErrors, setBankFormErrors] = useState<BankAccountErrors>({})

  // Notification State
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    paymentAlerts: true,
    inventoryAlerts: true,
    promotionalEmails: false,
    smsNotifications: true,
    emailDigest: true,
  })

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

    setBusinessErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validateBankForm = (): boolean => {
    const errors: BankAccountErrors = {}

    if (!bankFormData.accountHolderName.trim()) {
      errors.accountHolderName = 'Account holder name is required'
    } else if (bankFormData.accountHolderName.length < 3) {
      errors.accountHolderName = 'Name must be at least 3 characters'
    }

    if (!bankFormData.bankName.trim()) {
      errors.bankName = 'Bank name is required'
    }

    if (!bankFormData.accountNumber.trim()) {
      errors.accountNumber = 'Account number is required'
    } else if (!/^\d{9,18}$/.test(bankFormData.accountNumber)) {
      errors.accountNumber = 'Account number must be 9-18 digits'
    }

    if (!bankFormData.confirmAccountNumber.trim()) {
      errors.confirmAccountNumber = 'Please confirm account number'
    } else if (bankFormData.accountNumber !== bankFormData.confirmAccountNumber) {
      errors.confirmAccountNumber = 'Account numbers do not match'
    }

    if (!bankFormData.ifscCode.trim()) {
      errors.ifscCode = 'IFSC code is required'
    } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(bankFormData.ifscCode)) {
      errors.ifscCode = 'Invalid IFSC format (e.g., SBIN0001234)'
    }

    if (!bankFormData.branchName.trim()) {
      errors.branchName = 'Branch name is required'
    }

    if (bankFormData.upiId && !/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(bankFormData.upiId)) {
      errors.upiId = 'Invalid UPI ID format (e.g., name@bank)'
    }

    setBankFormErrors(errors)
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

  // Bank Account Handlers
  const handleOpenBankModal = (bankId?: string) => {
    if (bankId) {
      const bank = bankAccounts.find(b => b.id === bankId)
      if (bank) {
        setBankFormData({
          accountHolderName: bank.accountHolderName,
          bankName: bank.bankName,
          accountNumber: bank.accountNumber,
          confirmAccountNumber: bank.accountNumber,
          ifscCode: bank.ifscCode,
          branchName: bank.branchName,
          accountType: bank.accountType,
          upiId: bank.upiId || '',
        })
        setEditingBankId(bankId)
      }
    } else {
      setBankFormData({
        accountHolderName: '',
        bankName: '',
        accountNumber: '',
        confirmAccountNumber: '',
        ifscCode: '',
        branchName: '',
        accountType: 'savings',
        upiId: '',
      })
      setEditingBankId(null)
    }
    setBankFormErrors({})
    setShowBankModal(true)
  }

  const handleCloseBankModal = () => {
    setShowBankModal(false)
    setEditingBankId(null)
    setBankFormData({
      accountHolderName: '',
      bankName: '',
      accountNumber: '',
      confirmAccountNumber: '',
      ifscCode: '',
      branchName: '',
      accountType: 'savings',
      upiId: '',
    })
    setBankFormErrors({})
  }

  const handleSaveBankAccount = async () => {
    if (!validateBankForm()) return

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      if (editingBankId) {
        // Update existing bank account
        setBankAccounts(bankAccounts.map(bank =>
          bank.id === editingBankId
            ? {
                ...bank,
                accountHolderName: bankFormData.accountHolderName,
                bankName: bankFormData.bankName,
                accountNumber: bankFormData.accountNumber,
                ifscCode: bankFormData.ifscCode,
                branchName: bankFormData.branchName,
                accountType: bankFormData.accountType,
                upiId: bankFormData.upiId || undefined,
              }
            : bank
        ))
        alert('Bank account updated successfully!')
      } else {
        // Add new bank account
        const newBank: BankAccount = {
          id: `BA${String(bankAccounts.length + 1).padStart(3, '0')}`,
          accountHolderName: bankFormData.accountHolderName,
          bankName: bankFormData.bankName,
          accountNumber: bankFormData.accountNumber,
          ifscCode: bankFormData.ifscCode,
          branchName: bankFormData.branchName,
          accountType: bankFormData.accountType,
          upiId: bankFormData.upiId || undefined,
          isPrimary: bankAccounts.length === 0, // First account is primary by default
        }
        setBankAccounts([...bankAccounts, newBank])
        alert('Bank account added successfully!')
      }

      handleCloseBankModal()
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteBankAccount = async (bankId: string) => {
    const bank = bankAccounts.find(b => b.id === bankId)
    if (!bank) return

    if (!confirm(`Are you sure you want to delete the bank account for ${bank.bankName}?`)) {
      return
    }

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      const updatedBanks = bankAccounts.filter(b => b.id !== bankId)
      
      // If deleted account was primary, make the first remaining account primary
      if (bank.isPrimary && updatedBanks.length > 0) {
        updatedBanks[0].isPrimary = true
      }
      
      setBankAccounts(updatedBanks)
      alert('Bank account deleted successfully!')
    } finally {
      setLoading(false)
    }
  }

  const handleSetPrimaryBank = async (bankId: string) => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      setBankAccounts(bankAccounts.map(bank => ({
        ...bank,
        isPrimary: bank.id === bankId,
      })))
      alert('Primary bank account updated successfully!')
    } finally {
      setLoading(false)
    }
  }

  const maskAccountNumber = (accountNumber: string): string => {
    if (accountNumber.length <= 4) return accountNumber
    return 'XXXX' + accountNumber.slice(-4)
  }

  const tabs = [
    { id: 'profile' as ProfileTab, label: 'Profile', icon: '👤' },
    { id: 'security' as ProfileTab, label: 'Security', icon: '🔒' },
    { id: 'business' as ProfileTab, label: 'Business', icon: '🏢' },
    { id: 'notifications' as ProfileTab, label: 'Notifications', icon: '🔔' },
  ]

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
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
    </div>
  )
}

export default Profile
