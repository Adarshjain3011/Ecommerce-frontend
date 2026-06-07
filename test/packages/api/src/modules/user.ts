import api from '../index';

// User Management API Types
export type RegisterUserPayload = {
  name: string;
  email: string;
  password: string;
  mobile: string;
  role: 'MASTER_DISTRIBUTOR' | 'DISTRIBUTOR' | 'RETAILER' | 'USER';
  parentId?: string;
};

export type RegisterUserResponse = {
  success: boolean;
  message: string;
  data?: {
    id: string;
    name: string;
    email: string;
    mobile: string;
    role: string;
    status: string;
  };
};

export type MemberWithWallet = {
  userId: string;
  username: string;
  name: string;
  email: string;
  mobile: string;
  role: string;
  status: string;
  walletId: string | null;
  walletBalance: number | null;
  walletStatus: string | null;
  parentId: string | null;
  hierarchyLevel: number;
  createdAt: string;
};

export type MembersWithWalletsResponse = {
  success: boolean;
  message: string;
  data: {
    stats: {
      totalUsers: number;
      activeUsers: number;
      pendingUsers: number;
      inactiveUsers: number;
    };
    members: MemberWithWallet[];
    totalPages: number;
    totalElements: number;
    currentPage: number;
    pageSize: number;
  };
  timestamp: string;
};

export type UserSearchResponse = {
  success: boolean;
  message: string;
  data: {
    userId: string;
    username: string;
    name: string;
    email: string;
    mobile: string;
    role: string;
  };
  timestamp: string;
};

export type AdminUser = {
  userId: string;
  username: string;
  name: string;
  email: string;
  mobile: string;
  role: string;
  status: string;
  createdAt: string;
};

export type AdminUsersResponse = {
  success: boolean;
  message: string;
  data: {
    stats: {
      totalAdmins: number;
      activeSuperAdmins: number;
      activeAdmins: number;
      inactiveSuperAdmins: number;
      inactiveAdmins: number;
    };
    admins: AdminUser[];
    totalPages: number;
    totalElements: number;
    currentPage: number;
    pageSize: number;
  };
  timestamp: string;
};

// User API Methods
export const userAPI = {
  register: (payload: RegisterUserPayload) =>
    api.post<RegisterUserResponse>('/users/register', payload),
  
  getMembersWithWallets: (page = 0, size = 20) =>
    api.get<MembersWithWalletsResponse>(`/users/members-with-wallets?page=${page}&size=${size}`),
  
  activateUser: (userId: string) =>
    api.patch<{ success: boolean; message: string }>(`/users/${userId}/activate`),
  
  deactivateUser: (userId: string) =>
    api.patch<{ success: boolean; message: string }>(`/users/${userId}/deactivate`),
  
  getAdminUsers: (page: number = 0, size: number = 10) =>
    api.get<AdminUsersResponse>('/users/users', { params: { page, size } }),
  
  searchUsers: (query: string) =>
    api.get<UserSearchResponse>(`/users/search?query=${encodeURIComponent(query)}`),
};
