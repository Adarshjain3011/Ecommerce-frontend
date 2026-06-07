import React, { useState, useEffect } from 'react'
import type { RFQ, RFQStatus } from '@ecom-b2b/types'
import RFQTable from './components/RFQTable'

// Mock data - Replace with API call
const mockRFQs: RFQ[] = [
  {
    id: 'RFQ-001',
    rfqNumber: 'RFQ-2024-001',
    buyerId: 'buyer-1',
    sellerId: 'seller-1',
    status: 'pending',
    buyer: {
      companyName: 'Tech Solutions Pvt Ltd',
      gstNumber: '29ABCDE1234F1Z5',
      contactPerson: 'Rajesh Kumar',
      email: 'rajesh@techsolutions.com',
      phone: '+91 98765 43210',
      address: '123 Business Park, Electronic City, Bangalore, Karnataka - 560100',
    },
    product: {
      productName: 'Wireless Headphones',
      sku: 'WBH-001',
      requiredQuantity: 500,
      targetPrice: 1200,
      requiredDeliveryDate: '2024-03-15',
      message: 'Looking for bulk order of premium quality Bluetooth headphones.',
    },
    negotiationHistory: [],
    createdAt: '2024-02-01T10:30:00Z',
    updatedAt: '2024-02-01T10:30:00Z',
  },
  {
    id: 'RFQ-002',
    rfqNumber: 'RFQ-2024-002',
    buyerId: 'buyer-2',
    sellerId: 'seller-1',
    status: 'quoted',
    buyer: {
      companyName: 'Global Enterprises',
      gstNumber: '29XYZAB5678C2D3',
      contactPerson: 'Priya Sharma',
      email: 'priya@global.com',
      phone: '+91 98123 45678',
      address: '456 Corporate Avenue, Whitefield, Bangalore, Karnataka - 560066',
    },
    product: {
      productName: 'Smart Watch Pro',
      sku: 'SWP-002',
      requiredQuantity: 1000,
      targetPrice: 3500,
      requiredDeliveryDate: '2024-03-20',
      message: 'Need competitive pricing for smart watches with warranty.',
    },
    negotiationHistory: [],
    createdAt: '2024-02-03T14:15:00Z',
    updatedAt: '2024-02-04T09:20:00Z',
  },
  {
    id: 'RFQ-003',
    rfqNumber: 'RFQ-2024-003',
    buyerId: 'buyer-3',
    sellerId: 'seller-1',
    status: 'negotiation',
    buyer: {
      companyName: 'Retail Hub India',
      gstNumber: '29PQRST9012E4F5',
      contactPerson: 'Amit Patel',
      email: 'amit@retailhub.in',
      phone: '+91 99876 54321',
      address: '789 Market Street, HSR Layout, Bangalore, Karnataka - 560102',
    },
    product: {
      productName: 'USB-C Hub 7-in-1',
      sku: 'UCH-003',
      requiredQuantity: 250,
      targetPrice: 1500,
      requiredDeliveryDate: '2024-03-10',
      message: 'Looking for best quality USB-C hubs with fast delivery.',
    },
    negotiationHistory: [
      {
        id: 'NEG-001',
        rfqId: 'RFQ-003',
        type: 'seller_quote',
        actorName: 'Demo Seller',
        unitPrice: 1800,
        quantity: 250,
        totalAmount: 450000,
        message: 'Initial quotation with premium quality products',
        createdAt: '2024-02-04T10:00:00Z',
      },
      {
        id: 'NEG-002',
        rfqId: 'RFQ-003',
        type: 'buyer_counter',
        actorName: 'Amit Patel',
        unitPrice: 1600,
        quantity: 250,
        totalAmount: 400000,
        message: 'Can you reduce the price to match our budget?',
        createdAt: '2024-02-05T11:30:00Z',
      },
    ],
    createdAt: '2024-02-04T09:00:00Z',
    updatedAt: '2024-02-05T11:30:00Z',
  },
  {
    id: 'RFQ-004',
    rfqNumber: 'RFQ-2024-004',
    buyerId: 'buyer-4',
    sellerId: 'seller-1',
    status: 'accepted',
    buyer: {
      companyName: 'Prime Electronics',
      gstNumber: '29LMNOP3456Q7R8',
      contactPerson: 'Sneha Gupta',
      email: 'sneha@primeelectronics.com',
      phone: '+91 98765 12345',
      address: '321 Tech Park, Koramangala, Bangalore, Karnataka - 560034',
    },
    product: {
      productName: 'Mechanical Keyboard RGB',
      sku: 'MKR-004',
      requiredQuantity: 150,
      targetPrice: 2500,
      requiredDeliveryDate: '2024-03-05',
      message: 'Need RGB mechanical keyboards for gaming setup.',
    },
    negotiationHistory: [],
    createdAt: '2024-01-28T15:45:00Z',
    updatedAt: '2024-01-30T12:20:00Z',
  },
  {
    id: 'RFQ-005',
    rfqNumber: 'RFQ-2024-005',
    buyerId: 'buyer-5',
    sellerId: 'seller-1',
    status: 'rejected',
    buyer: {
      companyName: 'Digital Mart',
      gstNumber: '29STUV67890W1X2',
      contactPerson: 'Vikram Singh',
      email: 'vikram@digitalmart.com',
      phone: '+91 91234 56789',
      address: '654 Shopping Complex, Indiranagar, Bangalore, Karnataka - 560038',
    },
    product: {
      productName: 'Laptop Stand Aluminum',
      sku: 'LSA-005',
      requiredQuantity: 300,
      targetPrice: 900,
      requiredDeliveryDate: '2024-02-28',
      message: 'Looking for affordable laptop stands for our stores.',
    },
    negotiationHistory: [],
    createdAt: '2024-01-25T11:20:00Z',
    updatedAt: '2024-01-27T16:40:00Z',
  },
]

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
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sales Enquiries</h1>
          <p className="text-gray-600">Manage your RFQs and quotations</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">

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
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center md:items-center">
            {/* Search */}
            <div className="relative flex-1 w-full md:max-w-md">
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
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 items-center w-full md:w-auto">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as RFQStatus | 'all')}
                className="px-3 md:px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm flex-1 md:flex-none"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="quoted">Quoted</option>
                <option value="negotiation">Negotiation</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
                <option value="expired">Expired</option>
              </select>

              {/* <Link
                to="/rfq/create"
                className="px-4 md:px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors text-sm whitespace-nowrap flex-1 md:flex-none text-center"
              >
                Create RFQ
              </Link> */}
            </div>
          </div>
        </div>

        {/* RFQ Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <RFQTable
            rfqs={filteredRfqs}
            loading={loading}
            onClearFilters={handleClearFilters}
          />
        </div>

      </div>
    </div>
  )
}

export default SalesEnquiryList
