import React, { useState } from 'react'
import { Button, TextField, SelectBox, Checkbox, Modal } from '@ecom-b2b/ui'
import { validationRules, toastr, confirmAction } from '@ecom-b2b/utils'
import { z } from 'zod'

type ProfileTab = 'profile' | 'security' | 'business' | 'bank-details' | 'notifications'

interface ProfileErrors {
  email?: string
  phone?: string
  address?: string
  city?: string
  state?: string
  pincode?: string
}

interface ProfileDetail {
  id: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  isPrimary: boolean
}

interface ProfileDetailFormData {
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  isPrimary: boolean
}

interface SecurityErrors {
  currentPassword?: string
  newPassword?: string
  confirmPassword?: string
}

interface BusinessErrors {
  businessName?: string
  gst?: string
  pan?: string
}

interface BankAccount {
  id: string
  accountHolderName: string
  bankName: string
  accountNumber: string
  ifscCode: string
  branchName?: string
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
  branchName?: string
  accountType: 'savings' | 'current'
  upiId?: string
  isPrimary: boolean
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
  const [profiles, setProfiles] = useState<ProfileDetail[]>([
    {
      id: 'PD001',
      email: 'contact@techstore.com',
      phone: '9876543210',
      address: '123, MG Road',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      isPrimary: true,
    },
  ])
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [profileFormData, setProfileFormData] = useState<ProfileDetailFormData>({
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    isPrimary: false,
  })
  const [profileFormErrors, setProfileFormErrors] = useState<ProfileErrors>({})
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null)

  // Security State
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [securityErrors, setSecurityErrors] = useState<SecurityErrors>({})

  // Business State
  const [businessData, setBusinessData] = useState({
    businessName: 'Tech Store India',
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
      // branchName: 'MG Road Branch',
      accountType: 'current',
      upiId: 'techstore@sbi',
      isPrimary: true,
    },
  ])
  const [editingBankId, setEditingBankId] = useState<string | null>(null)
  const [isBankModalOpen, setIsBankModalOpen] = useState(false)
  const [bankFormData, setBankFormData] = useState<BankAccountFormData>({
    accountHolderName: '',
    bankName: '',
    accountNumber: '',
    confirmAccountNumber: '',
    ifscCode: '',
    branchName: '',
    accountType: 'savings',
    upiId: '',
    isPrimary: false,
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
    const profileSchema = z.object({
      email: validationRules.email,
      phone: validationRules.phone,
      address: validationRules.address,
      city: validationRules.city,
      state: validationRules.state,
      pincode: validationRules.pincode,
    })

    const result = profileSchema.safeParse(profileFormData)
    if (!result.success) {
      const errors: ProfileErrors = {}
      result.error.issues.forEach(issue => {
        const path = issue.path[0] as keyof ProfileErrors
        if (!errors[path]) {
          errors[path] = issue.message
        }
      })
      setProfileFormErrors(errors)
      return false
    }

    setProfileFormErrors({})
    return true
  }

  const validateSecurity = (): boolean => {
    const securitySchema = z.object({
      currentPassword: z.string().min(1, 'Current password is required'),
      newPassword: validationRules.password,
      confirmPassword: validationRules.confirmPassword,
    }).superRefine((data, ctx) => {
      if (data.newPassword !== data.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['confirmPassword'],
          message: 'Passwords do not match',
        })
      }
    })

    const result = securitySchema.safeParse(securityData)
    if (!result.success) {
      const errors: SecurityErrors = {}
      result.error.issues.forEach(issue => {
        const path = issue.path[0] as keyof SecurityErrors
        if (!errors[path]) {
          errors[path] = issue.message
        }
      })
      setSecurityErrors(errors)
      return false
    }

    setSecurityErrors({})
    return true
  }

  const validateBusiness = (): boolean => {
    const businessSchema = z.object({
      businessName: validationRules.name.min(3, 'Business name must be at least 3 characters'),
      gst: validationRules.gst,
      pan: validationRules.pan,
    })

    const result = businessSchema.safeParse(businessData)
    if (!result.success) {
      const errors: BusinessErrors = {}
      result.error.issues.forEach(issue => {
        const path = issue.path[0] as keyof BusinessErrors
        if (!errors[path]) {
          errors[path] = issue.message
        }
      })
      setBusinessErrors(errors)
      return false
    }

    setBusinessErrors({})
    return true
  }

  const validateBankForm = (): boolean => {
    const bankSchema = z.object({
      accountHolderName: validationRules.name.min(3, 'Name must be at least 3 characters'),
      bankName: z.string().trim().min(1, 'Bank name is required'),
      accountNumber: validationRules.accountNumber,
      confirmAccountNumber: z.string().trim().min(1, 'Please confirm account number'),
      ifscCode: validationRules.ifsc,
      accountType: z.enum(['savings', 'current']),
    }).superRefine((data, ctx) => {
      if (data.accountNumber !== data.confirmAccountNumber) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['confirmAccountNumber'],
          message: 'Account numbers do not match',
        })
      }
    })

    const result = bankSchema.safeParse(bankFormData)
    if (!result.success) {
      const errors: BankAccountErrors = {}
      result.error.issues.forEach(issue => {
        const path = issue.path[0] as keyof BankAccountErrors
        if (!errors[path]) {
          errors[path] = issue.message
        }
      })
      setBankFormErrors(errors)
      return false
    }

    setBankFormErrors({})
    return true
  }

  // Save Handlers
  // Profile Detail Handlers
  const handleTransitionToProfileTab = (profileId?: string) => {
    if (profileId) {
      const profile = profiles.find(p => p.id === profileId)
      if (profile) {
        setProfileFormData({
          email: profile.email,
          phone: profile.phone,
          address: profile.address,
          city: profile.city,
          state: profile.state,
          pincode: profile.pincode,
          isPrimary: profile.isPrimary,
        })
        setEditingProfileId(profileId)
      }
    } else {
      setProfileFormData({
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        isPrimary: profiles.length === 0,
      })
      setEditingProfileId(null)
    }
    setProfileFormErrors({})
    setIsProfileModalOpen(true)
  }

  const handleCloseProfileModal = () => {
    setEditingProfileId(null)
    setProfileFormData({
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      isPrimary: false,
    })
    setProfileFormErrors({})
    setIsProfileModalOpen(false)
  }

  const handleSaveProfileDetail = async () => {
    if (!validateProfile()) {
      toastr.warning('Please resolve profile details validation errors.', 'Validation Warning')
      return
    }

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      if (editingProfileId) {
        // Update existing profile detail
        setProfiles(profiles.map(prof =>
          prof.id === editingProfileId
            ? {
              ...prof,
              email: profileFormData.email,
              phone: profileFormData.phone,
              address: profileFormData.address,
              city: profileFormData.city,
              state: profileFormData.state,
              pincode: profileFormData.pincode,
              isPrimary: profileFormData.isPrimary,
            }
            : profileFormData.isPrimary ? { ...prof, isPrimary: false } : prof
        ))
        toastr.success('Profile details updated successfully', 'Success')
      } else {
        // Add new profile detail
        const newProfile: ProfileDetail = {
          id: `PD${String(profiles.length + 1).padStart(3, '0')}`,
          email: profileFormData.email,
          phone: profileFormData.phone,
          address: profileFormData.address,
          city: profileFormData.city,
          state: profileFormData.state,
          pincode: profileFormData.pincode,
          isPrimary: profileFormData.isPrimary || profiles.length === 0,
        }
        // If new profile is primary, unset others
        const updatedProfiles = profileFormData.isPrimary
          ? profiles.map(p => ({ ...p, isPrimary: false }))
          : profiles
        setProfiles([...updatedProfiles, newProfile])
        toastr.success('Profile details added successfully', 'Success')
      }

      handleCloseProfileModal()
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProfileDetail = async (profileId: string) => {
    const profile = profiles.find(p => p.id === profileId)
    if (!profile) return

    const result = await confirmAction({
      title: 'Delete Profile Detail',
      text: `Are you sure you want to delete the profile for ${profile.email}?`,
      confirmButtonText: 'Yes, Delete'
    })
    if (!result.isConfirmed) return

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      const updatedProfiles = profiles.filter(p => p.id !== profileId)

      // If deleted active profile was primary, make the first remaining profile primary
      if (profile.isPrimary && updatedProfiles.length > 0) {
        updatedProfiles[0].isPrimary = true
      }

      setProfiles(updatedProfiles)
      toastr.success('Profile details deleted successfully', 'Success')
    } finally {
      setLoading(false)
    }
  }

  const handleSetPrimaryProfile = async (profileId: string) => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      setProfiles(profiles.map(prof => ({
        ...prof,
        isPrimary: prof.id === profileId,
      })))
      toastr.success('Primary profile updated successfully', 'Success')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSecurity = async () => {
    if (!validateSecurity()) {
      toastr.warning('Please resolve security validation errors.', 'Validation Warning')
      return
    }

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Password changed')
      setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      toastr.success('Password changed successfully', 'Success')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveBusiness = async () => {
    if (!validateBusiness()) {
      toastr.warning('Please resolve business validation errors.', 'Validation Warning')
      return
    }

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Business settings updated:', businessData)
      toastr.success('Business settings updated successfully', 'Success')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveNotifications = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Notifications updated:', notifications)
      toastr.success('Notification preferences updated successfully', 'Success')
    } finally {
      setLoading(false)
    }
  }

  // Bank Account Handlers
  const handleTransitionToBankTab = (bankId?: string) => {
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
          isPrimary: bank.isPrimary,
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
        isPrimary: bankAccounts.length === 0,
      })
      setEditingBankId(null)
    }
    setBankFormErrors({})
    setActiveTab('bank-details')
    setIsBankModalOpen(true)
  }

  const handleCloseBankModal = () => {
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
      isPrimary: false,
    })
    setBankFormErrors({})
    setIsBankModalOpen(false)
  }

  const handleSaveBankAccount = async () => {
    if (!validateBankForm()) {
      toastr.warning('Please resolve bank details validation errors.', 'Validation Warning')
      return
    }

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
              isPrimary: bankFormData.isPrimary,
            }
            : bankFormData.isPrimary ? { ...bank, isPrimary: false } : bank
        ))
        toastr.success('Bank account updated successfully', 'Success')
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
          isPrimary: bankFormData.isPrimary || bankAccounts.length === 0,
        }
        // If new account is primary, unset others
        const updatedAccounts = bankFormData.isPrimary
          ? bankAccounts.map(b => ({ ...b, isPrimary: false }))
          : bankAccounts
        setBankAccounts([...updatedAccounts, newBank])
        toastr.success('Bank account added successfully', 'Success')
      }

      handleCloseBankModal()
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteBankAccount = async (bankId: string) => {
    const bank = bankAccounts.find(b => b.id === bankId)
    if (!bank) return

    const result = await confirmAction({
      title: 'Delete Bank Account',
      text: `Are you sure you want to delete the bank account for ${bank.bankName}?`,
      confirmButtonText: 'Yes, Delete'
    })
    if (!result.isConfirmed) return

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      const updatedBanks = bankAccounts.filter(b => b.id !== bankId)

      // If deleted account was primary, make the first remaining account primary
      if (bank.isPrimary && updatedBanks.length > 0) {
        updatedBanks[0].isPrimary = true
      }

      setBankAccounts(updatedBanks)
      toastr.success('Bank account deleted successfully', 'Success')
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
      toastr.success('Primary bank account updated successfully', 'Success')
    } finally {
      setLoading(false)
    }
  }

  const maskAccountNumber = (accountNumber: string): string => {
    if (accountNumber.length <= 4) return accountNumber
    return 'XXXX XXXX ' + accountNumber.slice(-4)
  }

  const tabs = [
    { id: 'profile' as ProfileTab, label: 'Profile', icon: '👤' },
    { id: 'security' as ProfileTab, label: 'Security', icon: '🔒' },
    { id: 'business' as ProfileTab, label: 'Business', icon: '🏢' },
    { id: 'bank-details' as ProfileTab, label: 'Bank Details', icon: '🏦' },
    { id: 'notifications' as ProfileTab, label: 'Notifications', icon: '🔔' },
  ]

  return (
    <div className="p-6">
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
                className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab.id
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
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Profile Information</h2>
              <p className="text-sm text-gray-600">
                Manage your business profiles and contact details
              </p>
            </div>
            <div className="flex-shrink-0">
              <button
                type="button"
                onClick={() => handleTransitionToProfileTab()}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Profile Detail
              </button>
            </div>
          </div>

          {/* Profile Details List */}
          <div className="w-full space-y-4">
            {profiles.length === 0 ? (
              <div className="p-8 text-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-gray-600">No profile details added yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-6 w-full">
                {profiles.map(profile => (
                  <div
                    key={profile.id}
                    className="col-span-12 bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow w-full flex flex-col justify-between"
                  >
                    {/* Profile Header with Primary Badge */}


                    {/* Profile details */}
                    <div className="border-t border-b border-gray-100 py-4 mb-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">Email Address</span>
                        <span className="font-semibold text-gray-900 truncate" title={profile.email}>
                          {profile.email}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">Phone Number</span>
                        <span className="font-semibold text-gray-900 truncate">
                          {profile.phone}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">Address</span>
                        <span className="font-semibold text-gray-900 truncate" title={profile.address}>
                          {profile.address}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">City</span>
                        <span className="font-semibold text-gray-900">{profile.city}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">State</span>
                        <span className="font-semibold text-gray-900">{profile.state}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">Pincode</span>
                        <span className="font-semibold text-gray-900 font-mono">{profile.pincode}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-3 pt-3 mt-auto border-t border-gray-100">
                      {!profile.isPrimary && (
                        <button
                          type="button"
                          onClick={() => handleSetPrimaryProfile(profile.id)}
                          className="px-4 py-2 text-sm font-semibold text-green-700 hover:text-green-800 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
                        >
                          Set Primary
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleTransitionToProfileTab(profile.id)}
                        className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProfileDetail(profile.id)}
                        className="px-4 py-2 text-sm font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={profile.isPrimary}
                        title={profile.isPrimary ? 'Cannot delete the primary profile' : ''}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modal popup for Add/Edit Profile Details */}
          {isProfileModalOpen && (
            <Modal
              isOpen={isProfileModalOpen}
              onClose={handleCloseProfileModal}
              title={editingProfileId ? 'Edit Profile Detail' : 'Add Profile Detail'}
              size="2xl"
            >
              <form onSubmit={(e) => { e.preventDefault(); handleSaveProfileDetail() }} noValidate className="space-y-6">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 mb-3">Profile Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <TextField
                      label="Email Address"
                      type="email"
                      value={profileFormData.email}
                      onChange={(e) => {
                        setProfileFormData({ ...profileFormData, email: e.target.value })
                        setProfileFormErrors({ ...profileFormErrors, email: undefined })
                      }}
                      error={profileFormErrors.email}
                      placeholder="seller@example.com"
                      maxLength={100}
                      required
                      colSize={6}
                    />
                    <TextField
                      label="Phone Number"
                      type="tel"
                      value={profileFormData.phone}
                      onChange={(e) => {
                        setProfileFormData({ ...profileFormData, phone: e.target.value.replace(/\D/g, '') })
                        setProfileFormErrors({ ...profileFormErrors, phone: undefined })
                      }}
                      error={profileFormErrors.phone}
                      placeholder="9876543210"
                      maxLength={10}
                      required
                      colSize={6}
                    />
                    <TextField
                      label="Pincode"
                      value={profileFormData.pincode}
                      onChange={(e) => {
                        setProfileFormData({ ...profileFormData, pincode: e.target.value.replace(/\D/g, '') })
                        setProfileFormErrors({ ...profileFormErrors, pincode: undefined })
                      }}
                      error={profileFormErrors.pincode}
                      placeholder="560001"
                      maxLength={6}
                      required
                      colSize={6}
                    />
                    <TextField
                      label="City"
                      value={profileFormData.city}
                      onChange={(e) => {
                        setProfileFormData({ ...profileFormData, city: e.target.value })
                        setProfileFormErrors({ ...profileFormErrors, city: undefined })
                      }}
                      error={profileFormErrors.city}
                      placeholder="Bangalore"
                      maxLength={100}
                      required
                      colSize={6}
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
                      value={profileFormData.state}
                      onChange={(e) => {
                        setProfileFormData({ ...profileFormData, state: e.target.value })
                        setProfileFormErrors({ ...profileFormErrors, state: undefined })
                      }}
                      error={profileFormErrors.state}
                      required
                      colSize={6}
                    />
                    <div className="col-span-12">
                      <TextField
                        label="Address"
                        value={profileFormData.address}
                        onChange={(e) => {
                          setProfileFormData({ ...profileFormData, address: e.target.value })
                          setProfileFormErrors({ ...profileFormErrors, address: undefined })
                        }}
                        error={profileFormErrors.address}
                        placeholder="123, MG Road"
                        maxLength={200}
                        required
                        colSize={12}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleCloseProfileModal}
                    disabled={loading}
                    className="px-6 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : editingProfileId ? 'Update Profile' : 'Add Profile'}
                  </Button>
                </div>
              </form>
            </Modal>
          )}
        </div>
      )}

      {/* Security Settings */}
      {activeTab === 'security' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Security Settings</h2>
            <p className="text-sm text-gray-600">Update your password and security preferences</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); handleSaveSecurity() }} noValidate className="space-y-6">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="w-full max-w-md space-y-6">
                <TextField
                  label="Current Password"
                  type="password"
                  value={securityData.currentPassword}
                  onChange={(e) => {
                    setSecurityData({ ...securityData, currentPassword: e.target.value })
                    setSecurityErrors({ ...securityErrors, currentPassword: undefined })
                  }}
                  error={securityErrors.currentPassword}
                  maxLength={100}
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
                  maxLength={100}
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
                  maxLength={100}
                  required
                />

                <div className="flex justify-end">
                  <Button type="submit" disabled={loading}>
                    {loading ? 'Updating...' : 'Update Password'}
                  </Button>
                </div>
              </div>

              <div className="w-full lg:w-80 p-4 bg-blue-50 rounded-lg border border-blue-200 shrink-0">
                <p className="text-sm text-blue-700 font-medium mb-2">Password Requirements:</p>
                <ul className="text-sm text-blue-600 space-y-1 list-disc list-inside">
                  <li>At least 8 characters long</li>
                  <li>Contains uppercase and lowercase letters</li>
                  <li>Contains at least one number</li>
                </ul>
              </div>
            </div>
            {/* <div className="flex justify-end pt-4 border-t">

            </div> */}
          </form>
        </div>
      )}

      {/* Business Settings */}
      {activeTab === 'business' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Business Settings</h2>
            <p className="text-sm text-gray-600">Manage your business information</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); handleSaveBusiness() }} noValidate className="space-y-6">
            <div className="w-full max-w-md space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h3>
                <div className="space-y-6">
                  <TextField
                    label="Business Name"
                    value={businessData.businessName}
                    onChange={(e) => {
                      setBusinessData({ ...businessData, businessName: e.target.value })
                      setBusinessErrors({ ...businessErrors, businessName: undefined })
                    }}
                    error={businessErrors.businessName}
                    maxLength={100}
                    required
                  />
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Tax Information</h3>
                <div className="space-y-6">
                  <TextField
                    label="GST Number"
                    value={businessData.gst}
                    onChange={(e) => {
                      setBusinessData({ ...businessData, gst: e.target.value.toUpperCase() })
                      setBusinessErrors({ ...businessErrors, gst: undefined })
                    }}
                    error={businessErrors.gst}
                    placeholder="29ABCDE1234F1Z5"
                    maxLength={15}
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
                    maxLength={10}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t">
              <Button type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Save Business Settings'}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Bank Details Settings */}
      {activeTab === 'bank-details' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Add Bank Account</h2>
              <p className="text-sm text-gray-600">
                Add a new bank account for payments and settlements
              </p>
            </div>
            <div className="flex-shrink-0">
              <button
                type="button"
                onClick={() => handleTransitionToBankTab()}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Bank Detail
              </button>
            </div>
          </div>

          {/* Bank Accounts Details List (spanning full width) */}
          <div className="w-full space-y-4">
            {bankAccounts.length === 0 ? (
              <div className="p-8 text-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-gray-600">No bank accounts added yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-6 w-full">
                {bankAccounts.map(bank => (
                  <div
                    key={bank.id}
                    className="col-span-12 bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow w-full flex flex-col justify-between"
                  >
                    {/* Bank Header with Primary Badge */}
                    <div className="flex justify-between items-center mb-5">
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 leading-tight">{bank.bankName}</h4>
                        {bank.branchName && (
                          <p className="text-sm text-gray-500 mt-0.5">{bank.branchName}</p>
                        )}
                      </div>
                      {bank.isPrimary && (
                        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF3E0] text-[#E65100] border border-[#FFE0B2] shrink-0">
                          <span className="text-[#FF8F00] text-sm leading-none">★</span> Primary Account
                        </span>
                      )}
                    </div>

                    {/* Account Details */}
                    <div className="border-t border-b border-gray-100 py-4 mb-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">Account Holder</span>
                        <span className="font-semibold text-gray-900 truncate" title={bank.accountHolderName}>
                          {bank.accountHolderName}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">Account Number</span>
                        <span className="font-semibold text-gray-900 font-mono truncate">
                          {maskAccountNumber(bank.accountNumber)}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">Account Type</span>
                        <span className="font-semibold text-gray-900 capitalize">
                          {bank.accountType}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                        <span className="text-gray-500 w-full sm:w-32 shrink-0">IFSC Code</span>
                        <span className="font-semibold text-gray-900 font-mono">
                          {bank.ifscCode}
                        </span>
                      </div>
                      {bank.upiId && (
                        <div className="flex flex-col sm:flex-row sm:items-center text-sm sm:col-span-2">
                          <span className="text-gray-500 w-full sm:w-32 shrink-0">UPI ID</span>
                          <span className="font-semibold text-gray-900 font-mono truncate" title={bank.upiId}>
                            {bank.upiId}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-3 pt-3 mt-auto border-t border-gray-100">
                      {!bank.isPrimary && (
                        <button
                          type="button"
                          onClick={() => handleSetPrimaryBank(bank.id)}
                          className="px-4 py-2 text-sm font-semibold text-green-700 hover:text-green-800 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
                        >
                          Set Primary
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleTransitionToBankTab(bank.id)}
                        className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteBankAccount(bank.id)}
                        className="px-4 py-2 text-sm font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        disabled={bank.isPrimary && bankAccounts.length === 1}
                        title={bank.isPrimary && bankAccounts.length === 1 ? 'Cannot delete the only bank account' : ''}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modal popup for Add/Edit Bank Details */}
          {isBankModalOpen && (
            <Modal
              isOpen={isBankModalOpen}
              onClose={handleCloseBankModal}
              title={editingBankId ? 'Edit Bank Account' : 'Add Bank Account'}
              size="2xl"
            >
              <form onSubmit={(e) => { e.preventDefault(); handleSaveBankAccount() }} noValidate className="space-y-6">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 mb-3">Bank Account Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <TextField
                      label="Account Holder Name"
                      value={bankFormData.accountHolderName}
                      onChange={(e) => {
                        setBankFormData({ ...bankFormData, accountHolderName: e.target.value })
                        setBankFormErrors({ ...bankFormErrors, accountHolderName: undefined })
                      }}
                      error={bankFormErrors.accountHolderName}
                      placeholder="John Doe"
                      maxLength={100}
                      required
                      colSize={6}
                    />
                    <TextField
                      label="Bank Name"
                      value={bankFormData.bankName}
                      onChange={(e) => {
                        setBankFormData({ ...bankFormData, bankName: e.target.value })
                        setBankFormErrors({ ...bankFormErrors, bankName: undefined })
                      }}
                      error={bankFormErrors.bankName}
                      placeholder="State Bank of India"
                      maxLength={100}
                      required
                      colSize={6}
                    />
                    <TextField
                      label="Account Number"
                      value={bankFormData.accountNumber}
                      onChange={(e) => {
                        setBankFormData({ ...bankFormData, accountNumber: e.target.value.replace(/\D/g, '') })
                        setBankFormErrors({ ...bankFormErrors, accountNumber: undefined })
                      }}
                      error={bankFormErrors.accountNumber}
                      placeholder="1234567890"
                      maxLength={18}
                      required
                      colSize={6}
                    />
                    <TextField
                      label="Confirm Account Number"
                      value={bankFormData.confirmAccountNumber}
                      onChange={(e) => {
                        setBankFormData({ ...bankFormData, confirmAccountNumber: e.target.value.replace(/\D/g, '') })
                        setBankFormErrors({ ...bankFormErrors, confirmAccountNumber: undefined })
                      }}
                      error={bankFormErrors.confirmAccountNumber}
                      placeholder="1234567890"
                      maxLength={18}
                      required
                      colSize={6}
                    />
                    <TextField
                      label="IFSC Code"
                      value={bankFormData.ifscCode}
                      onChange={(e) => {
                        setBankFormData({ ...bankFormData, ifscCode: e.target.value.toUpperCase() })
                        setBankFormErrors({ ...bankFormErrors, ifscCode: undefined })
                      }}
                      error={bankFormErrors.ifscCode}
                      placeholder="SBIN0001234"
                      maxLength={11}
                      required
                      colSize={6}
                    />
                    <SelectBox
                      label="Account Type"
                      value={bankFormData.accountType}
                      onChange={(e) => {
                        setBankFormData({ ...bankFormData, accountType: e.target.value as 'savings' | 'current' })
                        setBankFormErrors({ ...bankFormErrors, accountType: undefined })
                      }}
                      options={[
                        { value: 'savings', label: 'Savings' },
                        { value: 'current', label: 'Current' },
                      ]}
                      error={bankFormErrors.accountType}
                      required
                      colSize={6}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleCloseBankModal}
                    disabled={loading}
                    className="px-6 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : editingBankId ? 'Update Account' : 'Add Account'}
                  </Button>
                </div>
              </form>
            </Modal>
          )}
        </div>
      )}

      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Notification Preferences</h2>
            <p className="text-sm text-gray-600">Choose how you want to receive notifications</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); handleSaveNotifications() }} noValidate className="space-y-6">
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
        </div>
      )}
    </div>
  )
}

export default Profile
