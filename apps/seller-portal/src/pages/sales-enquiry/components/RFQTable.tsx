import React from 'react'
import { useNavigate } from 'react-router-dom'
import { DataGrid } from '@ecom-b2b/ui'
import type { RFQ } from '@ecom-b2b/types'
import RFQStatusBadge from './RFQStatusBadge'

interface RFQTableProps {
  rfqs: RFQ[]
  loading?: boolean
  onClearFilters?: () => void
}

const RFQTable: React.FC<RFQTableProps> = ({ rfqs, loading = false, onClearFilters }) => {
  const navigate = useNavigate()

  const columns = [
    {
      key: 'rfqNumber',
      title: 'RFQ ID',
      render: (row: RFQ) => (
        <span className="font-medium text-gray-900 text-sm md:text-base">{row.rfqNumber}</span>
      ),
    },
    {
      key: 'buyerCompany',
      title: 'BUYER COMPANY',
      render: (row: RFQ) => (
        <div className="min-w-0">
          <div className="font-medium text-gray-900 text-sm md:text-base truncate">{row.buyer.companyName}</div>
          <div className="text-xs md:text-sm text-gray-500 truncate">{row.buyer.contactPerson}</div>
        </div>
      ),
    },
    {
      key: 'productName',
      title: 'PRODUCT NAME',
      render: (row: RFQ) => (
        <div className="min-w-0">
          <div className="font-medium text-gray-900 text-sm md:text-base truncate">{row.product.productName}</div>
          <div className="text-xs md:text-sm text-gray-500 truncate">SKU: {row.product.sku}</div>
        </div>
      ),
    },
    {
      key: 'quantity',
      title: 'QUANTITY',
      render: (row: RFQ) => (
        <span className="font-medium text-gray-900 text-sm md:text-base">{row.product.requiredQuantity.toLocaleString()}</span>
      ),
    },
    {
      key: 'status',
      title: 'STATUS',
      render: (row: RFQ) => <RFQStatusBadge status={row.status} />,
    },
    {
      key: 'createdAt',
      title: 'CREATED DATE',
      render: (row: RFQ) => (
        <span className="text-gray-900 text-sm md:text-base">
          {new Date(row.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      ),
    },
    {
      key: 'action',
      title: 'ACTION',
      render: (row: RFQ) => (
        <button
          onClick={() => navigate(`/sales-enquiries/${row.id}`)}
          title="View Details"
          className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </button>
      ),
    },
  ]

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-3 text-gray-600">Loading RFQs...</span>
        </div>
      </div>
    )
  }

  return (
    <DataGrid
      columns={columns}
      data={rfqs}
      showPagination={true}
      currentPage={1}
      totalPages={1}
      itemsPerPage={rfqs.length}
      totalItems={rfqs.length}
      emptyMessage="No RFQs found"
      emptyDescription="Try adjusting your search or filters"
      emptyIcon={
        <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      }
      onClearFilters={onClearFilters}
      tableClassName="w-full divide-y divide-gray-200"
      cellClassName="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap text-sm"
      headerCellClassName="px-3 md:px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider font-semibold whitespace-nowrap"
    />
  )
}

export default RFQTable
