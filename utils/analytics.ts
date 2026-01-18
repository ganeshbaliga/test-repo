import { Expense, ExpenseCategory, ExpenseSummary, CategorySpending, MonthlySpending } from '@/types';
import { parseISO, format, startOfMonth, isSameMonth } from 'date-fns';

export const calculateSummary = (expenses: Expense[]): ExpenseSummary => {
  const totalSpending = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const currentMonth = new Date();
  const monthlyExpenses = expenses.filter(expense => {
    const expenseDate = parseISO(expense.date);
    return isSameMonth(expenseDate, currentMonth);
  });
  const monthlySpending = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const categoryMap = new Map<ExpenseCategory, { amount: number; count: number }>();

  expenses.forEach(expense => {
    const current = categoryMap.get(expense.category) || { amount: 0, count: 0 };
    categoryMap.set(expense.category, {
      amount: current.amount + expense.amount,
      count: current.count + 1,
    });
  });

  const categoryBreakdown: CategorySpending[] = Array.from(categoryMap.entries()).map(
    ([category, data]) => ({
      category,
      amount: data.amount,
      count: data.count,
      percentage: totalSpending > 0 ? (data.amount / totalSpending) * 100 : 0,
    })
  ).sort((a, b) => b.amount - a.amount);

  const topCategory = categoryBreakdown.length > 0
    ? {
        category: categoryBreakdown[0].category,
        amount: categoryBreakdown[0].amount,
        percentage: categoryBreakdown[0].percentage,
      }
    : null;

  return {
    totalSpending,
    monthlySpending,
    categoryBreakdown,
    topCategory,
  };
};

export const getMonthlySpending = (expenses: Expense[], months: number = 6): MonthlySpending[] => {
  const monthMap = new Map<string, number>();

  expenses.forEach(expense => {
    const date = parseISO(expense.date);
    const monthKey = format(startOfMonth(date), 'MMM yyyy');
    const current = monthMap.get(monthKey) || 0;
    monthMap.set(monthKey, current + expense.amount);
  });

  return Array.from(monthMap.entries())
    .map(([month, amount]) => ({ month, amount }))
    .sort((a, b) => {
      const dateA = new Date(a.month);
      const dateB = new Date(b.month);
      return dateA.getTime() - dateB.getTime();
    })
    .slice(-months);
};

export const getCategoryColor = (category: ExpenseCategory): string => {
  const colors: Record<ExpenseCategory, string> = {
    Food: '#10b981',
    Transportation: '#3b82f6',
    Entertainment: '#8b5cf6',
    Shopping: '#f59e0b',
    Bills: '#ef4444',
    Other: '#6b7280',
  };
  return colors[category];
};
