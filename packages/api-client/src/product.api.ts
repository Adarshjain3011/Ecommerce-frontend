import apiClient from './axios-instance'
import { API_ENDPOINTS } from '@ecom-b2b/utils'
import type { Product, ApiResponse, PaginatedResponse, QueryParams } from '@ecom-b2b/types'

export const productApi = {
  getAll: async (params?: QueryParams): Promise<PaginatedResponse<Product>> => {
    const response = await apiClient.get<PaginatedResponse<Product>>(
      API_ENDPOINTS.PRODUCTS.LIST,
      { params }
    )
    return response.data
  },

  getById: async (id: string): Promise<Product> => {
    const response = await apiClient.get<ApiResponse<Product>>(
      API_ENDPOINTS.PRODUCTS.DETAIL(id)
    )
    return response.data.data!
  },

  create: async (data: Partial<Product>): Promise<Product> => {
    const response = await apiClient.post<ApiResponse<Product>>(
      API_ENDPOINTS.PRODUCTS.CREATE,
      data
    )
    return response.data.data!
  },

  update: async (id: string, data: Partial<Product>): Promise<Product> => {
    const response = await apiClient.put<ApiResponse<Product>>(
      API_ENDPOINTS.PRODUCTS.UPDATE(id),
      data
    )
    return response.data.data!
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(API_ENDPOINTS.PRODUCTS.DELETE(id))
  },
}
