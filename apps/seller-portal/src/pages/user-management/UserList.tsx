import React, { useState, useEffect } from 'react'
import type { VendorUser, VendorUserRole, VendorUserStatus } from '@ecom-b2b/types'
import { toastr, confirmAction } from '@ecom-b2b/utils'
import UserTable from './components/UserTable'
import AddEditUserModal from './components/AddEditUserModal'

// Mock data for demonstration
const mockUsers: VendorUser[] = [
  {
    id: 'user-1',
    vendorId: 'vendor-1',
    fullName: 'Rajesh Kumar',
    email: 'rajesh@vendor.com',
    mobile: '+91 98765 43210',
    role: 'owner',
    roleName: 'Owner',
    status: 'active',
    permissions: [],
    lastLogin: '2024-02-20T14:30:00Z',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'user-2',
    vendorId: 'vendor-1',
    fullName: 'Priya Sharma',
    email: 'priya@vendor.com',
    mobile: '+91 98765 43211',
    role: 'sales_manager',
    roleName: 'Sales Manager',
    status: 'active',
    permissions: [],
    lastLogin: '2024-02-21T09:15:00Z',
    createdAt: '2024-01-20T11:30:00Z',
    updatedAt: '2024-01-20T11:30:00Z',
  },
  {
    id: 'user-3',
    vendorId: 'vendor-1',
    fullName: 'Amit Patel',
    email: 'amit@vendor.com',
    mobile: '+91 98765 43212',
    role: 'inventory_manager',
    roleName: 'Inventory Manager',
    status: 'active',
    permissions: [],
    lastLogin: '2024-02-19T16:45:00Z',
    createdAt: '2024-02-01T09:00:00Z',
    updatedAt: '2024-02-01T09:00:00Z',
  },
  {
    id: 'user-4',
    vendorId: 'vendor-1',
    fullName: 'Sneha Gupta',
    email: 'sneha@vendor.com',
    mobile: '+91 98765 43213',
    role: 'accountant',
    roleName: 'Accountant',
    status: 'active',
    permissions: [],
    lastLogin: '2024-02-20T11:20:00Z',
    createdAt: '2024-02-03T14:15:00Z',
    updatedAt: '2024-02-03T14:15:00Z',
  },
  {
    id: 'user-5',
    vendorId: 'vendor-1',
    fullName: 'Vikram Singh',
    email: 'vikram@vendor.com',
    mobile: '+91 98765 43214',
    role: 'staff',
    roleName: 'Staff',
    status: 'inactive',
    permissions: [],
    createdAt: '2024-02-05T10:30:00Z',
    updatedAt: '2024-02-05T10:30:00Z',
  },
]

const UserList: React.FC = () => {
  const [users, setUsers] = useState<VendorUser[]>([])
  const [filteredUsers, setFilteredUsers] = useState<VendorUser[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState<VendorUserRole | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<VendorUserStatus | 'all'>('all')

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
  const [selectedUser, setSelectedUser] = useState<VendorUser | null>(null)

  useEffect(() => {
    loadUsers()
  }, [])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, roleFilter, statusFilter])

  const loadUsers = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))
      setUsers(mockUsers)
    } catch (error) {
      console.error('Error loading users:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterUsers = () => {
    let filtered = [...users]

    // Apply role filter
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter)
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter)
    }

    // Apply search filter
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase()
      filtered = filtered.filter(
        user =>
          user.fullName.toLowerCase().includes(search) ||
          user.email.toLowerCase().includes(search) ||
          user.mobile.includes(search)
      )
    }

    setFilteredUsers(filtered)
  }

  const handleStatusChange = async (userId: string, newStatus: VendorUserStatus) => {
    const actionWord = newStatus === 'active' ? 'activate' : 'deactivate'
    const result = await confirmAction({
      title: `${newStatus === 'active' ? 'Activate' : 'Deactivate'} User`,
      text: `Are you sure you want to ${actionWord} this user?`,
      confirmButtonText: `Yes, ${newStatus === 'active' ? 'Activate' : 'Deactivate'}`
    })
    if (!result.isConfirmed) return

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId ? { ...user, status: newStatus, updatedAt: new Date().toISOString() } : user
        )
      )
      
      toastr.success(`User ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`, 'Success')
    } catch (error) {
      console.error('Error updating user status:', error)
      toastr.error('Failed to update user status. Please try again.', 'Error')
    }
  }

  const handleClearFilters = () => {
    setSearchTerm('')
    setRoleFilter('all')
    setStatusFilter('all')
  }

  const getStatusCounts = () => {
    return {
      all: users.length,
      active: users.filter(u => u.status === 'active').length,
      inactive: users.filter(u => u.status === 'inactive').length,
      owner: users.filter(u => u.role === 'owner').length,
      sales_manager: users.filter(u => u.role === 'sales_manager').length,
      inventory_manager: users.filter(u => u.role === 'inventory_manager').length,
    }
  }

  const counts = getStatusCounts()

  return (
    <div className="p-6 max-w-full overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
          <p className="text-gray-600">Manage your team members and their access</p>
        </div>
        <div className="flex-shrink-0">
          <button
            onClick={() => {
              setSelectedUser(null)
              setModalMode('add')
              setIsModalOpen(true)
            }}
            className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add User
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-w-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Users</p>
              <p className="text-3xl font-bold text-gray-900">{counts.all}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-w-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Active</p>
              <p className="text-3xl font-bold text-green-600">{counts.active}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-w-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Inactive</p>
              <p className="text-3xl font-bold text-gray-600">{counts.inactive}</p>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-w-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Sales Team</p>
              <p className="text-3xl font-bold text-purple-600">{counts.sales_manager}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 w-full lg:max-w-md">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search users by name, email or mobile..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as VendorUserRole | 'all')}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Roles</option>
              <option value="owner">Owner</option>
              <option value="sales_manager">Sales Manager</option>
              <option value="inventory_manager">Inventory Manager</option>
              <option value="accountant">Accountant</option>
              <option value="staff">Staff</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as VendorUserStatus | 'all')}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            {(searchTerm || roleFilter !== 'all' || statusFilter !== 'all') && (
              <button
                onClick={handleClearFilters}
                className="px-4 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Users Table */}
      <UserTable 
        users={filteredUsers} 
        loading={loading} 
        onStatusChange={handleStatusChange}
        onEdit={(user) => {
          setSelectedUser(user)
          setModalMode('edit')
          setIsModalOpen(true)
        }}
      />

      {/* Add / Edit User Modal */}
      <AddEditUserModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedUser(null)
        }}
        mode={modalMode}
        user={selectedUser}
        onSave={async (formData) => {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000))

          if (modalMode === 'add') {
            const newUser: VendorUser = {
              id: 'user-' + (users.length + 1),
              vendorId: 'vendor-1',
              fullName: formData.fullName,
              email: formData.email,
              mobile: formData.mobile,
              role: formData.role,
              roleName: formData.role.split('_').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
              status: formData.status,
              permissions: [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
            setUsers(prev => [newUser, ...prev])
            toastr.success('User created successfully', 'Success')
          } else if (modalMode === 'edit' && selectedUser) {
            setUsers(prev =>
              prev.map(u =>
                u.id === selectedUser.id
                  ? {
                      ...u,
                      fullName: formData.fullName,
                      mobile: formData.mobile,
                      role: formData.role,
                      roleName: formData.role.split('_').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
                      status: formData.status,
                      updatedAt: new Date().toISOString(),
                    }
                  : u
              )
            )
            toastr.success('User updated successfully', 'Success')
          }
          setIsModalOpen(false)
          setSelectedUser(null)
        }}
      />
    </div>
  )
}

export default UserList
