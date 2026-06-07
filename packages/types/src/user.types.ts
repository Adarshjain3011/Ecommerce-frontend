export type UserRole = 'customer' | 'seller' | 'admin'
export type AccountType = 'B2C' | 'B2B'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  accountType?: AccountType
  phone?: string
  address?: Address
  createdAt: string
  updatedAt: string
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface B2BCustomer extends User {
  companyName: string
  gstNumber: string
  creditLimit: number
  paymentTerms: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name: string
  phone?: string
  accountType?: AccountType
  companyName?: string
  gstNumber?: string
}
