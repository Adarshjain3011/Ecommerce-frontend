import React from 'react'
import { Checkbox } from '@ecom-b2b/ui'
import type { Permission } from '@ecom-b2b/types'

interface PermissionMatrixProps {
  permissions: Permission[]
  onChange?: (permissions: Permission[]) => void
  readOnly?: boolean
}

const modules = [
  { code: 'dashboard', label: 'Dashboard' },
  { code: 'products', label: 'Products' },
  { code: 'inventory', label: 'Inventory' },
  { code: 'sales_enquiries', label: 'Sales Enquiries' },
  { code: 'orders', label: 'Orders' },
  { code: 'payments', label: 'Payments' },
  { code: 'profile', label: 'Profile' },
]

const actions = ['view', 'create', 'edit', 'delete'] as const

const PermissionMatrix: React.FC<PermissionMatrixProps> = ({
  permissions,
  onChange,
  readOnly = false,
}) => {
  const getPermission = (module: string): Permission => {
    return (
      permissions.find(p => p.module === module) || {
        module,
        view: false,
        create: false,
        edit: false,
        delete: false,
      }
    )
  }

  const handlePermissionChange = (
    module: string,
    action: keyof Omit<Permission, 'module'>,
    value: boolean
  ) => {
    if (readOnly || !onChange) return

    const updatedPermissions = permissions.filter(p => p.module !== module)
    const currentPermission = getPermission(module)
    updatedPermissions.push({
      ...currentPermission,
      [action]: value,
    })
    onChange(updatedPermissions)
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Module Permissions</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Module
              </th>
              {actions.map(action => (
                <th
                  key={action}
                  className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider"
                >
                  {action}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {modules.map(module => {
              const permission = getPermission(module.code)
              return (
                <tr key={module.code} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{module.label}</span>
                  </td>
                  {actions.map(action => (
                    <td key={action} className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex justify-center">
                        <Checkbox
                          label=""
                          checked={permission[action]}
                          onChange={e =>
                            handlePermissionChange(module.code, action, e.target.checked)
                          }
                          disabled={readOnly}
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default PermissionMatrix
