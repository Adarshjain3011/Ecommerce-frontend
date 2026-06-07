import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@ecom-b2b/ui'
import { adminMenu } from '../sidebarMenu'
import Dashboard from '../pages/Dashboard'
import Login from '../pages/Login'
import Settings from '../pages/Settings'

// Vendors
import VendorList from '../pages/vendors/VendorList'
import VendorDetail from '../pages/vendors/VendorDetail'

// Customers
import CustomerList from '../pages/customers/CustomerList'
import CustomerDetail from '../pages/customers/CustomerDetail'

// RFQs
import RFQList from '../pages/rfqs/RFQList'
import RFQDetail from '../pages/rfqs/RFQDetail'

// Orders
import OrderList from '../pages/orders/OrderList'
import OrderDetail from '../pages/orders/OrderDetail'

// Products
import ProductList from '../pages/products/ProductList'
import ProductDetail from '../pages/products/ProductDetail'

// Categories
import Categories from '../pages/Categories'

// Finance
import Finance from '../pages/Finance'

// Subscription
import SubscriptionPlans from '../pages/SubscriptionPlans'

// Commission
import CommissionSettings from '../pages/CommissionSettings'

// Disputes
import DisputeList from '../pages/disputes/DisputeList'
import DisputeDetail from '../pages/disputes/DisputeDetail'

const AppRoutes = () => {
  const isAuthenticated = localStorage.getItem('admin_token')

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    window.location.href = '/login'
  }

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <MainLayout
            menu={adminMenu}
            userName="Admin"
            userInitials="AD"
            onLogout={handleLogout}
            logoTitle="Admin Portal"
            logoSubtitle="ECOM B2B"
          />
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        
        {/* Vendors */}
        <Route path="vendors" element={<VendorList />} />
        <Route path="vendors/:id" element={<VendorDetail />} />
        
        {/* Customers */}
        <Route path="customers" element={<CustomerList />} />
        <Route path="customers/:id" element={<CustomerDetail />} />
        
        {/* RFQs */}
        <Route path="rfqs" element={<RFQList />} />
        <Route path="rfqs/:id" element={<RFQDetail />} />
        
        {/* Orders */}
        <Route path="orders" element={<OrderList />} />
        <Route path="orders/:id" element={<OrderDetail />} />
        
        {/* Products */}
        <Route path="products" element={<ProductList />} />
        <Route path="products/:id" element={<ProductDetail />} />
        
        {/* Categories */}
        <Route path="categories" element={<Categories />} />
        
        {/* Finance */}
        <Route path="finance" element={<Finance />} />
        
        {/* Subscription Plans */}
        <Route path="subscriptions" element={<SubscriptionPlans />} />
        
        {/* Commission Settings */}
        <Route path="commission" element={<CommissionSettings />} />
        
        {/* Disputes */}
        <Route path="disputes" element={<DisputeList />} />
        <Route path="disputes/:id" element={<DisputeDetail />} />
        
        {/* Settings */}
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="/login" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default AppRoutes
