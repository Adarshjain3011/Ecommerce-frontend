import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { STORAGE_KEYS } from '@payrise/constants';

// Base URLs for different microservices
const BASE_URLS = {
  API: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081/api/v1',
  WALLET_SERVICE: import.meta.env.VITE_WALLET_SERVICE_URL || 'http://localhost:8082/api/v1',
};

// Create axios instances for different services
const createApiClient = (baseURL: string): AxiosInstance => {
  const client = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor
  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER_DATA);
       // window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return client;
};

// Create instances for each service
const apiClient = createApiClient(BASE_URLS.API);
const walletServiceClient = createApiClient(BASE_URLS.WALLET_SERVICE);

// API methods factory
const createApiMethods = (client: AxiosInstance) => ({
  get: <T = any>(url: string, config?: AxiosRequestConfig) =>
    client.get<T>(url, config),
  
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
    client.post<T>(url, data, config),
  
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
    client.put<T>(url, data, config),
  
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
    client.patch<T>(url, data, config),
  
  delete: <T = any>(url: string, config?: AxiosRequestConfig) =>
    client.delete<T>(url, config),
});

// Export service-specific API methods
export const walletServiceAPI = createApiMethods(walletServiceClient);

// Default API methods
export const api = createApiMethods(apiClient);

// Export all modules
export * from './modules';

export { apiClient };
export default api;
