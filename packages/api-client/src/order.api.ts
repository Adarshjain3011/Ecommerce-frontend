import apiClient from './axios-instance'
import { API_ENDPOINTS } from '@ecom-b2b/utils'
import type { Order, ApiResponse, PaginatedResponse, QueryParams } from '@ecom-b2b/types'

export const orderApi = {
  getAll: async (params?: QueryParams): Promise<PaginatedResponse<Order>> => {
    const response = await apiClient.get<PaginatedResponse<Order>>(
      API_ENDPOINTS.ORDERS.LIST,
      { params }
    )
    return response.data
  },

  getById: async (id: string): Promise<Order> => {
    const response = await apiClient.get<ApiResponse<Order>>(
      API_ENDPOINTS.ORDERS.DETAIL(id)
    )
    return response.data.data!
  },

  create: async (data: Partial<Order>): Promise<Order> => {
    const response = await apiClient.post<ApiResponse<Order>>(
      API_ENDPOINTS.ORDERS.CREATE,
      data
    )
    return response.data.data!
  },

  update: async (id: string, data: Partial<Order>): Promise<Order> => {
    const response = await apiClient.put<ApiResponse<Order>>(
      API_ENDPOINTS.ORDERS.UPDATE(id),
      data
    )
    return response.data.data!
  },

  cancel: async (id: string): Promise<Order> => {
    const response = await apiClient.post<ApiResponse<Order>>(
      API_ENDPOINTS.ORDERS.CANCEL(id)
    )
    return response.data.data!
  },
}
