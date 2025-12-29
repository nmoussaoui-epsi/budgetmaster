
export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum Frequency {
  NONE = 'NONE',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY'
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  note: string;
  isRecurring: boolean;
  frequency: Frequency;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  color: string;
}

export interface Budget {
  id: string;
  category: string;
  plannedAmount: number;
  period: string; // Format YYYY-MM
}

export interface UserProfile {
  name: string;
  avatar: string;
}

export interface UserSettings {
  theme: 'light' | 'dark';
}

export interface AppData {
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  budgets: Budget[];
  currency: string;
  profile: UserProfile;
  settings: UserSettings;
}

export type View = 'home' | 'transactions' | 'calendar' | 'goals' | 'settings' | 'budgets';
