import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAccountType } from '../context/AccountTypeContext'
import ProductCard from '../components/product/ProductCard'
import type { Product } from '@ecom-b2b/types'

// Mock product data (would come from API in real app)
const mockProduct: Product = {
  id: '1',
  name: 'Wireless Bluetooth Headphones Premium',
  description: 'Experience crystal-clear audio with our premium wireless headphones featuring advanced noise-cancelling technology, 30-hour battery life, and superior comfort for all-day wear.',
  price: 2999,
  b2bPrice: 2499,
  moq: 10,
  sku: 'WBH-001',
  categoryId: 'electronics',
  sellerId: 'seller-1',
  images: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800&h=800&fit=crop',
  ],
  stock: 50,
  status: 'active',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

// Related products
const relatedProducts: Product[] = [
  {
    id: '2',
    name: 'Smart Watch Pro',
    description: 'Fitness tracker with heart rate monitor',
    price: 4999,
    b2bPrice: 4299,
    moq: 5,
    sku: 'SWP-002',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'],
    stock: 30,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '9',
    name: 'Wireless Earbuds Pro',
    description: 'True wireless earbuds with ANC',
    price: 3999,
    b2bPrice: 3499,
    moq: 10,
    sku: 'WEP-009',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop'],
    stock: 60,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '11',
    name: 'Bluetooth Speaker Portable',
    description: 'Waterproof speaker with 360° sound',
    price: 2299,
    b2bPrice: 1899,
    moq: 15,
    sku: 'BSP-011',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop'],
    stock: 85,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '15',
    name: 'Gaming Headset RGB',
    description: 'Professional gaming headset',
    price: 3299,
    b2bPrice: 2799,
    moq: 12,
    sku: 'GHR-015',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop'],
    stock: 65,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

const ProductDetail = () => {
  const { isB2B } = useAccountType()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews'>('description')

  const product = mockProduct // In real app, fetch by id

  const displayPrice = isB2B ? product.b2bPrice : product.price
  const savings = product.b2bPrice ? product.price - product.b2bPrice : 0

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-primary-600">Home</Link>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link to="/products" className="text-gray-600 hover:text-primary-600">Products</Link>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-10">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-[450px] md:h-[441px]">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? 'border-primary-600 shadow-md scale-105'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <svg className="w-8 h-8 mx-auto text-green-600 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-xs font-semibold text-green-900">Verified Product</p>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <svg className="w-8 h-8 mx-auto text-blue-600 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-xs font-semibold text-blue-900">1 Year Warranty</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <svg className="w-8 h-8 mx-auto text-purple-600 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                </svg>
                <p className="text-xs font-semibold text-purple-900">Easy Returns</p>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* SKU & Stock */}
            <div className="flex items-center gap-4 text-sm">
              <span className="text-gray-600">SKU: <span className="font-semibold text-gray-900">{product.sku}</span></span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                product.stock > 20 ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
              }`}>
                {product.stock > 20 ? '✓ In Stock' : `Only ${product.stock} left`}
              </span>
            </div>

            {/* Product Name */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600 font-medium">4.8 (247 reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-primary-50 to-orange-50 rounded-2xl p-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-primary-600">₹{displayPrice?.toLocaleString()}</span>
                {isB2B && (
                  <span className="text-xl text-gray-500 line-through">₹{product.price.toLocaleString()}</span>
                )}
              </div>
              {isB2B && (
                <div className="space-y-2">
                  <p className="text-green-700 font-semibold flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Save ₹{savings.toLocaleString()} with B2B pricing
                  </p>
                  <p className="text-sm text-gray-700">Minimum Order Quantity: <span className="font-bold">{product.moq} units</span></p>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="prose prose-sm">
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Key Features
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Advanced noise-cancelling technology</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>30-hour battery life with quick charge</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Premium comfort with soft ear cushions</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Bluetooth 5.0 with multi-device connectivity</span>
                </li>
              </ul>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              {/* Quantity Selector & Action Buttons */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border-2 border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2.5 hover:bg-gray-100 transition-colors flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 text-center font-bold text-lg border-0 focus:outline-none py-2.5"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2.5 hover:bg-gray-100 transition-colors flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  
                  <button className="px-5 py-2.5 border-2 border-primary-600 text-primary-600 rounded-lg font-bold hover:bg-primary-50 transition-colors flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>

                  <button className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-lg font-bold text-base transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Add to Cart
                  </button>
                </div>
                {isB2B && product.moq && quantity < product.moq && (
                  <p className="text-sm text-orange-600 font-medium mt-2">
                    Min order: {product.moq} units
                  </p>
                )}
              </div>
            </div>

            {/* Shipping Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-blue-900">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-semibold">Shipping Information</span>
              </div>
              <p className="text-sm text-blue-800">✓ Free shipping on orders above ₹499</p>
              <p className="text-sm text-blue-800">✓ Estimated delivery: 3-5 business days</p>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mb-12">
          <div className="border-b border-gray-200 mb-5">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab('description')}
                className={`pb-3 px-2 font-semibold transition-colors relative ${
                  activeTab === 'description'
                    ? 'text-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Description
                {activeTab === 'description' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('specifications')}
                className={`pb-3 px-2 font-semibold transition-colors relative ${
                  activeTab === 'specifications'
                    ? 'text-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Specifications
                {activeTab === 'specifications' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 px-2 font-semibold transition-colors relative ${
                  activeTab === 'reviews'
                    ? 'text-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Reviews (247)
                {activeTab === 'reviews' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"></div>
                )}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <h3 className="text-xl md:text-2xl font-bold mb-3">Product Description</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Immerse yourself in superior sound quality with our Wireless Bluetooth Headphones Premium. 
                  Engineered with advanced noise-cancelling technology, these headphones deliver an exceptional 
                  audio experience whether you're at home, commuting, or traveling.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The premium comfort design features soft, breathable ear cushions that provide hours of 
                  comfortable listening. The adjustable headband ensures a perfect fit for all head sizes, 
                  while the lightweight construction makes them ideal for extended wear.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  With an impressive 30-hour battery life and quick charge capability, you'll never be caught 
                  without your music. Bluetooth 5.0 technology provides seamless connectivity with multiple 
                  devices, and the built-in microphone ensures crystal-clear calls.
                </p>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-4">Technical Specifications</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Brand</span>
                      <span className="text-gray-900">Premium Audio</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Model</span>
                      <span className="text-gray-900">WBH-001</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Type</span>
                      <span className="text-gray-900">Over-Ear</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Connectivity</span>
                      <span className="text-gray-900">Bluetooth 5.0</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Range</span>
                      <span className="text-gray-900">10 meters</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Battery Life</span>
                      <span className="text-gray-900">30 hours</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Charging Time</span>
                      <span className="text-gray-900">2 hours</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Driver Size</span>
                      <span className="text-gray-900">40mm</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Weight</span>
                      <span className="text-gray-900">250g</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-semibold text-gray-700">Warranty</span>
                      <span className="text-gray-900">1 Year</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl md:text-2xl font-bold">Customer Reviews</h3>
                  <button className="px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    Write a Review
                  </button>
                </div>

                {/* Rating Summary */}
                <div className="flex items-center gap-8 mb-6 p-5 bg-gray-50 rounded-xl">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-gray-900 mb-2">4.8</div>
                    <div className="flex items-center gap-1 mb-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">247 Reviews</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center gap-3">
                        <span className="text-sm font-medium w-8">{stars} ★</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-400"
                            style={{ width: `${stars === 5 ? 75 : stars === 4 ? 15 : stars === 3 ? 7 : 2}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600 w-12">{stars === 5 ? '75%' : stars === 4 ? '15%' : stars === 3 ? '7%' : '2%'}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-6">
                  {[1, 2, 3].map((review) => (
                    <div key={review} className="border-b pb-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-gray-900">John Doe</span>
                            <span className="text-sm text-gray-500">• 2 weeks ago</span>
                          </div>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                          Verified Purchase
                        </span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">Excellent product quality!</h4>
                      <p className="text-gray-700 leading-relaxed">
                        The sound quality is amazing and the noise cancellation works perfectly. 
                        Very comfortable for long listening sessions. Highly recommended!
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Related Products</h2>
            <Link to="/products" className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-1">
              View All
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductDetail
