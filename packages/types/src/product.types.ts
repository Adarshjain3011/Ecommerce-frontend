export interface Product {
  id: string
  name: string
  description: string
  price: number
  b2bPrice?: number
  moq?: number // Minimum Order Quantity for B2B
  sku: string
  categoryId: string
  sellerId: string
  images: string[]
  stock: number
  status: 'active' | 'inactive' | 'out_of_stock'
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  description?: string
  parentId?: string
  image?: string
}

export interface ProductVariant {
  id: string
  productId: string
  name: string
  price: number
  sku: string
  stock: number
  attributes: Record<string, string>
}

export interface PriceRange {
  minQuantity: number
  maxQuantity?: number
  price: number
}
