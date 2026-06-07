import apiClient from './axios-instance'
import { API_ENDPOINTS } from '@ecom-b2b/utils'
import type { Payment, ApiResponse, PaginatedResponse, QueryParams } from '@ecom-b2b/types'

export const paymentApi = {
  getAll: async (params?: QueryParams): Promise<PaginatedResponse<Payment>> => {
    const response = await apiClient.get<PaginatedResponse<Payment>>(
      API_ENDPOINTS.PAYMENTS.LIST,
      { params }
    )
    return response.data
  },

  getById: async (id: string): Promise<Payment> => {
    const response = await apiClient.get<ApiResponse<Payment>>(
      API_ENDPOINTS.PAYMENTS.DETAIL(id)
    )
    return response.data.data!
  },

  refund: async (id: string, amount: number): Promise<Payment> => {
    const response = await apiClient.post<ApiResponse<Payment>>(
      API_ENDPOINTS.PAYMENTS.REFUND(id),
      { amount }
    )
    return response.data.data!
  },
}
