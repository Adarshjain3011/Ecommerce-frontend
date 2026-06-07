import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@ecom-b2b/ui'
import { adminMenu } from '../sidebarMenu'
import Dashboard from '../pages/Dashboard'
import Login from '../pages/Login'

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
        <Route path="sellers" element={<div className="p-6"><h1 className="text-2xl font-bold">Sellers - Coming Soon</h1></div>} />
        <Route path="customers" element={<div className="p-6"><h1 className="text-2xl font-bold">Customers - Coming Soon</h1></div>} />
        <Route path="products" element={<div className="p-6"><h1 className="text-2xl font-bold">Products - Coming Soon</h1></div>} />
        <Route path="orders" element={<div className="p-6"><h1 className="text-2xl font-bold">Orders - Coming Soon</h1></div>} />
        <Route path="analytics" element={<div className="p-6"><h1 className="text-2xl font-bold">Analytics - Coming Soon</h1></div>} />
        <Route path="payments" element={<div className="p-6"><h1 className="text-2xl font-bold">Payments - Coming Soon</h1></div>} />
        <Route path="settings" element={<div className="p-6"><h1 className="text-2xl font-bold">Settings - Coming Soon</h1></div>} />
      </Route>
      <Route path="/login" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default AppRoutes
