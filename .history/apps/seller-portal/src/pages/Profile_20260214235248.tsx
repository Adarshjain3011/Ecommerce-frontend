import React, { useState } from 'react'
import { Card, Button, TextField, SelectBox, DataGrid, StatusBadge, Modal } from '@ecom-b2b/ui'
import { isValidEmail, isValidPhone, isValidGST, isValidPincode } from '@ecom-b2b/utils'

interface ProfileErrors {
  ownerName?: string
  businessName?: string
  email?: string
  phone?: string
  alternatePhone?: string
  address?: string
  city?: string
  state?: string
  pincode?: string
  gst?: string
  website?: string
}

interface ActivityLog {
  id: string
  action: string
  description: string
  timestamp: string
  status: 'success' | 'warning' | 'info'
}

interface Document {
  id: string
  name: string
  type: string
  uploadedDate: string
  size: string
  status: 'verified' | 'pending' | 'rejected'
}

// Mock data
const mockActivityLogs: ActivityLog[] = [
  {
    id: 'ACT001',
    action: 'Product Added',
    description: 'Added new product "Wireless Headphones Pro"',
    timestamp: '2024-02-14T10:30:00Z',
    status: 'success',
  },
  {
    id: 'ACT002',
    action: 'Order Shipped',
    description: 'Order #ORD001 marked as shipped',
    timestamp: '2024-02-14T09:15:00Z',
    status: 'success',
  },
  {
    id: 'ACT003',
    action: 'Profile Updated',
    description: 'Business address updated',
    timestamp: '2024-02-13T16:20:00Z',
    status: 'info',
  },
  {
    id: 'ACT004',
    action: 'Low Stock Alert',
    description: 'Inventory alert for "Smart Watch Series X"',
    timestamp: '2024-02-13T14:10:00Z',
    status: 'warning',
  },
  {
    id: 'ACT005',
    action: 'Payment Received',
    description: 'Payment of ₹25,000 received for Order #ORD003',
    timestamp: '2024-02-13T11:45:00Z',
    status: 'success',
  },
]

const mockDocuments: Document[] = [
  {
    id: 'DOC001',
    name: 'GST Certificate',
    type: 'PDF',
    uploadedDate: '2024-01-15T10:30:00Z',
    size: '2.3 MB',
    status: 'verified',
  },
  {
    id: 'DOC002',
    name: 'PAN Card',
    type: 'PDF',
    uploadedDate: '2024-01-15T10:35:00Z',
    size: '1.1 MB',
    status: 'verified',
  },
  {
    id: 'DOC003',
    name: 'Business License',
    type: 'PDF',
    uploadedDate: '2024-01-15T10:40:00Z',
    size: '3.5 MB',
    status: 'pending',
  },
  {
    id: 'DOC004',
    name: 'Bank Statement',
    type: 'PDF',
    uploadedDate: '2024-02-01T14:20:00Z',
    size: '4.2 MB',
    status: 'verified',
  },
]

const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showDocumentModal, setShowDocumentModal] = useState(false)
  
  const [profileData, setProfileData] = useState({
    ownerName: 'Rajesh Kumar',
    businessName: 'Tech Store India',
    email: 'contact@techstore.com',
    phone: '9876543210',
    alternatePhone: '9876543211',
    address: '123, MG Road, Near City Mall',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001',
    gst: '29ABCDE1234F1Z5',
    pan: 'ABCDE1234F',
    website: 'www.techstore.com',
    businessType: 'Retail',
    establishedYear: '2018',
    category: 'Electronics',
  })

  const [profileErrors, setProfileErrors] = useState<ProfileErrors>({})
  const [activityLogs] = useState<ActivityLog[]>(mockActivityLogs)
  const [documents] = useState<Document[]>(mockDocuments)

  // Statistics
  const stats = {
    totalProducts: 45,
    totalOrders: 1250,
    totalRevenue: 2850000,
    rating: 4.8,
    activeYears: new Date().getFullYear() - parseInt(profileData.establishedYear),
  }

  // Validation
  const validateProfile = (): boolean => {
    const errors: ProfileErrors = {}

    if (!profileData.ownerName.trim()) {
      errors.ownerName = 'Owner name is required'
    } else if (profileData.ownerName.length < 3) {
      errors.ownerName = 'Name must be at least 3 characters'
    }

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

    if (profileData.alternatePhone && !isValidPhone(profileData.alternatePhone)) {
      errors.alternatePhone = 'Invalid phone number'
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

    if (profileData.gst && !isValidGST(profileData.gst)) {
      errors.gst = 'Invalid GST number format'
    }

    if (profileData.website && !/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/.test(profileData.website)) {
      errors.website = 'Invalid website URL'
    }

    setProfileErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSaveProfile = async () => {
    if (!validateProfile()) return

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Profile updated:', profileData)
      setIsEditing(false)
      alert('Profile updated successfully!')
    } finally {
      setLoading(false)
    }
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setProfileErrors({})
  }

  // Activity Logs Table Columns
  const activityColumns = [
    {
      key: 'action',
      title: 'Action',
      render: (log: ActivityLog) => (
        <span className="font-medium text-gray-900">{log.action}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'description',
      title: 'Description',
      render: (log: ActivityLog) => (
        <span className="text-gray-700">{log.description}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'timestamp',
      title: 'Time',
      render: (log: ActivityLog) => (
        <div className="space-y-1">
          <p className="text-sm text-gray-700">{new Date(log.timestamp).toLocaleDateString()}</p>
          <p className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleTimeString()}</p>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'status',
      title: 'Status',
      render: (log: ActivityLog) => (
        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
          log.status === 'success' 
            ? 'bg-green-100 text-green-700' 
            : log.status === 'warning'
            ? 'bg-amber-100 text-amber-700'
            : 'bg-blue-100 text-blue-700'
        }`}>
          {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
        </span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
  ]

  // Documents Table Columns
  const documentColumns = [
    {
      key: 'name',
      title: 'Document Name',
      render: (doc: Document) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-gray-900">{doc.name}</p>
            <p className="text-sm text-gray-500">{doc.type} • {doc.size}</p>
          </div>
        </div>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'uploadedDate',
      title: 'Uploaded Date',
      render: (doc: Document) => (
        <span className="text-gray-700">{new Date(doc.uploadedDate).toLocaleDateString()}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'status',
      title: 'Status',
      render: (doc: Document) => (
        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
          doc.status === 'verified' 
            ? 'bg-green-100 text-green-700' 
            : doc.status === 'pending'
            ? 'bg-amber-100 text-amber-700'
            : 'bg-red-100 text-red-700'
        }`}>
          {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
        </span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (doc: Document) => (
        <div className="flex items-center gap-2">
          <button
            className="text-primary-600 hover:text-primary-800 font-medium text-sm"
            onClick={() => alert(`Viewing ${doc.name}`)}
          >
            View
          </button>
          <button
            className="text-red-600 hover:text-red-800 font-medium text-sm"
            onClick={() => alert(`Deleting ${doc.name}`)}
          >
            Delete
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
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Seller Profile</h1>
            <p className="text-gray-600">Manage your business profile and information</p>
          </div>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button variant="secondary" onClick={handleCancelEdit}>
                Cancel
              </Button>
              <Button onClick={handleSaveProfile} disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          )}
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
                <p className="text-sm font-medium text-gray-600 mb-1">Total Orders</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalOrders}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">₹{(stats.totalRevenue / 100000).toFixed(1)}L</p>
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
                <p className="text-sm font-medium text-gray-600 mb-1">Seller Rating</p>
                <div className="flex items-center gap-2">
                  <p className="text-3xl font-bold text-gray-900">{stats.rating}</p>
                  <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Active Since</p>
                <p className="text-3xl font-bold text-gray-900">{stats.activeYears}Y</p>
                <p className="text-xs text-gray-500 mt-1">Est. {profileData.establishedYear}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Profile Information */}
          <div className="lg:col-span-2">
            <Card className="border border-gray-200">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Business Information</h2>
                <p className="text-sm text-gray-600">Your business details and contact information</p>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <TextField
                    label="Owner Name"
                    value={profileData.ownerName}
                    onChange={(e) => {
                      setProfileData({ ...profileData, ownerName: e.target.value })
                      setProfileErrors({ ...profileErrors, ownerName: undefined })
                    }}
                    error={profileErrors.ownerName}
                    disabled={!isEditing}
                    required
                  />
                  <TextField
                    label="Business Name"
                    value={profileData.businessName}
                    onChange={(e) => {
                      setProfileData({ ...profileData, businessName: e.target.value })
                      setProfileErrors({ ...profileErrors, businessName: undefined })
                    }}
                    error={profileErrors.businessName}
                    disabled={!isEditing}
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
                    disabled={!isEditing}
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
                    disabled={!isEditing}
                    required
                  />
                  <TextField
                    label="Alternate Phone"
                    type="tel"
                    value={profileData.alternatePhone}
                    onChange={(e) => {
                      setProfileData({ ...profileData, alternatePhone: e.target.value })
                      setProfileErrors({ ...profileErrors, alternatePhone: undefined })
                    }}
                    error={profileErrors.alternatePhone}
                    disabled={!isEditing}
                  />
                  <TextField
                    label="Website"
                    value={profileData.website}
                    onChange={(e) => {
                      setProfileData({ ...profileData, website: e.target.value })
                      setProfileErrors({ ...profileErrors, website: undefined })
                    }}
                    error={profileErrors.website}
                    disabled={!isEditing}
                    placeholder="www.example.com"
                  />
                </div>

                <TextField
                  label="Business Address"
                  value={profileData.address}
                  onChange={(e) => {
                    setProfileData({ ...profileData, address: e.target.value })
                    setProfileErrors({ ...profileErrors, address: undefined })
                  }}
                  error={profileErrors.address}
                  disabled={!isEditing}
                  required
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <TextField
                    label="City"
                    value={profileData.city}
                    onChange={(e) => {
                      setProfileData({ ...profileData, city: e.target.value })
                      setProfileErrors({ ...profileErrors, city: undefined })
                    }}
                    error={profileErrors.city}
                    disabled={!isEditing}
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
                    disabled={!isEditing}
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
                    disabled={!isEditing}
                    required
                  />
                </div>

                <div className="pt-6 border-t">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SelectBox
                      label="Business Type"
                      options={[
                        { value: 'Retail', label: 'Retail' },
                        { value: 'Wholesale', label: 'Wholesale' },
                        { value: 'Manufacturer', label: 'Manufacturer' },
                        { value: 'Distributor', label: 'Distributor' },
                      ]}
                      value={profileData.businessType}
                      onChange={(e) => setProfileData({ ...profileData, businessType: e.target.value })}
                      disabled={!isEditing}
                    />
                    <SelectBox
                      label="Category"
                      options={[
                        { value: 'Electronics', label: 'Electronics' },
                        { value: 'Fashion', label: 'Fashion' },
                        { value: 'Home & Kitchen', label: 'Home & Kitchen' },
                        { value: 'Books', label: 'Books' },
                        { value: 'Sports', label: 'Sports' },
                      ]}
                      value={profileData.category}
                      onChange={(e) => setProfileData({ ...profileData, category: e.target.value })}
                      disabled={!isEditing}
                    />
                    <TextField
                      label="GST Number"
                      value={profileData.gst}
                      onChange={(e) => {
                        setProfileData({ ...profileData, gst: e.target.value.toUpperCase() })
                        setProfileErrors({ ...profileErrors, gst: undefined })
                      }}
                      error={profileErrors.gst}
                      disabled={!isEditing}
                      placeholder="29ABCDE1234F1Z5"
                    />
                    <TextField
                      label="PAN Number"
                      value={profileData.pan}
                      onChange={(e) => setProfileData({ ...profileData, pan: e.target.value.toUpperCase() })}
                      disabled={!isEditing}
                      placeholder="ABCDE1234F"
                    />
                  </div>
                </div>
              </form>
            </Card>
          </div>

          {/* Profile Card */}
          <div className="space-y-6">
            <Card className="border border-gray-200">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">
                    {profileData.businessName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{profileData.businessName}</h3>
                <p className="text-sm text-gray-600 mb-4">{profileData.category} • {profileData.businessType}</p>
                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                    ✓ Verified Seller
                  </span>
                </div>
                <div className="space-y-3 text-left">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm text-gray-700">{profileData.email}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-sm text-gray-700">{profileData.phone}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm text-gray-700">
                      {profileData.city}, {profileData.state} - {profileData.pincode}
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Member Since</span>
                  <span className="text-sm font-semibold text-gray-900">{profileData.establishedYear}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Total Products</span>
                  <span className="text-sm font-semibold text-gray-900">{stats.totalProducts}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Completed Orders</span>
                  <span className="text-sm font-semibold text-gray-900">{stats.totalOrders}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600">Success Rate</span>
                  <span className="text-sm font-semibold text-green-600">98.5%</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Documents Section */}
        <Card className="border border-gray-200 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Business Documents</h2>
              <p className="text-sm text-gray-600">Your uploaded business documents and certifications</p>
            </div>
            <Button onClick={() => setShowDocumentModal(true)}>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload Document
            </Button>
          </div>
          <DataGrid
            columns={documentColumns}
            data={documents}
            emptyMessage="No documents uploaded"
            emptyDescription="Upload your business documents to verify your account"
            className="bg-white"
          />
        </Card>

        {/* Activity Logs */}
        <Card className="border border-gray-200">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Recent Activity</h2>
            <p className="text-sm text-gray-600">Your recent actions and updates</p>
          </div>
          <DataGrid
            columns={activityColumns}
            data={activityLogs}
            emptyMessage="No recent activity"
            emptyDescription="Your activity will appear here"
            className="bg-white"
          />
        </Card>
      </div>

      {/* Upload Document Modal */}
      <Modal 
        isOpen={showDocumentModal} 
        onClose={() => setShowDocumentModal(false)}
        title="Upload Business Document"
      >
        <form className="space-y-4">
          <SelectBox
            label="Document Type"
            options={[
              { value: 'gst', label: 'GST Certificate' },
              { value: 'pan', label: 'PAN Card' },
              { value: 'license', label: 'Business License' },
              { value: 'bank', label: 'Bank Statement' },
              { value: 'other', label: 'Other' },
            ]}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Choose File
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p className="text-sm text-gray-600 mb-1">
                <span className="text-primary-600 font-medium">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">PDF, JPG, PNG up to 10MB</p>
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-4 border-t">
            <Button 
              type="button"
              variant="secondary"
              onClick={() => setShowDocumentModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Upload Document
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Profile
