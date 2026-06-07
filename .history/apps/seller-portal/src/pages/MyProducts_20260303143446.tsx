import React, { useState, useEffect } from 'react'
import type { RFQ, RFQStatus } from '@ecom-b2b/types'
import RFQTable from './components/RFQTable'
import { Link } from 'react-router-dom'

// Mock data (same as your existing mockRFQs)
import { mockRFQs } from './mockData' // or keep your existing data inline

const SalesEnquiryList: React.FC = () => {
  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [filteredRfqs, setFilteredRfqs] = useState<RFQ[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<RFQStatus | 'all'>('all')

  useEffect(() => {
    loadRFQs()
  }, [])

  useEffect(() => {
    filterRFQs()
  }, [rfqs, searchTerm, statusFilter])

  const loadRFQs = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      setRfqs(mockRFQs)
    } finally {
      setLoading(false)
    }
  }

  const filterRFQs = () => {
    let filtered = [...rfqs]

    if (statusFilter !== 'all') {
      filtered = filtered.filter(rfq => rfq.status === statusFilter)
    }

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase()
      filtered = filtered.filter(
        rfq =>
          rfq.rfqNumber.toLowerCase().includes(search) ||
          rfq.buyer.companyName.toLowerCase().includes(search) ||
          rfq.buyer.contactPerson.toLowerCase().includes(search) ||
          rfq.product.productName.toLowerCase().includes(search) ||
          rfq.product.sku.toLowerCase().includes(search)
      )
    }

    setFilteredRfqs(filtered)
  }

  const handleClearFilters = () => {
    setSearchTerm('')
    setStatusFilter('all')
  }

  const getStatusCounts = () => {
    const counts = {
      all: rfqs.length,
      pending: 0,
      quoted: 0,
      negotiation: 0,
      accepted: 0,
      rejected: 0,
      expired: 0,
    }

    rfqs.forEach(rfq => {
      counts[rfq.status]++
    })

    return counts
  }

  const statusCounts = getStatusCounts()

  return (
    <div className="p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sales Enquiries</h1>
        <p className="text-gray-600">Manage your RFQs and quotations</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

        {/* Total */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total RFQs</p>
              <p className="text-3xl font-bold text-gray-900">{statusCounts.all}</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600 mb-1">Pending</p>
          <p className="text-3xl font-bold text-orange-600">{statusCounts.pending}</p>
        </div>

        {/* Accepted */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600 mb-1">Accepted</p>
          <p className="text-3xl font-bold text-green-600">{statusCounts.accepted}</p>
        </div>

        {/* Rejected */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600 mb-1">Rejected</p>
          <p className="text-3xl font-bold text-red-600">{statusCounts.rejected}</p>
        </div>

      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">

          {/* Search */}
          <div className="relative flex-1 w-full lg:max-w-md">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search RFQs by ID, buyer name, or product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as RFQStatus | 'all')}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="quoted">Quoted</option>
              <option value="negotiation">Negotiation</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
              <option value="expired">Expired</option>
            </select>

            <button className="px-4 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
              Export
            </button>

            <Link
              to="/rfq/create"
              className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
            >
              Create RFQ
            </Link>

          </div>
        </div>
      </div>

      {/* RFQ Table */}
      <RFQTable
        rfqs={filteredRfqs}
        loading={loading}
        onClearFilters={handleClearFilters}
      />

    </div>
  )
}

export default SalesEnquiryList