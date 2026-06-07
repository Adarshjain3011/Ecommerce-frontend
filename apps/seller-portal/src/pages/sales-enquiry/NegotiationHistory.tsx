import React from 'react'
import type { NegotiationEntry } from '@ecom-b2b/types'

interface NegotiationHistoryProps {
  history: NegotiationEntry[]
}

const NegotiationHistory: React.FC<NegotiationHistoryProps> = ({ history }) => {
  const getEntryIcon = (type: NegotiationEntry['type']) => {
    switch (type) {
      case 'seller_quote':
        return (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
            <svg
              className="h-5 w-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
        )
      case 'buyer_counter':
        return (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
            <svg
              className="h-5 w-5 text-orange-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              />
            </svg>
          </div>
        )
      case 'seller_response':
        return (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-5 w-5 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
              />
            </svg>
          </div>
        )
    }
  }

  const getEntryTitle = (type: NegotiationEntry['type']) => {
    switch (type) {
      case 'seller_quote':
        return 'Seller Quotation'
      case 'buyer_counter':
        return 'Buyer Counter Offer'
      case 'seller_response':
        return 'Seller Response'
    }
  }

  if (history.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="text-center py-8">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No negotiation history</h3>
          <p className="mt-1 text-sm text-gray-500">
            Submit your quotation to start the negotiation.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Negotiation Timeline</h3>
      <div className="flow-root">
        <ul className="-mb-8">
          {history.map((entry, idx) => (
            <li key={entry.id}>
              <div className="relative pb-8">
                {idx !== history.length - 1 && (
                  <span
                    className="absolute top-8 left-4 -ml-px h-full w-0.5 bg-gray-200"
                    aria-hidden="true"
                  />
                )}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 relative p-6">
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      {getEntryIcon(entry.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-gray-900">
                          {getEntryTitle(entry.type)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(entry.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        <span className="font-medium">{entry.actorName}</span>
                      </p>
                      <div className="mt-3 bg-gray-50 rounded-lg p-3 border border-gray-100">
                        <div className="grid grid-cols-3 gap-3 text-sm">
                          <div>
                            <span className="text-gray-600">Unit Price:</span>
                            <p className="font-semibold text-gray-900">
                              ₹{entry.unitPrice.toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-600">Quantity:</span>
                            <p className="font-semibold text-gray-900">
                              {entry.quantity.toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-600">Total:</span>
                            <p className="font-semibold text-gray-900">
                              ₹{entry.totalAmount.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        {entry.message && (
                          <div className="mt-3 pt-3 border-t border-gray-200">
                            <p className="text-sm text-gray-700">{entry.message}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default NegotiationHistory
