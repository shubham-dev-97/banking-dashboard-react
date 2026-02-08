import axios from 'axios';

const API_BASE_URL = 'https://localhost:7009/api'; // Update with your .NET API URL

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const dashboardAPI = {
  getDashboardData: () => api.get('/dashboard/data'),
  getLoanAnalysis: () => api.get('/dashboard/loans'),
  getDepositAnalysis: () => api.get('/dashboard/deposits'),
  getSummary: () => api.get('/Dashboard/summary'),
};

export interface LoanAnalysis {
  loanType: string;
  amount: number;
  interestRate: number;
  outstanding: number;
  status: string;
  month: number;
}

export interface DepositAnalysis {
  accountType: string;
  balance: number;
  interestRate: number;
  monthlyGrowth: number;
  month: number;
}

export interface FinancialSummary {
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  totalLoans: number;
  totalDeposits: number;
  monthlyRevenue: number;
  profitMargin: number;
}

export interface MonthlyTransaction {
  month: string;
  deposits: number;
  withdrawals: number;
  transfers: number;
}