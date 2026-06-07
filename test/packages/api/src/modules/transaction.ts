import { walletServiceAPI, api } from '../index';

export type CreditDebitPayload = {
  walletId: string;
  amount: number;
  remarks: string;
};

export type CreditDebitResponse = {
  success: boolean;
  message: string;
  data?: {
    transactionId: string;
    walletId: string;
    amount: number;
    balance: number;
    type: 'CREDIT' | 'DEBIT';
    remarks: string;
    createdAt: string;
  };
};

export type Transaction = {
  transactionId: string;
  walletId: string;
  userId: string;
  amount: number;
  transactionType: 'CREDIT' | 'DEBIT';
  category: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  openingBalance: number;
  closingBalance: number;
  remarks: string;
  sourceService: string;
  sourceTransactionId: string | null;
  destinationWalletId: string | null;
  createdAt: string;
  completedAt: string;
};

export type MyTransactionsResponse = {
  success: boolean;
  message: string;
  data: {
    content: Transaction[];
    pageable: any;
    totalPages: number;
    totalElements: number;
    currentPage?: number;
    pageSize?: number;
  };
  timestamp?: string;
};

export type DownlineTransaction = {
  transactionId: string;
  walletId: string;
  userId: string;
  username: string;
  name: string;
  transactionType: 'CREDIT' | 'DEBIT';
  category: string;
  amount: number;
  openingBalance: number;
  closingBalance: number;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  remarks: string;
  createdAt: string;
  completedAt: string;
};

export type DownlineTransactionsResponse = {
  success: boolean;
  message: string;
  data: {
    content: DownlineTransaction[];
    totalPages: number;
    totalElements: number;
  };
};

export const transactionAPI = {
  // Admin credit money to wallet
  adminCredit: (payload: CreditDebitPayload) =>
    walletServiceAPI.post<CreditDebitResponse>('/transactions/admin/credit', payload),

  // Admin debit money from wallet
  adminDebit: (payload: CreditDebitPayload) =>
    walletServiceAPI.post<CreditDebitResponse>('/transactions/admin/debit', payload),

  // Get my transactions
  getMyTransactions: (page: number = 0, size: number = 10) =>
    walletServiceAPI.get<MyTransactionsResponse>('/transactions/my-transactions', { params: { page, size } }),

  // Get downline transactions (for admin/distributors)
  getDownlineTransactions: (page: number = 0, size: number = 10) =>
    api.get<DownlineTransactionsResponse>('/users/downline-transactions', { params: { page, size } }),
};
