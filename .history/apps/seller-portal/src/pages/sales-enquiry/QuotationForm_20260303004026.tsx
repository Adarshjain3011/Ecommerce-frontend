import React, { useState, useEffect } from 'react'
import { Button, TextField } from '@ecom-b2b/ui'
import type { QuotationFormData, QuotationFormErrors, RFQ } from '@ecom-b2b/types'

interface QuotationFormProps {
  rfq: RFQ
  onSubmit: (data: QuotationFormData) => Promise<void>
  isEdit?: boolean
}

const QuotationForm: React.FC<QuotationFormProps> = ({ rfq, onSubmit, isEdit = false }) => {
  const [formData, setFormData] = useState<QuotationFormData>({
    unitPrice: rfq.currentQuotation?.unitPrice.toString() || '',
    taxPercent: rfq.currentQuotation?.taxPercent.toString() || '18',
    shippingCost: rfq.currentQuotation?.shippingCost.toString() || '',
    deliveryDays: rfq.currentQuotation?.deliveryDays.toString() || '',
    creditDays: rfq.currentQuotation?.creditDays?.toString() || '',
    validUntil: rfq.currentQuotation?.validUntil || '',
    notes: rfq.currentQuotation?.notes || '',
  })

  const [errors, setErrors] = useState<QuotationFormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [totalAmount, setTotalAmount] = useState(0)

  useEffect(() => {
    calculateTotal()
  }, [formData.unitPrice, formData.taxPercent, formData.shippingCost])

  const calculateTotal = () => {
    const unitPrice = parseFloat(formData.unitPrice) || 0
    const quantity = rfq.product.requiredQuantity
    const taxPercent = parseFloat(formData.taxPercent) || 0
    const shippingCost = parseFloat(formData.shippingCost) || 0

    const subtotal = unitPrice * quantity
    const taxAmount = (subtotal * taxPercent) / 100
    const total = subtotal + taxAmount + shippingCost

    setTotalAmount(total)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  const validateForm = (): boolean => {
    const newErrors: QuotationFormErrors = {}

    // Unit Price validation
    if (!formData.unitPrice.trim()) {
      newErrors.unitPrice = 'Unit price is required'
    } else if (parseFloat(formData.unitPrice) <= 0) {
      newErrors.unitPrice = 'Unit price must be positive'
    } else if (isNaN(parseFloat(formData.unitPrice))) {
      newErrors.unitPrice = 'Unit price must be a valid number'
    }

    // Tax Percent validation
    if (formData.taxPercent && (parseFloat(formData.taxPercent) < 0 || parseFloat(formData.taxPercent) > 100)) {
      newErrors.taxPercent = 'Tax percent must be between 0 and 100'
    }

    // Shipping Cost validation
    if (formData.shippingCost && parseFloat(formData.shippingCost) < 0) {
      newErrors.shippingCost = 'Shipping cost cannot be negative'
    }

    // Delivery Days validation
    if (!formData.deliveryDays.trim()) {
      newErrors.deliveryDays = 'Delivery days is required'
    } else if (parseInt(formData.deliveryDays) <= 0) {
      newErrors.deliveryDays = 'Delivery days must be positive'
    } else if (isNaN(parseInt(formData.deliveryDays))) {
      newErrors.deliveryDays = 'Delivery days must be a valid number'
    }

    // Credit Days validation (optional)
    if (formData.creditDays && parseInt(formData.creditDays) < 0) {
      newErrors.creditDays = 'Credit days cannot be negative'
    }

    // Valid Until validation
    if (!formData.validUntil.trim()) {
      newErrors.validUntil = 'Valid until date is required'
    } else {
      const validUntilDate = new Date(formData.validUntil)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (validUntilDate < today) {
        newErrors.validUntil = 'Valid until date must be in the future'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(formData)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {isEdit ? 'Update Quotation' : 'Submit Quotation'}
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Provide your best quote for this RFQ
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Unit Price *"
            type="number"
            name="unitPrice"
            value={formData.unitPrice}
            onChange={handleChange}
            placeholder="Enter unit price"
            step="0.01"
            error={errors.unitPrice}
            required
          />
          <TextField
            label="Tax %"
            type="number"
            name="taxPercent"
            value={formData.taxPercent}
            onChange={handleChange}
            placeholder="18"
            step="0.01"
            error={errors.taxPercent}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Shipping Cost"
            type="number"
            name="shippingCost"
            value={formData.shippingCost}
            onChange={handleChange}
            placeholder="Enter shipping cost"
            step="0.01"
            error={errors.shippingCost}
          />
          <TextField
            label="Delivery Days *"
            type="number"
            name="deliveryDays"
            value={formData.deliveryDays}
            onChange={handleChange}
            placeholder="Enter delivery days"
            error={errors.deliveryDays}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Credit Days (Optional)"
            type="number"
            name="creditDays"
            value={formData.creditDays}
            onChange={handleChange}
            placeholder="Enter credit days"
            error={errors.creditDays}
          />
          <TextField
            label="Valid Until *"
            type="date"
            name="validUntil"
            value={formData.validUntil}
            onChange={handleChange}
            error={errors.validUntil}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notes
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Add any additional notes or terms..."
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Price Summary */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-blue-900 mb-3">Price Summary</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-blue-800">Quantity:</span>
              <span className="font-medium text-blue-900">
                {rfq.product.requiredQuantity.toLocaleString()} units
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-800">Subtotal:</span>
              <span className="font-medium text-blue-900">
                ₹{((parseFloat(formData.unitPrice) || 0) * rfq.product.requiredQuantity).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-800">Tax ({formData.taxPercent}%):</span>
              <span className="font-medium text-blue-900">
                ₹{(((parseFloat(formData.unitPrice) || 0) * rfq.product.requiredQuantity * (parseFloat(formData.taxPercent) || 0)) / 100).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-800">Shipping:</span>
              <span className="font-medium text-blue-900">
                ₹{(parseFloat(formData.shippingCost) || 0).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-blue-300">
              <span className="text-blue-900 font-semibold">Total Amount:</span>
              <span className="text-lg font-bold text-blue-900">
                ₹{totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="px-6"
          >
            {isSubmitting ? 'Submitting...' : isEdit ? 'Update Quotation' : 'Submit Quotation'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default QuotationForm
