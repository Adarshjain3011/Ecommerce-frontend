import apiClient from './axios-instance'
import { API_ENDPOINTS } from '@ecom-b2b/utils'
import type { Cart, CartItem, ApiResponse } from '@ecom-b2b/types'

export const cartApi = {
  get: async (): Promise<Cart> => {
    const response = await apiClient.get<ApiResponse<Cart>>(API_ENDPOINTS.CART.GET)
    return response.data.data!
  },

  addItem: async (item: Omit<CartItem, 'total'>): Promise<Cart> => {
    const response = await apiClient.post<ApiResponse<Cart>>(
      API_ENDPOINTS.CART.ADD,
      item
    )
    return response.data.data!
  },

  updateItem: async (itemId: string, quantity: number): Promise<Cart> => {
    const response = await apiClient.put<ApiResponse<Cart>>(
      API_ENDPOINTS.CART.UPDATE(itemId),
      { quantity }
    )
    return response.data.data!
  },

  removeItem: async (itemId: string): Promise<Cart> => {
    const response = await apiClient.delete<ApiResponse<Cart>>(
      API_ENDPOINTS.CART.REMOVE(itemId)
    )
    return response.data.data!
  },

  clear: async (): Promise<void> => {
    await apiClient.delete(API_ENDPOINTS.CART.CLEAR)
  },
}
