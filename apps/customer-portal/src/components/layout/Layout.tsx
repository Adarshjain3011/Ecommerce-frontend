import React from 'react'
import Header from './Header'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>{children}</main>
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">About Us</h3>
              <p className="text-gray-400 text-sm">
                Leading B2B & B2C e-commerce platform for businesses and individuals.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Customer Service</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Help Center</li>
                <li>Returns</li>
                <li>Shipping Info</li>
                <li>Track Order</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">For Business</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>B2B Registration</li>
                <li>Bulk Orders</li>
                <li>Credit Terms</li>
                <li>Become a Seller</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: support@ecom-b2b.com</li>
                <li>Phone: +91 1800-123-4567</li>
                <li>Mon-Sat: 9AM - 6PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
            <p>&copy; 2026 ECOM B2B. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
