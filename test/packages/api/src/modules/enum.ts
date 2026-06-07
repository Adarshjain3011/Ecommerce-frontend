import { api } from '../index';
import { ApiResponse } from './types';

// ============ Types ============

export interface ServiceTypesGrouped {
  [module: string]: string[];
}

// ============ API Functions ============

export const enumAPI = {
  /**
   * Get all available modules
   */
  getModules: () =>
    api.get<ApiResponse<string[]>>('/enums/modules'),

  /**
   * Get all service types (flat array)
   */
  getServiceTypes: () =>
    api.get<ApiResponse<string[]>>('/enums/service-types'),

  /**
   * Get service types grouped by module
   */
  getServiceTypesGrouped: () =>
    api.get<ApiResponse<ServiceTypesGrouped>>('/enums/service-types-grouped'),
};
