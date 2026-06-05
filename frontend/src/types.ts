export type TransactionType = 'income' | 'expense';

export type User = {
  id: number;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
  created_at: string;
};

export type Category = {
  id: number;
  name: string;
  type: TransactionType;
  color: string;
  icon: string;
  user_id: number;
};

export type Transaction = {
  id: number;
  description: string;
  amount: number;
  type: TransactionType;
  movement_date: string;
  category_id: number;
  notes?: string | null;
  user_id: number;
  created_at: string;
  updated_at: string;
  category: Category;
};

export type Goal = {
  id: number;
  name: string;
  target_amount: number;
  current_amount: number;
  target_date: string;
  status: 'active' | 'completed' | 'paused';
  user_id: number;
  created_at: string;
  updated_at: string;
};

export type SummaryStats = {
  total_income: number;
  total_expense: number;
  balance: number;
  saving_rate: number;
  active_goals: number;
  completed_goals: number;
  average_goal_progress: number;
};

export type MonthlyStats = {
  month: string;
  income: number;
  expense: number;
};

export type CategoryStats = {
  category: string;
  total: number;
  color: string;
};
