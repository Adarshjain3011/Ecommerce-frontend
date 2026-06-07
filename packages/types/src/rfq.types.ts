export type RFQStatus = 'pending' | 'quoted' | 'negotiation' | 'accepted' | 'rejected' | 'expired'

export interface BuyerInfo {
  companyName: string
  gstNumber: string
  contactPerson: string
  email: string
  phone: string
  address: string
}

export interface ProductRequirement {
  productName: string
  sku: string
  requiredQuantity: number
  targetPrice?: number
  requiredDeliveryDate: string
  message: string
  attachmentUrl?: string
}

export interface Quotation {
  id: string
  rfqId: string
  sellerId: string
  unitPrice: number
  taxPercent: number
  shippingCost: number
  deliveryDays: number
  creditDays?: number
  validUntil: string
  notes: string
  totalAmount: number
  quotedAt: string
  status: 'active' | 'accepted' | 'rejected' | 'expired' | 'countered'
}

export interface NegotiationEntry {
  id: string
  rfqId: string
  type: 'seller_quote' | 'buyer_counter' | 'seller_response'
  actorName: string
  unitPrice: number
  quantity: number
  totalAmount: number
  message: string
  createdAt: string
}

export interface RFQ {
  id: string
  rfqNumber: string
  buyerId: string
  sellerId: string
  status: RFQStatus
  buyer: BuyerInfo
  product: ProductRequirement
  currentQuotation?: Quotation
  negotiationHistory: NegotiationEntry[]
  createdAt: string
  updatedAt: string
}

export interface QuotationFormData {
  unitPrice: string
  taxPercent: string
  shippingCost: string
  deliveryDays: string
  creditDays: string
  validUntil: string
  notes: string
}

export interface QuotationFormErrors {
  unitPrice?: string
  taxPercent?: string
  shippingCost?: string
  deliveryDays?: string
  creditDays?: string
  validUntil?: string
  notes?: string
}
