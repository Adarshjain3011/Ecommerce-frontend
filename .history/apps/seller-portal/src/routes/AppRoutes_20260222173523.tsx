import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { MainLayout } from '@ecom-b2b/ui'
import Dashboard from '../pages/Dashboard'
import Login from '../pages/Login'
import MyProducts from '../pages/MyProducts'
import AddProduct from '../pages/AddProduct'
import Orders from '../pages/Orders'
import Payments from '../pages/Payments'
import Inventory from '../pages/Inventory'
import Profile from '../pages/Profile'
import SalesEnquiryList from '../pages/sales-enquiry/SalesEnquiryList'
import SalesEnquiryDetail from '../pages/sales-enquiry/SalesEnquiryDetail'
import UserList from '../pages/user-management/UserList'
import AddUser from '../pages/user-management/AddUser'
import EditUser from '../pages/user-management/EditUser'
import RoleManagement from '../pages/user-management/RoleManagement'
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
        <Route path="/products" element={isAuthenticated ? <MyProducts /> : <Navigate to="/login" />} />
        <Route path="/products/add" element={isAuthenticated ? <AddProduct /> : <Navigate to="/login" />} />
        <Route path="/orders" element={isAuthenticated ? <Orders /> : <Navigate to="/login" />} />
        <Route path="/inventory" element={isAuthenticated ? <Inventory /> : <Navigate to="/login" />} />
        <Route path="/payments" element={isAuthenticated ? <Payments /> : <Navigate to="/login" />} />
        <Route path="/sales-enquiries" element={isAuthenticated ? <SalesEnquiryList /> : <Navigate to="/login" />} />
        <Route path="/sales-enquiries/:id" element={isAuthenticated ? <SalesEnquiryDetail /> : <Navigate to="/login" />} />
        <Route path="/users" element={isAuthenticated ? <UserList /> : <Navigate to="/login" />} />
        <Route path="/users/add" element={isAuthenticated ? <AddUser /> : <Navigate to="/login" />} />
        <Route path="/users/:id/edit" element={isAuthenticated ? <EditUser /> : <Navigate to="/login" />} />
        <Route path="/users/roles" element={isAuthenticated ? <RoleManagement /> : <Navigate to="/login" />} />
        <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
      </Route>
      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
    </Routes>
  )
}

export default AppRoutes
