import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@ecom-b2b/ui'
import type { RFQ, QuotationFormData } from '@ecom-b2b/types'
import { toastr } from '@ecom-b2b/utils'
import RFQStatusBadge from './components/RFQStatusBadge'
import QuotationForm from './QuotationForm'
import NegotiationHistory from './NegotiationHistory'

// Mock data - Replace with API call
const mockRFQ: RFQ = {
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
    productName: 'Wireless Bluetooth Headphones',
    sku: 'WBH-001',
    requiredQuantity: 500,
    targetPrice: 1200,
    requiredDeliveryDate: '2024-03-15',
    message: 'Looking for bulk order of premium quality Bluetooth headphones with warranty. Need urgent delivery.',
    attachmentUrl: 'https://example.com/attachments/specifications.pdf',
  },
  negotiationHistory: [],
  createdAt: '2024-02-01T10:30:00Z',
  updatedAt: '2024-02-01T10:30:00Z',
}

const SalesEnquiryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [rfq, setRfq] = useState<RFQ | null>(null)
  const [loading, setLoading] = useState(true)
  const [showQuotationForm, setShowQuotationForm] = useState(false)

  useEffect(() => {
    loadRFQ()
  }, [id])

  const loadRFQ = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      setRfq(mockRFQ)
    } catch (error) {
      console.error('Error loading RFQ:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitQuotation = async (formData: QuotationFormData) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Quotation submitted:', formData)
      toastr.success('Quotation submitted successfully', 'Success')
      setShowQuotationForm(false)
      loadRFQ() // Reload to get updated data
    } catch (error) {
      console.error('Error submitting quotation:', error)
      toastr.error('Failed to submit quotation. Please try again.', 'Error')
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    )
  }

  if (!rfq) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 text-center py-12">
          <h3 className="text-lg font-medium text-gray-900">RFQ not found</h3>
          <Button onClick={() => navigate('/sales-enquiries')} className="mt-4">
            Back to Sales Enquiries
          </Button>
        </div>
      </div>
    )
  }

  const canSubmitQuotation = rfq.status === 'pending' || rfq.status === 'negotiation'
  const isAccepted = rfq.status === 'accepted'
  const isRejected = rfq.status === 'rejected'

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/sales-enquiries')}
              className="text-gray-600 hover:text-gray-900"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{rfq.rfqNumber}</h1>
              <p className="text-gray-600 mt-1">Sales Enquiry Details</p>
            </div>
          </div>
        </div>
        <RFQStatusBadge status={rfq.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Buyer Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Buyer Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600">Company Name</label>
                <p className="font-medium text-gray-900">{rfq.buyer.companyName}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">GST Number</label>
                <p className="font-medium text-gray-900">{rfq.buyer.gstNumber}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Contact Person</label>
                <p className="font-medium text-gray-900">{rfq.buyer.contactPerson}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <p className="font-medium text-gray-900">{rfq.buyer.email}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Phone</label>
                <p className="font-medium text-gray-900">{rfq.buyer.phone}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-gray-600">Delivery Address</label>
                <p className="font-medium text-gray-900">{rfq.buyer.address}</p>
              </div>
            </div>
          </div>

          {/* Product Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Product Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600">Product Name</label>
                <p className="font-medium text-gray-900">{rfq.product.productName}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">SKU</label>
                <p className="font-medium text-gray-900">{rfq.product.sku}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Required Quantity</label>
                <p className="font-medium text-gray-900">
                  {rfq.product.requiredQuantity.toLocaleString()} units
                </p>
              </div>
              {rfq.product.targetPrice && (
                <div>
                  <label className="text-sm text-gray-600">Target Price</label>
                  <p className="font-medium text-gray-900">₹{rfq.product.targetPrice.toLocaleString()}/unit</p>
                </div>
              )}
              <div>
                <label className="text-sm text-gray-600">Required Delivery Date</label>
                <p className="font-medium text-gray-900">
                  {new Date(rfq.product.requiredDeliveryDate).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
              {rfq.product.attachmentUrl && (
                <div>
                  <label className="text-sm text-gray-600">Attachment</label>
                  <a
                    href={rfq.product.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1"
                  >
                    View Document
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </div>
              )}
            </div>
            {rfq.product.message && (
              <div className="mt-4 pt-4 border-t">
                <label className="text-sm text-gray-600">Buyer Message</label>
                <p className="font-medium text-gray-900 mt-1">{rfq.product.message}</p>
              </div>
            )}
          </div>

          {/* Quotation Section */}
          {isAccepted && (
            <div className="bg-green-50 rounded-xl shadow-sm border border-green-200 p-6">
              <div className="text-center py-8">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-green-100 p-3">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-green-900">RFQ Awarded!</h3>
                <p className="text-green-700 mt-2">
                  Congratulations! Your quotation has been accepted by the buyer.
                </p>
              </div>
            </div>
          )}

          {isRejected && (
            <div className="bg-red-50 rounded-xl shadow-sm border border-red-200 p-6">
              <div className="text-center py-8">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-red-100 p-3">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-red-900">RFQ Closed</h3>
                <p className="text-red-700 mt-2">
                  This RFQ has been closed by the buyer.
                </p>
              </div>
            </div>
          )}

          {canSubmitQuotation && (
            <>
              {!showQuotationForm && !rfq.currentQuotation && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="text-center py-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Ready to Submit Your Quotation?
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Provide your best pricing and terms to win this RFQ
                    </p>
                    <Button onClick={() => setShowQuotationForm(true)}>
                      Create Quotation
                    </Button>
                  </div>
                </div>
              )}

              {(showQuotationForm || rfq.currentQuotation) && (
                <QuotationForm
                  rfq={rfq}
                  onSubmit={handleSubmitQuotation}
                  isEdit={!!rfq.currentQuotation}
                />
              )}
            </>
          )}

          {/* Negotiation History */}
          {rfq.negotiationHistory.length > 0 && (
            <NegotiationHistory history={rfq.negotiationHistory} />
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Quick Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Info</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600">RFQ Status</label>
                <div className="mt-1">
                  <RFQStatusBadge status={rfq.status} />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-600">Created On</label>
                <p className="font-medium text-gray-900">
                  {new Date(rfq.createdAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Last Updated</label>
                <p className="font-medium text-gray-900">
                  {new Date(rfq.updatedAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>
              {rfq.currentQuotation && (
                <div>
                  <label className="text-sm text-gray-600">Quotation Valid Until</label>
                  <p className="font-medium text-gray-900">
                    {new Date(rfq.currentQuotation.validUntil).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Current Quotation Summary */}
          {rfq.currentQuotation && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Quotation</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Unit Price:</span>
                  <span className="font-semibold text-gray-900">
                    ₹{rfq.currentQuotation.unitPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax:</span>
                  <span className="font-semibold text-gray-900">
                    {rfq.currentQuotation.taxPercent}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping:</span>
                  <span className="font-semibold text-gray-900">
                    ₹{rfq.currentQuotation.shippingCost.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery:</span>
                  <span className="font-semibold text-gray-900">
                    {rfq.currentQuotation.deliveryDays} days
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-200">
                  <span className="text-gray-900 font-semibold">Total:</span>
                  <span className="text-lg font-bold text-gray-900">
                    ₹{rfq.currentQuotation.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SalesEnquiryDetail
