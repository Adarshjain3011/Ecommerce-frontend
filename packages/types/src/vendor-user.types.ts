export type VendorUserRole = 'owner' | 'sales_manager' | 'inventory_manager' | 'accountant' | 'staff'
export type VendorUserStatus = 'active' | 'inactive'

export interface Permission {
  module: string
  view: boolean
  create: boolean
  edit: boolean
  delete: boolean
}

export interface VendorRole {
  id: string
  name: string
  code: VendorUserRole
  description: string
  permissions: Permission[]
  isCustom: boolean
  createdAt: string
  updatedAt: string
}

export interface VendorUser {
  id: string
  vendorId: string
  fullName: string
  email: string
  mobile: string
  role: VendorUserRole
  roleName: string
  status: VendorUserStatus
  permissions: Permission[]
  lastLogin?: string
  createdAt: string
  updatedAt: string
  createdBy?: string
}

export interface CreateVendorUserData {
  fullName: string
  email: string
  mobile: string
  role: VendorUserRole
  password: string
  confirmPassword: string
  status: VendorUserStatus
}

export interface UpdateVendorUserData {
  fullName: string
  mobile: string
  role: VendorUserRole
  status: VendorUserStatus
}

export interface VendorUserFilters {
  search?: string
  role?: VendorUserRole | 'all'
  status?: VendorUserStatus | 'all'
}
