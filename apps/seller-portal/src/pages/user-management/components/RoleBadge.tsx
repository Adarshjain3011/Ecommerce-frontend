import React from 'react'
import { Badge } from '@ecom-b2b/ui'
import type { VendorUserRole } from '@ecom-b2b/types'

interface RoleBadgeProps {
  role: VendorUserRole
}

const RoleBadge: React.FC<RoleBadgeProps> = ({ role }) => {
  const getRoleBadgeConfig = (role: VendorUserRole) => {
    const configs = {
      owner: {
        label: 'Owner',
        variant: 'primary' as const,
      },
      sales_manager: {
        label: 'Sales Manager',
        variant: 'info' as const,
      },
      inventory_manager: {
        label: 'Inventory Manager',
        variant: 'secondary' as const,
      },
      accountant: {
        label: 'Accountant',
        variant: 'warning' as const,
      },
      staff: {
        label: 'Staff',
        variant: 'secondary' as const,
      },
    }
    return configs[role] || configs.staff
  }

  const config = getRoleBadgeConfig(role)

  return <Badge label={config.label} variant={config.variant} />
}

export default RoleBadge
