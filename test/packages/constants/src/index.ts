// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  USERS: {
    LIST: '/users',
    DETAIL: (id: string) => `/users/${id}`,
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },
  AEPS: {
    TRANSACTIONS: '/aeps/transactions',
    BALANCE: '/aeps/balance',
  },
  DMT: {
    SEND_MONEY: '/dmt/send',
    TRANSACTIONS: '/dmt/transactions',
  },
  RECHARGE: {
    MOBILE: '/recharge/mobile',
    DTH: '/recharge/dth',
    HISTORY: '/recharge/history',
  },
};

// App constants
export const APP_NAME = 'PayRise';
export const APP_VERSION = '1.0.0';

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'payrise_auth_token',
  USER_DATA: 'payrise_user_data',
  THEME: 'payrise_theme',
};

// Validation constants
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 50,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[0-9]{10}$/,
};

export default {};
