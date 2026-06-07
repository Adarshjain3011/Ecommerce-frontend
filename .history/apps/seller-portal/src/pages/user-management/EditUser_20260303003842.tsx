import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, Button, TextField, SelectBox } from '@ecom-b2b/ui'
import type { VendorUser, UpdateVendorUserData } from '@ecom-b2b/types'

interface FormErrors {
  fullName?: string
  mobile?: string
  role?: string
}

// Mock user data
const mockUser: VendorUser = {
  id: 'user-2',
  vendorId: 'vendor-1',
  fullName: 'Priya Sharma',
  email: 'priya@vendor.com',
  mobile: '+91 98765 43211',
  role: 'sales_manager',
  roleName: 'Sales Manager',
  status: 'active',
  permissions: [],
  lastLogin: '2024-02-21T09:15:00Z',
  createdAt: '2024-01-20T11:30:00Z',
  updatedAt: '2024-01-20T11:30:00Z',
}

const EditUser: React.FC = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [user, setUser] = useState<VendorUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState<UpdateVendorUserData>({
    fullName: '',
    mobile: '',
    role: 'staff',
    status: 'active',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const roleOptions = [
    { value: 'staff', label: 'Staff' },
    { value: 'sales_manager', label: 'Sales Manager' },
    { value: 'inventory_manager', label: 'Inventory Manager' },
    { value: 'accountant', label: 'Accountant' },
    { value: 'owner', label: 'Owner' },
  ]

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ]

  useEffect(() => {
    loadUser()
  }, [id])

  const loadUser = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      setUser(mockUser)
      setFormData({
        fullName: mockUser.fullName,
        mobile: mockUser.mobile,
        role: mockUser.role,
        status: mockUser.status,
      })
    } catch (error) {
      console.error('Error loading user:', error)
      alert('Failed to load user details.')
      navigate('/users')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters'
    }

    // Mobile validation
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required'
    } else if (!/^\+?[\d\s\-\(\)]+$/.test(formData.mobile) || formData.mobile.replace(/\D/g, '').length < 10) {
      newErrors.mobile = 'Invalid mobile number (minimum 10 digits)'
    }

    // Role validation
    if (!formData.role) {
      newErrors.role = 'Role is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('User updated:', formData)
      alert('User updated successfully!')
      navigate('/users')
    } catch (error) {
      console.error('Error updating user:', error)
      alert('Failed to update user. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResetPassword = async () => {
    if (!window.confirm('Are you sure you want to reset the password for this user? A new password will be sent to their email.')) {
      return
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      alert('Password reset email sent successfully!')
    } catch (error) {
      console.error('Error resetting password:', error)
      alert('Failed to reset password. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="dashboard">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="dashboard">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 text-center py-12">
          <h3 className="text-lg font-medium text-gray-900">User not found</h3>
          <Button onClick={() => navigate('/users')} className="mt-4">
            Back to Users
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard max-w-full overflow-hidden">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/users')}
            className="text-gray-600 hover:text-gray-900"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit User</h1>
            <p className="text-gray-600">Update team member details</p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="Full Name *"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  error={errors.fullName}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>
                <TextField
                  label="Mobile *"
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  error={errors.mobile}
                  required
                />
              </div>
            </div>

            {/* Role & Access */}
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Role & Access</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SelectBox
                  label="Role *"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  options={roleOptions}
                  error={errors.role}
                  required
                />
                <SelectBox
                  label="Status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  options={statusOptions}
                />
              </div>
            </div>

            {/* Password Reset */}
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Security</h3>
              <p className="text-sm text-gray-600 mb-4">
                Send a password reset link to the user's email address
              </p>
              <Button
                type="button"
                onClick={handleResetPassword}
                className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                  />
                </svg>
                Reset Password
              </Button>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <Button
                type="button"
                onClick={() => navigate('/users')}
                className="px-6 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Updating...' : 'Update User'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditUser
