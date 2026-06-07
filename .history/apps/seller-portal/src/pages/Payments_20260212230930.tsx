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
    { key: 'id', title: 'Payment ID', render: (item: Payment) => item.id.slice(0, 8) + '...' },
    { key: 'orderId', title: 'Order ID', render: (item: Payment) => item.orderId.slice(0, 8) + '...' },
    { key: 'amount', title: 'Amount', render: (item: Payment) => `₹ ${item.amount.toFixed(2)}` },
    {
      key: 'method',
      title: 'Method',
      render: (item: Payment) => {
        const methodMap: Record<string, string> = {
          credit_card: 'Credit Card',
          debit_card: 'Debit Card',
          upi: 'UPI',
          net_banking: 'Net Banking',
          cod: 'COD',
          wallet: 'Wallet'
        }
        return methodMap[item.method] || item.method
      }
    },
    {
      key: 'status',
      title: 'Status',
      render: (item: Payment) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
          {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
        </span>
      )
    },
    { key: 'createdAt', title: 'Date', render: (item: Payment) => new Date(item.createdAt).toLocaleDateString() },
    {
      key: 'actions',
      title: 'Actions',
      render: (item: Payment) => (
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => handleViewDetails(item)}>
            View
          </Button>
          {item.status === 'paid' && (
            <Button variant="danger" size="sm" onClick={() => handleRefund(item)}>
              Refund
            </Button>
          )}
        </div>
      )
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Payments & Payouts</h1>
      </div>

      <DataGrid columns={columns} data={payments} loading={loading} emptyMessage="No payments found" />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Payment Details">
        {selectedPayment && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Payment ID</p>
                <p className="font-semibold">{selectedPayment.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Order ID</p>
                <p className="font-semibold">{selectedPayment.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Amount</p>
                <p className="font-semibold">₹ {selectedPayment.amount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold">{selectedPayment.status}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Method</p>
                <p className="font-semibold">{selectedPayment.method}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-semibold">{new Date(selectedPayment.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            {selectedPayment.transactionId && (
              <div>
                <p className="text-sm text-gray-600">Transaction ID</p>
                <p className="font-semibold">{selectedPayment.transactionId}</p>
              </div>
            )}
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmModal
        isOpen={refundModalOpen}
        onClose={() => setRefundModalOpen(false)}
        onConfirm={confirmRefund}
        title="Process Refund"
        message={`Are you sure you want to refund ₹ ${refundAmount.toFixed(2)}? This action cannot be undone.`}
        confirmText="Refund"
        variant="warning"
      />
    </div>
  )
}

export default Payments
