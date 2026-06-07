import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { MainLayout } from '@ecom-b2b/ui'
import Dashboard from '../pages/Dashboard'
import Login from '../pages/Login'
import MyProducts from '../pages/MyProducts'
import AddProduct from '../pages/AddProduct'
import { sellerMenu } from '../sidebarMenu'

const AppRoutes = () => {
  const isAuthenticated = localStorage.getItem('seller_token')
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('seller_token')
    navigate('/login')
  }

  const getInitials = (name?: string) => {
    if (!name) return 'DS'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
      <Route
        element={
          <MainLayout
            menu={sellerMenu}
            onLogout={handleLogout}
            userName="Demo Seller"
            userInitials={getInitials('Demo Seller')}
            logoTitle="Seller Portal"
            logoSubtitle="ECOM B2B"
          />
        }
      >
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/products" element={isAuthenticated ? <div className="p-8"><h1 className="text-2xl font-bold">My Products</h1></div> : <Navigate to="/login" />} />
        <Route path="/products/add" element={isAuthenticated ? <AddProduct /> : <Navigate to="/login" />} />
        <Route path="/orders" element={isAuthenticated ? <div className="p-8"><h1 className="text-2xl font-bold">Orders - Coming Soon</h1></div> : <Navigate to="/login" />} />
        <Route path="/inventory" element={isAuthenticated ? <div className="p-8"><h1 className="text-2xl font-bold">Inventory - Coming Soon</h1></div> : <Navigate to="/login" />} />
        <Route path="/analytics" element={isAuthenticated ? <div className="p-8"><h1 className="text-2xl font-bold">Analytics - Coming Soon</h1></div> : <Navigate to="/login" />} />
        <Route path="/payments" element={isAuthenticated ? <div className="p-8"><h1 className="text-2xl font-bold">Payments - Coming Soon</h1></div> : <Navigate to="/login" />} />
        <Route path="/settings" element={isAuthenticated ? <div className="p-8"><h1 className="text-2xl font-bold">Settings - Coming Soon</h1></div> : <Navigate to="/login" />} />
      </Route>
      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
    </Routes>
  )
}

export default AppRoutes
