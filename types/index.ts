export type ExpenseCategory =
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Other';

export interface Expense {
  id: string;
  date: string; // ISO date string
  amount: number;
  category: ExpenseCategory;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseFormData {
  date: string;
  amount: string;
  category: ExpenseCategory;
  description: string;
}

export interface ExpenseFilters {
  category: ExpenseCategory | 'All';
  startDate: string;
  endDate: string;
  searchTerm: string;
}

export interface ExpenseSummary {
  totalSpending: number;
  monthlySpending: number;
  categoryBreakdown: CategorySpending[];
  topCategory: {
    category: ExpenseCategory;
    amount: number;
    percentage: number;
  } | null;
}

export interface CategorySpending {
  category: ExpenseCategory;
  amount: number;
  count: number;
  percentage: number;
}

export interface MonthlySpending {
  month: string;
  amount: number;
}
