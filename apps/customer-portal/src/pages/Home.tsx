import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAccountType } from '../context/AccountTypeContext'
import ProductCard from '../components/product/ProductCard'
import B2BRegistrationModal from '../components/common/B2BRegistrationModal'
import type { Product } from '@ecom-b2b/types'

// Mock products data with more items
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life and superior sound quality',
    price: 2999,
    b2bPrice: 2499,
    moq: 10,
    sku: 'WBH-001',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'],
    stock: 50,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    description: 'Fitness tracker with heart rate monitor, GPS, and advanced health features',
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
    id: '3',
    name: 'Premium Laptop Backpack',
    description: 'Water-resistant backpack with laptop compartment and ergonomic design',
    price: 1499,
    b2bPrice: 1199,
    moq: 20,
    sku: 'LBP-003',
    categoryId: 'accessories',
    sellerId: 'seller-2',
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'],
    stock: 100,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'USB-C Hub 7-in-1',
    description: 'Multi-port adapter with HDMI, USB 3.0, and SD card reader',
    price: 899,
    b2bPrice: 699,
    moq: 50,
    sku: 'UCH-004',
    categoryId: 'electronics',
    sellerId: 'seller-2',
    images: ['https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop'],
    stock: 8,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Mechanical Keyboard RGB',
    description: 'Gaming mechanical keyboard with customizable RGB lighting',
    price: 3499,
    b2bPrice: 2999,
    moq: 15,
    sku: 'MKR-005',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop'],
    stock: 45,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '6',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking',
    price: 799,
    b2bPrice: 649,
    moq: 30,
    sku: 'WM-006',
    categoryId: 'electronics',
    sellerId: 'seller-2',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop'],
    stock: 120,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '7',
    name: 'Portable Power Bank 20000mAh',
    description: 'High-capacity power bank with fast charging support',
    price: 1299,
    b2bPrice: 1099,
    moq: 25,
    sku: 'PPB-007',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop'],
    stock: 75,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '8',
    name: 'Phone Stand Holder',
    description: 'Adjustable aluminum phone stand for desk',
    price: 499,
    b2bPrice: 399,
    moq: 50,
    sku: 'PSH-008',
    categoryId: 'accessories',
    sellerId: 'seller-2',
    images: ['https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop'],
    stock: 200,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '9',
    name: 'Wireless Earbuds Pro',
    description: 'True wireless earbuds with active noise cancellation and premium sound',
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
    id: '10',
    name: '4K Webcam HD',
    description: 'Professional webcam with auto-focus and built-in microphone',
    price: 2499,
    b2bPrice: 1999,
    moq: 15,
    sku: 'WC4K-010',
    categoryId: 'electronics',
    sellerId: 'seller-2',
    images: ['https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400&h=400&fit=crop'],
    stock: 40,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '11',
    name: 'Bluetooth Speaker Portable',
    description: 'Waterproof speaker with 360° sound and 12-hour battery',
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
    id: '12',
    name: 'Desk Lamp LED Smart',
    description: 'Adjustable LED desk lamp with wireless charging pad',
    price: 1799,
    b2bPrice: 1499,
    moq: 20,
    sku: 'DLS-012',
    categoryId: 'home',
    sellerId: 'seller-2',
    images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop'],
    stock: 95,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '13',
    name: 'Fitness Tracker Band',
    description: 'Activity tracker with sleep monitoring and heart rate sensor',
    price: 1999,
    b2bPrice: 1699,
    moq: 25,
    sku: 'FTB-013',
    categoryId: 'electronics',
    sellerId: 'seller-1',
    images: ['https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop'],
    stock: 110,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '14',
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charger compatible with all Qi devices',
    price: 899,
    b2bPrice: 699,
    moq: 40,
    sku: 'WCP-014',
    categoryId: 'electronics',
    sellerId: 'seller-2',
    images: ['https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=400&fit=crop'],
    stock: 150,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '15',
    name: 'Gaming Headset RGB',
    description: 'Professional gaming headset with 7.1 surround sound',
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

const categories = [
  { id: '1', name: 'Electronics', icon: '💻', color: 'bg-gradient-to-br from-orange-100 to-orange-200 text-orange-700 hover:from-orange-200 hover:to-orange-300' },
  { id: '2', name: 'Fashion', icon: '👕', color: 'bg-gradient-to-br from-pink-100 to-pink-200 text-pink-700 hover:from-pink-200 hover:to-pink-300' },
  { id: '3', name: 'Home & Kitchen', icon: '🏠', color: 'bg-gradient-to-br from-amber-100 to-amber-200 text-amber-700 hover:from-amber-200 hover:to-amber-300' },
  { id: '4', name: 'Sports', icon: '⚽', color: 'bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-700 hover:from-emerald-200 hover:to-emerald-300' },
  { id: '5', name: 'Books', icon: '📚', color: 'bg-gradient-to-br from-purple-100 to-purple-200 text-purple-700 hover:from-purple-200 hover:to-purple-300' },
  { id: '6', name: 'Toys', icon: '🎮', color: 'bg-gradient-to-br from-rose-100 to-rose-200 text-rose-700 hover:from-rose-200 hover:to-rose-300' },
  { id: '7', name: 'Beauty', icon: '💄', color: 'bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-700 hover:from-indigo-200 hover:to-indigo-300' },
  { id: '8', name: 'More', icon: '➕', color: 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300' },
]

const Home = () => {
  const { isB2B, canSwitchToB2B } = useAccountType()
  const [showB2BModal, setShowB2BModal] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [email, setEmail] = useState('')

  const [currentSlide, setCurrentSlide] = useState(0)

  // Hot Deal countdown timer (24 hours from now)
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return { hours: 23, minutes: 59, seconds: 59 } // Reset
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const slides = [
    {
      id: 1,
      title: isB2B ? 'Business Solutions' : 'vivo X200T | Sale Live',
      subtitle: isB2B ? 'Bulk Orders & Best Prices' : 'From ₹3,056/M*',
      description: isB2B ? 'Unlock exclusive discounts up to 30% OFF' : '50 MP ZEISS telephoto camera',
      badge: isB2B ? 'B2B EXCLUSIVE' : 'VALENTINE\'S SALE',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop',
      gradient: 'from-blue-600 via-indigo-600 to-purple-700',
      textColor: 'text-white',
      badgeColor: 'bg-red-500 text-white',
      buttonText: 'Shop Now',
      buttonLink: '/products'
    },
    {
      id: 2,
      title: 'OPPO K14x 5G',
      subtitle: 'Launch Feb 10, 12 PM',
      description: 'Endurance powerhouse with 45W charging',
      badge: 'NEW LAUNCH',
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=600&fit=crop',
      gradient: 'from-gray-900 via-slate-800 to-zinc-900',
      textColor: 'text-white',
      badgeColor: 'bg-orange-500 text-white',
      buttonText: 'Notify Me',
      buttonLink: '/products'
    },
    {
      id: 3,
      title: 'Dolby Atmos Sound',
      subtitle: 'From ₹999*',
      description: 'Theatre experience at home with 10% OFF',
      badge: '10% INSTANT OFF',
      image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&h=600&fit=crop',
      gradient: 'from-green-500 via-teal-600 to-cyan-700',
      textColor: 'text-white',
      badgeColor: 'bg-yellow-400 text-gray-900',
      buttonText: 'Explore',
      buttonLink: '/products'
    },
    {
      id: 4,
      title: isB2B ? 'Enterprise Deals' : 'Smartwatch Pro',
      subtitle: isB2B ? 'Volume Discounts' : 'From ₹4,999*',
      description: isB2B ? 'Special pricing for bulk orders 100+ units' : 'Fitness tracking with heart rate & GPS',
      badge: isB2B ? 'BEST VALUE' : 'HOT DEAL',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
      gradient: 'from-orange-500 via-amber-600 to-yellow-600',
      textColor: 'text-white',
      badgeColor: 'bg-green-500 text-white',
      buttonText: isB2B ? 'Contact Sales' : 'Buy Now',
      buttonLink: '/products'
    },
    {
      id: 5,
      title: 'Gaming Laptops',
      subtitle: 'Up to 40% OFF',
      description: 'RTX 4060 powered gaming laptops',
      badge: 'MEGA SALE',
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=600&fit=crop',
      gradient: 'from-red-600 via-rose-600 to-pink-700',
      textColor: 'text-white',
      badgeColor: 'bg-yellow-400 text-gray-900',
      buttonText: 'Shop Now',
      buttonLink: '/products'
    },
    {
      id: 6,
      title: 'Wireless Earbuds',
      subtitle: 'Starting ₹1,299*',
      description: 'Active noise cancellation & 24hr battery',
      badge: 'BESTSELLER',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop',
      gradient: 'from-purple-600 via-violet-600 to-fuchsia-700',
      textColor: 'text-white',
      badgeColor: 'bg-orange-500 text-white',
      buttonText: 'Explore',
      buttonLink: '/products'
    },
    {
      id: 7,
      title: '4K Smart TVs',
      subtitle: 'From ₹19,999*',
      description: 'HDR10+ with built-in streaming apps',
      badge: 'SUPER SAVER',
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=600&fit=crop',
      gradient: 'from-blue-700 via-sky-600 to-cyan-600',
      textColor: 'text-white',
      badgeColor: 'bg-red-500 text-white',
      buttonText: 'View Deals',
      buttonLink: '/products'
    },
    {
      id: 8,
      title: 'Cameras & Lenses',
      subtitle: 'Up to 35% OFF',
      description: 'Professional photography equipment',
      badge: 'LIMITED OFFER',
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=600&fit=crop',
      gradient: 'from-emerald-600 via-green-600 to-lime-700',
      textColor: 'text-white',
      badgeColor: 'bg-blue-500 text-white',
      buttonText: 'Shop Now',
      buttonLink: '/products'
    }
  ]

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        if (prev >= slides.length - 3) return 0
        return prev + 1
      })
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <>
      {/* Hero Carousel Section */}
      <section className="relative overflow-hidden bg-slate-200 py-8">
        <div className="container mx-auto px-4">
          <div className="relative">
            {/* Slides Container */}
            <div className="overflow-visible">
              <div
                className="flex transition-transform duration-500 ease-out gap-4"
                style={{
                  transform: `translateX(-${currentSlide * 38.5}%)`
                }}
              >
                {slides.map((slide) => (
                  <div
                    key={slide.id}
                    className="flex-none w-[calc(38.5%-8px)] md:w-[calc(38.5%-12px)] mb-6"
                  >
                    <Link to={slide.buttonLink}>
                      <div className={`relative h-[280px] md:h-[320px] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.01] hover:z-10 bg-gradient-to-br ${slide.gradient}`}>
                        {/* Overlay Gradient for better text contrast */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                        
                        {/* Content */}
                        <div className="absolute inset-0 p-5 md:p-6 flex flex-col justify-between z-10">
                          <div>
                            {/* Badge */}
                            <div className="inline-block mb-2">
                              <span className={`${slide.badgeColor} px-3 py-1.5 rounded-lg text-[10px] md:text-xs font-bold uppercase tracking-wider shadow-lg backdrop-blur-sm`}>
                                {slide.badge}
                              </span>
                            </div>

                            {/* Title */}
                            <h3 className={`text-xl md:text-2xl font-bold mb-2 leading-tight ${slide.textColor} drop-shadow-lg`}>
                              {slide.title}
                            </h3>

                            {/* Subtitle */}
                            <p className={`text-base md:text-lg font-semibold mb-1.5 ${slide.textColor} drop-shadow-md`}>
                              {slide.subtitle}
                            </p>

                            {/* Description */}
                            <p className={`text-xs md:text-sm ${slide.textColor} opacity-90 line-clamp-2 drop-shadow-md`}>
                              {slide.description}
                            </p>
                          </div>

                          {/* Button */}
                          <div>
                            <span className="inline-flex items-center text-xs md:text-sm font-bold bg-white text-gray-900 px-4 md:px-5 py-2 md:py-2.5 rounded-lg shadow-lg hover:shadow-xl transition-all hover:bg-gray-50">
                              {slide.buttonText}
                              <svg className="w-3 h-3 md:w-4 md:h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                              </svg>
                            </span>
                          </div>
                        </div>

                        {/* Product Image Overlay */}
                        <div className="absolute right-0 bottom-0 w-3/5 h-3/5 opacity-25 md:opacity-30 pointer-events-none">
                          <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-contain drop-shadow-2xl transform translate-x-4 translate-y-4"
                          />
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
              disabled={currentSlide === 0}
              className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed text-gray-900 p-2.5 md:p-3 rounded-full transition-all shadow-xl border border-gray-200 hover:border-primary-500"
              aria-label="Previous slide"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => Math.min(slides.length - 3, prev + 1))}
              disabled={currentSlide >= slides.length - 3}
              className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed text-gray-900 p-2.5 md:p-3 rounded-full transition-all shadow-xl border border-gray-200 hover:border-primary-500"
              aria-label="Next slide"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-1.5 mt-5">
              {Array.from({ length: slides.length - 2 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-primary-600 w-8 shadow-md' 
                      : 'bg-gray-300 w-2 hover:bg-gray-400 hover:w-4'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* B2B Registration CTA Banner */}
      {!isB2B && !canSwitchToB2B && (
        <section className="bg-gradient-to-r from-purple-600 to-primary-600 py-6">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-white text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold mb-1">
                  🏢 Looking for Bulk Orders?
                </h3>
                <p className="text-purple-100 text-sm md:text-base">
                  Register for B2B and get exclusive discounts, flexible credit terms & more!
                </p>
              </div>
              <button
                onClick={() => setShowB2BModal(true)}
                className="bg-white text-purple-600 px-6 md:px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-all shadow-lg whitespace-nowrap"
              >
                Register for B2B →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Shop by Category</h2>
            <p className="text-gray-600 text-lg">Explore our wide range of products across different categories</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-6">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`${category.color} p-4 md:p-5 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 text-center group relative overflow-hidden`}
              >
                {/* Decorative background circle */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/20 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500"></div>
                
                <div className="relative z-10">
                  <div className="text-4xl md:text-5xl mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">
                    {category.icon}
                  </div>
                  <div className="font-bold text-xs md:text-sm">
                    {category.name}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 md:py-16 bg-rose-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Best Products
            </h2>
            <Link
              to="/products"
              className="text-sm md:text-base text-gray-700 hover:text-primary-600 font-semibold flex items-center gap-1"
            >
              View More
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Banner Section */}
      <section className="bg-primary-600 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Free Shipping */}
            <div className="flex items-center gap-4 text-white">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg md:text-xl mb-1">Free Shipping</h3>
                <p className="text-white/90 text-sm md:text-base">Free Shipping on Payment</p>
              </div>
            </div>

            {/* Return Policy */}
            <div className="flex items-center gap-4 text-white">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg md:text-xl mb-1">Return Policy</h3>
                <p className="text-white/90 text-sm md:text-base">24 Hours Return Policy</p>
              </div>
            </div>

            {/* Secured Payment */}
            <div className="flex items-center gap-4 text-white">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg md:text-xl mb-1">Secured Payment</h3>
                <p className="text-white/90 text-sm md:text-base">Secure Card Payments</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands/Partners Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Trusted By Leading Brands</h2>
            <p className="text-gray-600">Join thousands of businesses who trust us</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 items-center">
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-2xl md:text-3xl font-bold text-gray-400">BRAND</div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-2xl md:text-3xl font-bold text-gray-400">LOGO</div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-2xl md:text-3xl font-bold text-gray-400">SONY</div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-2xl md:text-3xl font-bold text-gray-400">APPLE</div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-2xl md:text-3xl font-bold text-gray-400">DELL</div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-2xl md:text-3xl font-bold text-gray-400">HP</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Category Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Popular Category
            </h2>
            <Link
              to="/products"
              className="text-gray-900 hover:text-primary-600 font-semibold flex items-center gap-2 transition-colors group"
            >
              View More
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Promo Cards */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Table Card */}
            <div className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=1000&h=1000&fit=crop"
                  alt="Interior background"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-indigo-900/70 to-purple-900/80"></div>
              </div>
              
              {/* Content */}
              <div className="relative h-full flex flex-col p-10 md:p-12 min-h-[500px]">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 text-xs font-bold text-white bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full w-fit shadow-lg border border-white/30">
                  <svg className="w-3.5 h-3.5 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                  </svg>
                  NEW ARRIVAL
                </div>

                {/* Text Content */}
                <div className="flex-1 flex flex-col justify-center text-center my-8">
                  <h3 className="text-5xl md:text-6xl font-black text-white mb-4 leading-tight tracking-tight drop-shadow-2xl">
                    Table For You
                  </h3>
                  <p className="text-white/90 text-lg md:text-xl mb-8 max-w-md mx-auto font-medium drop-shadow-lg">
                    Discover our exclusive collection of<br />premium furniture
                  </p>
                  <button className="mx-auto bg-white hover:bg-gray-100 text-gray-900 px-12 py-4 rounded-full font-bold text-lg transition-all shadow-2xl hover:shadow-white/50 hover:scale-110 active:scale-95 transform">
                    Shop Now
                  </button>
                </div>
              </div>
            </div>

            {/* Modern Living Card */}
            <div className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&h=1000&fit=crop"
                  alt="Modern living room"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-rose-900/80 via-pink-900/70 to-orange-900/80"></div>
              </div>
              
              {/* Content */}
              <div className="relative h-full flex flex-col p-10 md:p-12 min-h-[500px]">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 text-xs font-bold text-white bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full w-fit shadow-lg border border-white/30">
                  <svg className="w-3.5 h-3.5 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  SPECIAL OFFER
                </div>

                {/* Text Content */}
                <div className="flex-1 flex flex-col justify-center text-center my-8">
                  <h3 className="text-5xl md:text-6xl font-black text-white mb-4 leading-tight tracking-tight drop-shadow-2xl">
                    Transform Your Space
                  </h3>
                  <p className="text-white/90 text-lg md:text-xl mb-8 max-w-md mx-auto font-medium drop-shadow-lg">
                    Elevate your home with our curated<br />collection of modern designs
                  </p>
                  <button className="mx-auto bg-white hover:bg-gray-100 text-gray-900 px-12 py-4 rounded-full font-bold text-lg transition-all shadow-2xl hover:shadow-white/50 hover:scale-110 active:scale-95 transform">
                    Explore Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hot Deal Section */}
      <section className="py-16 md:py-20 bg-purple-50">
        <div className="container mx-auto px-4">
          {/* Hot Deal Products */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3 mb-2">
                <span className="bg-primary-600 text-white p-2 rounded-lg">🔥</span>
                Hot Deal Products
              </h3>
              <div className="flex items-center gap-3 ml-12">
                <span className="text-sm text-gray-600">Deals end in:</span>
                <div className="flex items-center gap-2">
                  <div className="bg-red-600 text-white px-3 py-1.5 rounded-lg font-bold text-sm min-w-[45px] text-center">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <span className="text-gray-400 font-bold">:</span>
                  <div className="bg-red-600 text-white px-3 py-1.5 rounded-lg font-bold text-sm min-w-[45px] text-center">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <span className="text-gray-400 font-bold">:</span>
                  <div className="bg-red-600 text-white px-3 py-1.5 rounded-lg font-bold text-sm min-w-[45px] text-center">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                </div>
              </div>
            </div>
            <Link
              to="/products"
              className="text-gray-900 hover:text-primary-600 font-semibold flex items-center gap-2 transition-colors group"
            >
              View All Deals
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {mockProducts.slice(0, 10).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Suggested For You Section */}
      <section className="py-16 md:py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
              <span className="text-3xl">✨</span>
              Suggested For You
            </h2>
            <Link
              to="/products"
              className="text-gray-900 hover:text-primary-600 font-semibold flex items-center gap-2 transition-colors group"
            >
              View More
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {mockProducts.slice(10, 15).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary-600 to-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-white/20 px-4 py-2 rounded-full text-white text-sm font-medium mb-4">
              📧 Stay Updated
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Get exclusive deals, new arrivals, and insider updates delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30"
              />
              <button
                onClick={() => {
                  if (email) {
                    alert('Thank you for subscribing!')
                    setEmail('')
                  }
                }}
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                Subscribe Now
              </button>
            </div>
            <p className="text-white/70 text-sm mt-4">
              🔒 We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-8 md:py-12 bg-white border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-primary-600 mb-3">24/7</div>
              <div className="text-gray-700 text-base md:text-lg font-medium">Customer Support</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-purple-600 mb-3">100%</div>
              <div className="text-gray-700 text-base md:text-lg font-medium">Secure Payment</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-green-600 mb-3">30 Days</div>
              <div className="text-gray-700 text-base md:text-lg font-medium">Easy Returns</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-amber-600 mb-3">Free</div>
              <div className="text-gray-700 text-base md:text-lg font-medium">Shipping on ₹499+</div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Registration Modal */}
      <B2BRegistrationModal
        isOpen={showB2BModal}
        onClose={() => setShowB2BModal(false)}
        onSuccess={() => {
          alert('B2B registration submitted! We will review and activate your account soon.')
        }}
      />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-50 bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-2xl hover:shadow-primary-500/50 transition-all transform hover:scale-110 active:scale-95"
          aria-label="Scroll to top"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </>
  )
}

export default Home
