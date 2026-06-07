import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Modal } from '@ecom-b2b/ui'
import type { VendorRole, Permission } from '@ecom-b2b/types'
import PermissionMatrix from './components/PermissionMatrix'

// Default roles with permissions
const defaultRoles: VendorRole[] = [
  {
    id: 'role-1',
    name: 'Owner',
    code: 'owner',
    description: 'Full access to all modules and features',
    isCustom: false,
    permissions: [
      { module: 'dashboard', view: true, create: true, edit: true, delete: true },
      { module: 'products', view: true, create: true, edit: true, delete: true },
      { module: 'inventory', view: true, create: true, edit: true, delete: true },
      { module: 'sales_enquiries', view: true, create: true, edit: true, delete: true },
      { module: 'orders', view: true, create: true, edit: true, delete: true },
      { module: 'payments', view: true, create: true, edit: true, delete: true },
      { module: 'profile', view: true, create: true, edit: true, delete: true },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'role-2',
    name: 'Sales Manager',
    code: 'sales_manager',
    description: 'Manage RFQs, quotations, and orders',
    isCustom: false,
    permissions: [
      { module: 'dashboard', view: true, create: false, edit: false, delete: false },
      { module: 'products', view: true, create: false, edit: false, delete: false },
      { module: 'inventory', view: true, create: false, edit: false, delete: false },
      { module: 'sales_enquiries', view: true, create: true, edit: true, delete: false },
      { module: 'orders', view: true, create: true, edit: true, delete: false },
      { module: 'payments', view: true, create: false, edit: false, delete: false },
      { module: 'profile', view: true, create: false, edit: false, delete: false },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'role-3',
    name: 'Inventory Manager',
    code: 'inventory_manager',
    description: 'Manage products and inventory',
    isCustom: false,
    permissions: [
      { module: 'dashboard', view: true, create: false, edit: false, delete: false },
      { module: 'products', view: true, create: true, edit: true, delete: true },
      { module: 'inventory', view: true, create: true, edit: true, delete: false },
      { module: 'sales_enquiries', view: true, create: false, edit: false, delete: false },
      { module: 'orders', view: true, create: false, edit: false, delete: false },
      { module: 'payments', view: false, create: false, edit: false, delete: false },
      { module: 'profile', view: true, create: false, edit: false, delete: false },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'role-4',
    name: 'Accountant',
    code: 'accountant',
    description: 'View and manage payments only',
    isCustom: false,
    permissions: [
      { module: 'dashboard', view: true, create: false, edit: false, delete: false },
      { module: 'products', view: false, create: false, edit: false, delete: false },
      { module: 'inventory', view: false, create: false, edit: false, delete: false },
      { module: 'sales_enquiries', view: false, create: false, edit: false, delete: false },
      { module: 'orders', view: true, create: false, edit: false, delete: false },
      { module: 'payments', view: true, create: true, edit: true, delete: false },
      { module: 'profile', view: true, create: false, edit: false, delete: false },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'role-5',
    name: 'Staff',
    code: 'staff',
    description: 'Limited access - view only',
    isCustom: false,
    permissions: [
      { module: 'dashboard', view: true, create: false, edit: false, delete: false },
      { module: 'products', view: true, create: false, edit: false, delete: false },
      { module: 'inventory', view: true, create: false, edit: false, delete: false },
      { module: 'sales_enquiries', view: true, create: false, edit: false, delete: false },
      { module: 'orders', view: true, create: false, edit: false, delete: false },
      { module: 'payments', view: false, create: false, edit: false, delete: false },
      { module: 'profile', view: true, create: false, edit: false, delete: false },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
]

const RoleManagement: React.FC = () => {
  const navigate = useNavigate()
  const [roles, setRoles] = useState<VendorRole[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRole, setSelectedRole] = useState<VendorRole | null>(null)
  const [showPermissionsModal, setShowPermissionsModal] = useState(false)

  useEffect(() => {
    loadRoles()
  }, [])

  const loadRoles = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      setRoles(defaultRoles)
    } catch (error) {
      console.error('Error loading roles:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPermissionsSummary = (permissions: Permission[]): string => {
    const withView = permissions.filter(p => p.view).length
    const withCreate = permissions.filter(p => p.create).length
    const withEdit = permissions.filter(p => p.edit).length
    const withDelete = permissions.filter(p => p.delete).length

    const summary: string[] = []
    if (withView > 0) summary.push(`View: ${withView}`)
    if (withCreate > 0) summary.push(`Create: ${withCreate}`)
    if (withEdit > 0) summary.push(`Edit: ${withEdit}`)
    if (withDelete > 0) summary.push(`Delete: ${withDelete}`)

    return summary.join(' | ')
  }

  const handleViewPermissions = (role: VendorRole) => {
    setSelectedRole(role)
    setShowPermissionsModal(true)
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-full overflow-hidden">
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Role Management</h1>
            <p className="text-gray-600">Define roles and their access permissions</p>
          </div>
        </div>
      </div>

      {/* Roles Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Role Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Permissions Summary
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {roles.map(role => (
                <tr key={role.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{role.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700">{role.description}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-gray-600">{getPermissionsSummary(role.permissions)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {role.isCustom ? (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        Custom
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                        Default
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleViewPermissions(role)}
                      title="View Permissions"
                      className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Permissions Modal */}
      {showPermissionsModal && selectedRole && (
        <Modal
          isOpen={showPermissionsModal}
          onClose={() => {
            setShowPermissionsModal(false)
            setSelectedRole(null)
          }}
          title={`${selectedRole.name} - Permissions`}
        >
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <strong>Description:</strong> {selectedRole.description}
              </p>
            </div>
            <PermissionMatrix permissions={selectedRole.permissions} readOnly={true} />
            <div className="flex justify-end pt-4">
              <Button
                onClick={() => {
                  setShowPermissionsModal(false)
                  setSelectedRole(null)
                }}
                className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
              >
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default RoleManagement
