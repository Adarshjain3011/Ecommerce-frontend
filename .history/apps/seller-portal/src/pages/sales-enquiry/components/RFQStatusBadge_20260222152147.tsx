import React from 'react'
import { StatusBadge } from '@ecom-b2b/ui'
import type { RFQStatus } from '@ecom-b2b/types'

interface RFQStatusBadgeProps {
  status: RFQStatus
}

const RFQStatusBadge: React.FC<RFQStatusBadgeProps> = ({ status }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return { variant: 'warning' as const, label: 'Pending' }
      case 'quoted':
        return { variant: 'info' as const, label: 'Quoted' }
      case 'negotiation':
        return { variant: 'default' as const, label: 'Negotiation' }
      case 'accepted':
        return { variant: 'success' as const, label: 'Accepted' }
      case 'rejected':
        return { variant: 'error' as const, label: 'Rejected' }
      case 'expired':
        return { variant: 'error' as const, label: 'Expired' }
      default:
        return { variant: 'default' as const, label: status }
    }
  }

  const config = getStatusConfig()

  return <StatusBadge variant={config.variant}>{config.label}</StatusBadge>
}

export default RFQStatusBadge
