// const Payments = () => {
//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-gray-900">Payments & Payouts</h1>
//     </div>
//   )
// }

// export default Payments

import React, { useEffect, useState } from 'react'
import { DataGrid, Button, Modal, ConfirmModal } from '@ecom-b2b/ui'
import type { Payment } from '@ecom-b2b/types'
import { paymentApi } from '@ecom-b2b/api-client/src/payment.api'

const Payments: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [refundModalOpen, setRefundModalOpen] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)
  const [refundAmount, setRefundAmount] = useState(0)

  const fetchPayments = async () => {
    try {
      setLoading(true)
      const res = await paymentApi.getAll({ page: 1, limit: 100 })
      setPayments(res.data || [])
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Failed to load payments', err)
      alert('Failed to load payments')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void fetchPayments()
  }, [])

  const handleViewDetails = (payment: Payment) => {
    setSelectedPayment(payment)
    setModalOpen(true)
  }

  const handleRefund = (payment: Payment) => {
    setSelectedPayment(payment)
    setRefundAmount(payment.amount)
    setRefundModalOpen(true)
  }

  const confirmRefund = async () => {
    if (!selectedPayment) return
    try {
      setLoading(true)
      const updated = await paymentApi.refund(selectedPayment.id, refundAmount)
      setPayments((s) => s.map((p) => (p.id === updated.id ? updated : p)))
      setRefundModalOpen(false)
      setSelectedPayment(null)
      alert('Refund processed successfully')
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Refund failed', err)
      alert('Failed to process refund')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      paid: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800',
      refunded: 'bg-gray-100 text-gray-800',
      processing: 'bg-blue-100 text-blue-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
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
