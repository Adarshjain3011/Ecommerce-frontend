import React, { useState, useEffect } from 'react'
import { Button, Modal, TextField, SelectBox } from '@ecom-b2b/ui'
import type { VendorUser } from '@ecom-b2b/types'
import { validationRules, toastr, confirmAction } from '@ecom-b2b/utils'
import { z } from 'zod'

interface AddEditUserModalProps {
  isOpen: boolean
  onClose: () => void
  mode: 'add' | 'edit'
  user: VendorUser | null
  onSave: (data: any) => Promise<void>
}

const AddEditUserModal: React.FC<AddEditUserModalProps> = ({
  isOpen,
  onClose,
  mode,
  user,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    role: 'staff',
    status: 'active' as 'active' | 'inactive',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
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
    if (isOpen) {
      if (mode === 'edit' && user) {
        setFormData({
          fullName: user.fullName,
          email: user.email,
          mobile: user.mobile,
          role: user.role,
          status: user.status as 'active' | 'inactive',
          password: '',
          confirmPassword: '',
        })
      } else {
        setFormData({
          fullName: '',
          email: '',
          mobile: '',
          role: 'staff',
          status: 'active',
          password: '',
          confirmPassword: '',
        })
      }
      setErrors({})
    }
  }, [isOpen, mode, user])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validateForm = (): boolean => {
    let schema: z.ZodTypeAny

    if (mode === 'add') {
      schema = z
        .object({
          fullName: validationRules.fullName,
          email: validationRules.email,
          mobile: validationRules.mobile,
          role: validationRules.role,
          password: validationRules.password,
          confirmPassword: validationRules.confirmPassword,
        })
        .superRefine((data, ctx) => {
          if (data.password !== data.confirmPassword) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['confirmPassword'],
              message: 'Passwords must match',
            })
          }
        })
    } else {
      schema = z.object({
        fullName: validationRules.fullName,
        mobile: validationRules.mobile,
        role: validationRules.role,
      })
    }

    const result = schema.safeParse(formData)
    if (!result.success) {
      const newErrors: Record<string, string> = {}
      result.error.issues.forEach((issue: z.ZodIssue) => {
        const path = issue.path[0] as string
        if (!newErrors[path]) {
          newErrors[path] = issue.message
        }
      })
      setErrors(newErrors)
      return false
    }

    setErrors({})
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toastr.warning('Please resolve validation errors first.', 'Validation Warning')
      return
    }

    setIsSubmitting(true)
    try {
      await onSave(formData)
    } catch (error) {
      console.error('Error saving user:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResetPassword = async () => {
    if (!user) return
    const result = await confirmAction({
      title: 'Reset Password',
      text: 'Are you sure you want to reset the password for this user? A new password will be sent to their email.',
      confirmButtonText: 'Yes, Reset',
    })
    if (!result.isConfirmed) return

    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      toastr.success('Password reset email sent successfully', 'Success')
    } catch (error) {
      console.error('Error resetting password:', error)
      toastr.error('Failed to reset password. Please try again.', 'Error')
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'add' ? 'Add User' : 'Edit User'}
      size="2xl"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-3">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <TextField
              label="Full Name *"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              error={errors.fullName}
              maxLength={100}
              required
              colSize={6}
            />
            {mode === 'add' ? (
              <TextField
                label="Email *"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                error={errors.email}
                maxLength={100}
                required
                colSize={6}
              />
            ) : (
              <div className="col-span-1 md:col-span-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  disabled
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
              </div>
            )}
            <TextField
              label="Mobile *"
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter mobile number"
              error={errors.mobile}
              maxLength={10}
              required
              colSize={6}
            />
          </div>
        </div>

        {/* Role & Access */}
        <div className="pt-4 border-t border-gray-200">
          <h3 className="text-base font-semibold text-gray-900 mb-3">Role & Access</h3>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <SelectBox
              label="Role *"
              name="role"
              value={formData.role}
              onChange={handleChange}
              options={roleOptions}
              error={errors.role}
              required
              colSize={6}
            />
            <SelectBox
              label="Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              options={statusOptions}
              colSize={6}
            />
          </div>
        </div>

        {/* Security / Password section */}
        {mode === 'add' ? (
          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-base font-semibold text-gray-900 mb-3">Security</h3>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <TextField
                label="Password *"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                error={errors.password}
                maxLength={100}
                required
                colSize={6}
              />
              <TextField
                label="Confirm Password *"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                error={errors.confirmPassword}
                maxLength={100}
                required
                colSize={6}
              />
            </div>
          </div>
        ) : (
          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-base font-semibold text-gray-900 mb-1">Security</h3>
            <p className="text-xs text-gray-600 mb-3">
              Send a password reset link to the user's email address
            </p>
            <Button
              type="button"
              onClick={handleResetPassword}
              className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm"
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
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-6 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
          >
            {isSubmitting
              ? mode === 'add'
                ? 'Creating...'
                : 'Updating...'
              : mode === 'add'
                ? 'Create User'
                : 'Update User'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default AddEditUserModal
