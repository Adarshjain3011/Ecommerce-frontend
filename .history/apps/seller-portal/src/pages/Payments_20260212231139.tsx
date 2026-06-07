import React, { useState } from 'react'
import { DataGrid, Button, Modal, ConfirmModal, Card, TextField, SelectBox, StatusBadge } from '@ecom-b2b/ui'
import type { Payment } from '@ecom-b2b/types'

interface PaymentWithDetails extends Payment {
  sellerName?: string
  orderAmount?: number
}

interface RefundErrors {
  amount?: string
}

// Mock payment data
const mockPayments: PaymentWithDetails[] = [
  {
    id: 'PAY001',
    orderId: 'ORD001',
    amount: 25000,
    method: 'credit_card',
    status: 'paid',
    createdAt: '2024-02-10T10:30:00Z',
    transactionId: 'TXN001',
    sellerName: 'Tech Store',
    orderAmount: 25000,
  },
  {
    id: 'PAY002',
    orderId: 'ORD002',
    amount: 15000,
    method: 'upi',
    status: 'pending',
    createdAt: '2024-02-11T14:20:00Z',
    transactionId: 'TXN002',
    sellerName: 'Electronics Hub',
    orderAmount: 15000,
  },
  {
    id: 'PAY003',
    orderId: 'ORD003',
    amount: 8500,
    method: 'debit_card',
    status: 'paid',
    createdAt: '2024-02-11T09:15:00Z',
    transactionId: 'TXN003',
    sellerName: 'Gadgets World',
    orderAmount: 8500,
  },
  {
    id: 'PAY004',
    orderId: 'ORD004',
    amount: 32000,
    method: 'net_banking',
    status: 'processing',
    createdAt: '2024-02-09T16:45:00Z',
    transactionId: 'TXN004',
    sellerName: 'Premium Products',
    orderAmount: 32000,
  },
  {
    id: 'PAY005',
    orderId: 'ORD005',
    amount: 5600,
    method: 'wallet',
    status: 'refunded',
    createdAt: '2024-02-08T11:00:00Z',
    transactionId: 'TXN005',
    sellerName: 'Quick Deals',
    orderAmount: 5600,
  },
  {
    id: 'PAY006',
    orderId: 'ORD006',
    amount: 45000,
    method: 'credit_card',
    status: 'paid',
    createdAt: '2024-02-07T13:30:00Z',
    transactionId: 'TXN006',
    sellerName: 'Premium Store',
    orderAmount: 45000,
  },
]

const Payments: React.FC = () => {
  const [payments, setPayments] = useState<PaymentWithDetails[]>(mockPayments)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [methodFilter, setMethodFilter] = useState<string>('all')
  const [selectedPayments, setSelectedPayments] = useState<string[]>([])
  
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [refundModalOpen, setRefundModalOpen] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<PaymentWithDetails | null>(null)
  const [refundAmount, setRefundAmount] = useState(0)
  const [refundReason, setRefundReason] = useState('')
  const [refundErrors, setRefundErrors] = useState<RefundErrors>({})

  // Filter payments
  const filteredPayments = payments.filter(payment => {
    const matchesSearch =
      payment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.sellerName?.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter
    const matchesMethod = methodFilter === 'all' || payment.method === methodFilter

    return matchesSearch && matchesStatus && matchesMethod
  })

  // Statistics
  const stats = {
    totalPayments: payments.length,
    totalAmount: payments.reduce((sum, p) => sum + p.amount, 0),
    pending: payments.filter(p => p.status === 'pending').length,
    refunded: payments.filter(p => p.status === 'refunded').length,
  }

  // Validation functions
  const validateRefund = (): boolean => {
    const errors: RefundErrors = {}

    if (!refundAmount || refundAmount <= 0) {
      errors.amount = 'Refund amount must be greater than 0'
    }

    if (selectedPayment && refundAmount > selectedPayment.amount) {
      errors.amount = `Refund amount cannot exceed ₹${selectedPayment.amount.toFixed(2)}`
    }

    setRefundErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSelectAll = () => {
    if (selectedPayments.length === filteredPayments.length) {
      setSelectedPayments([])
    } else {
      setSelectedPayments(filteredPayments.map(p => p.id))
    }
  }

  const toggleSelectPayment = (id: string) => {
    setSelectedPayments(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    )
  }

  const handleViewDetails = (payment: PaymentWithDetails) => {
    setSelectedPayment(payment)
    setModalOpen(true)
  }

  const handleRefund = (payment: PaymentWithDetails) => {
    setSelectedPayment(payment)
    setRefundAmount(payment.amount)
    setRefundReason('')
    setRefundErrors({})
    setRefundModalOpen(true)
  }

  const confirmRefund = async () => {
    if (!validateRefund() || !selectedPayment) return

    setLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      // Update payment status
      const updatedPayments = payments.map(p =>
        p.id === selectedPayment.id
          ? { ...p, status: 'refunded' as const }
          : p
      )

      setPayments(updatedPayments)
      setRefundModalOpen(false)
      setSelectedPayment(null)
      console.log('Refund processed successfully')
    } finally {
      setLoading(false)
    }
  }

  const getMethodLabel = (method: string) => {
    const methodMap: Record<string, string> = {
      credit_card: 'Credit Card',
      debit_card: 'Debit Card',
      upi: 'UPI',
      net_banking: 'Net Banking',
      cod: 'COD',
      wallet: 'Wallet'
    }
    return methodMap[method] || method
  }

  const getPaymentStatus = (status: string): 'active' | 'pending' | 'processing' | 'cancelled' => {
    switch (status) {
      case 'paid':
        return 'active'
      case 'pending':
        return 'pending'
      case 'processing':
        return 'processing'
      case 'refunded':
      case 'failed':
        return 'cancelled'
      default:
        return 'active'
    }
  }

  const columns = [
    {
      key: 'select',
      title: (
        <input
          type="checkbox"
          checked={selectedPayments.length === filteredPayments.length && filteredPayments.length > 0}
          onChange={handleSelectAll}
          className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
        />
      ) as any,
      render: (payment: PaymentWithDetails) => (
        <input
          type="checkbox"
          checked={selectedPayments.includes(payment.id)}
          onChange={() => toggleSelectPayment(payment.id)}
          className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
        />
      ),
      cellClassName: 'px-6 py-4 w-12',
      headerClassName: 'px-6 py-4 text-left w-12',
    },
    {
      key: 'id',
      title: 'Payment ID',
      render: (payment: PaymentWithDetails) => (
        <span className="font-mono text-sm text-gray-700">{payment.id}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'orderId',
      title: 'Order ID',
      render: (payment: PaymentWithDetails) => (
        <span className="font-mono text-sm text-gray-700">{payment.orderId}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'seller',
      title: 'Seller',
      render: (payment: PaymentWithDetails) => (
        <span className="text-gray-700">{payment.sellerName}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'amount',
      title: 'Amount',
      render: (payment: PaymentWithDetails) => (
        <span className="font-semibold text-gray-900">₹{payment.amount.toLocaleString()}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'method',
      title: 'Method',
      render: (payment: PaymentWithDetails) => (
        <span className="text-gray-700">{getMethodLabel(payment.method)}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'status',
      title: 'Status',
      render: (payment: PaymentWithDetails) => (
        <StatusBadge status={getPaymentStatus(payment.status)} />
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'date',
      title: 'Date',
      render: (payment: PaymentWithDetails) => (
        <span className="text-gray-700">{new Date(payment.createdAt).toLocaleDateString()}</span>
      ),
      cellClassName: 'px-6 py-4',
      headerClassName: 'px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider',
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (payment: PaymentWithDetails) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleViewDetails(payment)}
            title="View Details"
            className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          {payment.status === 'paid' && (
            <button
              onClick={() => handleRefund(payment)}
              title="Refund"
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
              </svg>
            </button>
          )}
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Payments & Payouts</h1>
          <p className="text-gray-600">Manage payment transactions and process refunds</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Payments</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalPayments}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Amount</p>
                <p className="text-3xl font-bold text-gray-900">₹{(stats.totalAmount / 100000).toFixed(1)}L</p>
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
                <p className="text-sm font-medium text-gray-600 mb-1">Pending</p>
                <p className="text-3xl font-bold text-amber-600">{stats.pending}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Refunded</p>
                <p className="text-3xl font-bold text-gray-600">{stats.refunded}</p>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
                </svg>
              </div>
            </div>
          </Card>
        </div>

        {/* Toolbar */}
        <Card className="border border-gray-200 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 w-full lg:max-w-md">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by payment ID, order ID, or seller..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <SelectBox
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'paid', label: 'Paid' },
                  { value: 'pending', label: 'Pending' },
                  { value: 'processing', label: 'Processing' },
                  { value: 'refunded', label: 'Refunded' },
                  { value: 'failed', label: 'Failed' },
                ]}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />

              <SelectBox
                options={[
                  { value: 'all', label: 'All Methods' },
                  { value: 'credit_card', label: 'Credit Card' },
                  { value: 'debit_card', label: 'Debit Card' },
                  { value: 'upi', label: 'UPI' },
                  { value: 'net_banking', label: 'Net Banking' },
                  { value: 'wallet', label: 'Wallet' },
                ]}
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />

              <Button variant="secondary" className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export
              </Button>
            </div>
          </div>

          {selectedPayments.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {selectedPayments.length} payment{selectedPayments.length > 1 ? 's' : ''} selected
                </span>
              </div>
            </div>
          )}
        </Card>

        {/* Payments Table */}
        <DataGrid
          columns={columns}
          data={filteredPayments}
          emptyMessage="No payments found"
          emptyDescription="Try adjusting your search or filters"
          emptyIcon={
            <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          onClearFilters={() => {
            setSearchQuery('')
            setStatusFilter('all')
            setMethodFilter('all')
          }}
          className="bg-white rounded-xl shadow-sm"
        />
      </div>

      {/* Payment Details Modal */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={selectedPayment ? `Payment Details - ${selectedPayment.id}` : 'Payment Details'}
      >
        {selectedPayment && (
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment ID</label>
                <p className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700">
                  {selectedPayment.id}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Order ID</label>
                <p className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700">
                  {selectedPayment.orderId}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                <p className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 font-semibold">
                  ₹{selectedPayment.amount.toLocaleString()}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <div className="px-4 py-2">
                  <StatusBadge status={getPaymentStatus(selectedPayment.status)} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                <p className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700">
                  {getMethodLabel(selectedPayment.method)}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <p className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700">
                  {new Date(selectedPayment.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            {selectedPayment.transactionId && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID</label>
                <p className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 font-mono text-sm">
                  {selectedPayment.transactionId}
                </p>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Seller</label>
              <p className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700">
                {selectedPayment.sellerName}
              </p>
            </div>
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button 
                type="button"
                variant="secondary"
                onClick={() => setModalOpen(false)}
              >
                Close
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Refund Modal */}
      <Modal 
        isOpen={refundModalOpen} 
        onClose={() => setRefundModalOpen(false)}
        title={selectedPayment ? `Process Refund - ${selectedPayment.id}` : 'Process Refund'}
      >
        {selectedPayment && (
          <form onSubmit={(e) => { e.preventDefault(); confirmRefund() }} className="space-y-4">
            <div className="space-y-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-700">
                <span className="font-medium">Original Amount:</span> ₹{selectedPayment.amount.toLocaleString()}
              </p>
              <p className="text-sm text-blue-700">
                <span className="font-medium">Order ID:</span> {selectedPayment.orderId}
              </p>
            </div>

            <TextField
              label="Refund Amount"
              type="number"
              min="0"
              max={selectedPayment.amount}
              step="0.01"
              value={refundAmount}
              onChange={(e) => {
                setRefundAmount(parseFloat(e.target.value) || 0)
                setRefundErrors({})
              }}
              error={refundErrors.amount}
            />

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Refund Reason</label>
              <textarea
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows={3}
                placeholder="Enter reason for refund (optional)"
              />
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button 
                type="button"
                variant="secondary"
                onClick={() => setRefundModalOpen(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={loading}
              >
                {loading ? 'Processing...' : 'Confirm Refund'}
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Refund Confirmation Modal */}
      <ConfirmModal
        isOpen={refundModalOpen && refundErrors && Object.keys(refundErrors).length === 0 && false}
        onClose={() => setRefundModalOpen(false)}
        onConfirm={confirmRefund}
        title="Confirm Refund"
        message={`Are you sure you want to refund ₹${refundAmount.toFixed(2)}? This action cannot be undone.`}
        confirmText="Confirm Refund"
        cancelText="Cancel"
        variant="warning"
        isLoading={loading}
      />
    </div>
  )
}

export default Payments
