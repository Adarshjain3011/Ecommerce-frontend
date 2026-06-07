import React from 'react'
import { Link } from 'react-router-dom'
import { useAccountType } from '../../context/AccountTypeContext'
import type { Product } from '@ecom-b2b/types'

interface ProductCardProps {
  product: Product
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isB2B } = useAccountType()

  const displayPrice = isB2B && product.b2bPrice ? product.b2bPrice : product.price
  const hasDiscount = isB2B && product.b2bPrice && product.b2bPrice < product.price
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.b2bPrice!) / product.price) * 100)
    : 0

  return (
    <Link to={`/products/${product.id}`} className="block">
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group relative">
        {/* Image */}
        <div className="relative h-40 md:h-48 bg-gray-100 overflow-hidden">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        
        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
            -{discountPercent}%
          </div>
        )}

        {/* Stock Status */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 md:p-4">
        {/* Star Rating */}
        <div className="flex items-center mb-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className="w-3 h-3 md:w-4 md:h-4 text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
          ))}
        </div>

        {/* Product Name */}
        <h3 className="text-sm md:text-base font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Price Section */}
        <div className="flex items-center gap-2">
          {hasDiscount && (
            <span className="text-xs md:text-sm text-gray-400 line-through">
              ₹{product.price}
            </span>
          )}
          <span className="text-base md:text-lg font-bold text-primary-600">
            ₹{displayPrice}
          </span>
        </div>
      </div>

      {/* Add to Cart Button */}
      {product.stock > 0 && (
        <div
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            // Add to cart logic here
            console.log('Add to cart:', product.id)
          }}
          className="w-[135px] h-[48px] pl-6 pt-3 cursor-pointer bg-primary-100/50 group-hover:bg-primary-600 absolute -bottom-1 -right-1 transition-all duration-300 ease-in-out"
          style={{ borderRadius: '30px 0px 0px' }}
        >
          <div className="w-full h-full text-primary-600 group-hover:text-white">
            <span className="text-base font-semibold">Add To Cart</span>
          </div>
        </div>
      )}
      </div>
    </Link>
  )
}

export default ProductCard
