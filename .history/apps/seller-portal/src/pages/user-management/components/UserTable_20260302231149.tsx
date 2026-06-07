import React from 'react'
import { useNavigate } from 'react-router-dom'
import { DataGrid } from '@ecom-b2b/ui'
import type { VendorUser } from '@ecom-b2b/types'
import RoleBadge from './RoleBadge'

interface UserTableProps {
  users: VendorUser[]
  loading?: boolean
  onStatusChange: (userId: string, status: 'active' | 'inactive') => void
}

const UserTable: React.FC<UserTableProps> = ({ users, loading = false, onStatusChange }) => {
  const navigate = useNavigate()

  const getStatusBadge = (status: string) => {
    return status === 'active' ? (
      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
        Active
      </span>
    ) : (
      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
        Inactive
      </span>
    )
  }

  const columns = [
    {
      key: 'name',
      title: 'Name',
      render: (user: VendorUser) => (
        <div>
          <p className="text-sm font-medium text-gray-900">{user.fullName}</p>
          <p className="text-xs text-gray-500">{user.email}</p>
        </div>
      ),
    },
    {
      key: 'mobile',
      title: 'Mobile',
      render: (user: VendorUser) => (
        <span className="text-sm text-gray-700">{user.mobile}</span>
      ),
    },
    {
      key: 'role',
      title: 'Role',
      render: (user: VendorUser) => <RoleBadge role={user.role} />,
    },
    {
      key: 'status',
      title: 'Status',
      render: (user: VendorUser) => getStatusBadge(user.status),
    },
    {
      key: 'createdAt',
      title: 'Created Date',
      render: (user: VendorUser) => (
        <span className="text-sm text-gray-700">
          {new Date(user.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      ),
    },
    {
      key: 'lastLogin',
      title: 'Last Login',
      render: (user: VendorUser) => (
        <span className="text-sm text-gray-500">
          {user.lastLogin
            ? new Date(user.lastLogin).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })
            : 'Never'}
        </span>
      ),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (user: VendorUser) => (
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/users/${user.id}/edit`)}
            className="p-2 text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
            title="Edit user"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            onClick={() =>
              onStatusChange(user.id, user.status === 'active' ? 'inactive' : 'active')
            }
            className={`p-2 rounded-lg transition-colors ${
              user.status === 'active'
                ? 'text-red-600 hover:text-red-700 hover:bg-red-50'
                : 'text-green-600 hover:text-green-700 hover:bg-green-50'
            }`}
            title={user.status === 'active' ? 'Deactivate user' : 'Activate user'}
          >
            {user.status === 'active' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
          </button>
        </div>
      ),
    },
  ]

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
          <h2 className="text-lg font-bold text-gray-900">Users</h2>
        </div>
        <div className="p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            <span className="ml-3 text-gray-600">Loading users...</span>
          </div>
        </div>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
          <h2 className="text-lg font-bold text-gray-900">Users</h2>
        </div>
        <div className="p-8">
          <div className="text-center">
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
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No users found</h3>
            <p className="mt-1 text-sm text-gray-500">
              No users match your current filters.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Users</h2>
          <span className="text-sm text-gray-600">
            {users.length} {users.length === 1 ? 'user' : 'users'}
          </span>
        </div>
      </div>
      <DataGrid
        columns={columns}
        data={users}
        showPagination={false}
        className="border-0"
        tableClassName="w-full"
      />
    </div>
  )
}

export default UserTable
