import { api, walletServiceAPI } from '../index';
import { ApiResponse } from './types';

// ============ Types ============

export interface CommissionPackage {
  packageId: string;
  packageName: string;
  description: string;
  isDefault: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface CommissionRule {
  ruleId: string;
  packageId: string;
  module: string;
  serviceType: string;
  commissionType: 'PERCENTAGE' | 'FLAT';
  roleCommissions: {
    MASTER_DISTRIBUTOR: number;
    DISTRIBUTOR: number;
    RETAILER: number;
    USER: number;
  };
  minAmount?: number;
  maxAmount?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePackagePayload {
  packageName: string;
  description: string;
  isDefault: boolean;
  isActive: boolean;
}

export interface UpdatePackagePayload {
  packageName: string;
  description: string;
  isDefault: boolean;
  isActive: boolean;
}

export interface CreateRulePayload {
  packageId: string;
  module: string;
  serviceType: string;
  commissionType: 'PERCENTAGE' | 'FLAT';
  roleCommissions: {
    MASTER_DISTRIBUTOR: number;
    DISTRIBUTOR: number;
    RETAILER: number;
    USER: number;
  };
  minAmount?: number;
  maxAmount?: number;
}

export interface UpdateRulePayload {
  packageId: string;
  module: string;
  serviceType: string;
  commissionType: 'PERCENTAGE' | 'FLAT';
  roleCommissions: {
    MASTER_DISTRIBUTOR: number;
    DISTRIBUTOR: number;
    RETAILER: number;
    USER: number;
  };
  minAmount?: number;
  maxAmount?: number;
}

export interface AssignPackagePayload {
  userId: string;
  module: string;
  packageId: string;
}

export interface CommissionDistribution {
  userId: string;
  username: string;
  name: string;
  role: string;
  commissionAmount: number;
  commissionRate: number;
  commissionType: 'PERCENTAGE' | 'FLAT';
  level: number;
}

export interface CalculateCommissionPayload {
  userId: string;
  module: string;
  serviceType: string;
  amount: number;
}

export interface CreditCommissionPayload {
  userId: string;
  amount: number;
  sourceTransactionId: string;
  sourceService: string;
  commissionLevel: number;
  idempotencyKey: string;
  remarks?: string;
}

// ============ API Functions ============

export const commissionAPI = {
  // ========== Package Management ==========
  
  /**
   * Create a new commission package
   */
  createPackage: (payload: CreatePackagePayload) =>
    api.post<ApiResponse<CommissionPackage>>('/commission/packages', payload),

  /**
   * Get all commission packages
   */
  getAllPackages: () =>
    api.get<ApiResponse<CommissionPackage[]>>('/commission/packages'),

  /**
   * Get package by ID
   */
  getPackageById: (packageId: string) =>
    api.get<ApiResponse<CommissionPackage>>(`/commission/packages/${packageId}`),

  /**
   * Update package
   */
  updatePackage: (packageId: string, payload: UpdatePackagePayload) =>
    api.put<ApiResponse<CommissionPackage>>(`/commission/packages/${packageId}`, payload),

  /**
   * Delete package
   */
  deletePackage: (packageId: string) =>
    api.delete<ApiResponse<void>>(`/commission/packages/${packageId}`),

  // ========== Rule Management ==========
  
  /**
   * Create a new commission rule
   */
  createRule: (payload: CreateRulePayload) =>
    api.post<ApiResponse<CommissionRule>>('/commission/rules', payload),

  /**
   * Get rules by package
   */
  getRulesByPackage: (packageId: string) =>
    api.get<ApiResponse<CommissionRule[]>>(`/commission/rules/package/${packageId}`),

  /**
   * Get rules by package and module
   */
  getRulesByPackageAndModule: (packageId: string, module: string) =>
    api.get<ApiResponse<CommissionRule[]>>(`/commission/rules/package/${packageId}/module/${module}`),

  /**
   * Update rule
   */
  updateRule: (ruleId: string, payload: UpdateRulePayload) =>
    api.put<ApiResponse<CommissionRule>>(`/commission/rules/${ruleId}`, payload),

  /**
   * Delete rule
   */
  deleteRule: (ruleId: string) =>
    api.delete<ApiResponse<void>>(`/commission/rules/${ruleId}`),

  // ========== User Package Assignment ==========
  
  /**
   * Assign package to user
   */
  assignPackage: (payload: AssignPackagePayload) =>
    api.post<ApiResponse<void>>('/commission/assign', payload),

  /**
   * Get user's packages
   */
  getUserPackages: (userId: string) =>
    api.get<ApiResponse<string[]>>(`/commission/user/${userId}/packages`),

  /**
   * Remove user package for module
   */
  removeUserPackage: (userId: string, module: string) =>
    api.delete<ApiResponse<void>>(`/commission/user/${userId}/module/${module}`),

  // ========== Commission Calculation ==========
  
  /**
   * Calculate commission distribution
   */
  calculateCommission: (payload: CalculateCommissionPayload) =>
    api.post<ApiResponse<CommissionDistribution[]>>('/commission/calculate', payload),

  // ========== Commission Credit (Wallet Service) ==========
  
  /**
   * Credit commission to user wallet
   */
  creditCommission: (payload: CreditCommissionPayload) =>
    walletServiceAPI.post<ApiResponse<any>>('/transactions/credit-commission', payload),
};
