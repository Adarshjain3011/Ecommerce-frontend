export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'processing'

export type PaymentMethod = 'credit_card' | 'debit_card' | 'upi' | 'net_banking' | 'cod' | 'wallet' | 'credit_account'

export interface Payment {
  id: string
  orderId: string
  sellerId?: string
  amount: number
  status: PaymentStatus
  method: PaymentMethod
  transactionId?: string
  createdAt: string
  updatedAt?: string
}
