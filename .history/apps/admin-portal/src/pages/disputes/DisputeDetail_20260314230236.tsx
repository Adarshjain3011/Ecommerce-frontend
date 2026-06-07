import { useParams, useNavigate } from 'react-router-dom'
import { TextField, Button, SelectBox } from '@ecom-b2b/ui'

const DisputeDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const dispute = {
    id: 'DSP-001',
    type: 'Order',
    orderType: 'B2B',
    orderId: 'ORD-2401',
    buyer: 'ABC Corporation',
    vendor: 'TechStore India',
    status: 'Open',
    date: '2024-03-15',
    issue: 'Quality Issue',
    description: '5 out of 50 laptops received are defective. Screen flickering and battery issues.',
    buyerEvidence: ['invoice.pdf', 'defective-items.jpg', 'video-proof.mp4'],
    vendorResponse: 'We will inspect and replace the defective items within 3 business days.',
    vendorEvidence: ['quality-certificate.pdf'],
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate('/disputes')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium mb-2 inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Disputes
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Dispute Details</h1>
          <p className="text-gray-600">Dispute ID: {id}</p>
        </div>
        <span className="px-4 py-2 rounded-full text-sm font-semibold bg-amber-100 text-amber-800">
          {dispute.status}
        </span>
      </div>

      {/* Dispute Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Dispute Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextField label="Type" type="text" value={dispute.type} onChange={() => {}} disabled />
          <TextField label="Order Type" type="text" value={dispute.orderType} onChange={() => {}} disabled />
          <TextField label="Order ID" type="text" value={dispute.orderId} onChange={() => {}} disabled />
          <TextField label="Buyer" type="text" value={dispute.buyer} onChange={() => {}} disabled />
          <TextField label="Vendor" type="text" value={dispute.vendor} onChange={() => {}} disabled />
          <TextField label="Issue Type" type="text" value={dispute.issue} onChange={() => {}} disabled />
          <TextField label="Date Filed" type="text" value={dispute.date} onChange={() => {}} disabled />
        </div>
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">{dispute.description}</p>
        </div>
      </div>

      {/* Evidence */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Evidence</h2>
        
        <div className="mb-6">
          <h3 className="text-md font-semibold text-gray-900 mb-3">Buyer Evidence</h3>
          <div className="space-y-2">
            {dispute.buyerEvidence.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-medium text-gray-900">{file}</span>
                </div>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-md font-semibold text-gray-900 mb-3">Vendor Response</h3>
          <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg mb-3">{dispute.vendorResponse}</p>
          <div className="space-y-2">
            {dispute.vendorEvidence.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-amber-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-medium text-gray-900">{file}</span>
                </div>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resolution Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Resolution</h2>
        <div className="space-y-6">
          <SelectBox
            label="Resolution Status"
            value=""
            onChange={() => {}}
            options={[
              { value: '', label: 'Select status' },
              { value: 'favor_buyer', label: 'In Favor of Buyer' },
              { value: 'favor_vendor', label: 'In Favor of Vendor' },
              { value: 'partial', label: 'Partial Resolution' },
              { value: 'rejected', label: 'Reject Dispute' },
            ]}
          />
          
          <TextField
            label="Resolution Notes"
            type="text"
            placeholder="Enter your resolution notes..."
            value=""
            onChange={() => {}}
          />

          <TextField
            label="Refund Amount (if applicable)"
            type="number"
            placeholder="Enter refund amount"
            value=""
            onChange={() => {}}
          />

          <div className="flex justify-end space-x-4 pt-4 border-t">
            <Button variant="secondary">
              Request More Info
            </Button>
            <Button variant="primary">
              Submit Resolution
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DisputeDetail
