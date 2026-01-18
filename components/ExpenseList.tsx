'use client';

import React, { useState, useMemo } from 'react';
import { Expense, ExpenseCategory, ExpenseFilters } from '@/types';
import { Card, CardHeader, CardBody } from './Card';
import { Button } from './Button';
import { Input } from './Input';
import { Select } from './Select';
import { formatCurrency } from '@/utils/currency';
import { formatDate, getCurrentMonthRange, isDateInRange } from '@/utils/date';
import { getCategoryColor } from '@/utils/analytics';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const allCategories: (ExpenseCategory | 'All')[] = [
  'All',
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];

export const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  onEdit,
  onDelete,
}) => {
  const currentMonth = getCurrentMonthRange();
  const [filters, setFilters] = useState<ExpenseFilters>({
    category: 'All',
    startDate: currentMonth.start,
    endDate: currentMonth.end,
    searchTerm: '',
  });

  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      const matchesCategory =
        filters.category === 'All' || expense.category === filters.category;

      const matchesDateRange = isDateInRange(
        expense.date,
        filters.startDate,
        filters.endDate
      );

      const matchesSearch =
        filters.searchTerm === '' ||
        expense.description.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        expense.category.toLowerCase().includes(filters.searchTerm.toLowerCase());

      return matchesCategory && matchesDateRange && matchesSearch;
    });
  }, [expenses, filters]);

  const totalFiltered = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  const handleDeleteClick = (id: string, description: string) => {
    if (window.confirm(`Are you sure you want to delete "${description}"?`)) {
      onDelete(id);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-xl font-bold text-gray-900">Expenses</h2>
          <div className="text-sm text-gray-600">
            Showing {filteredExpenses.length} of {expenses.length} expenses
          </div>
        </div>
      </CardHeader>

      <CardBody>
        {/* Filters */}
        <div className="mb-6 space-y-4">
          <Input
            type="text"
            placeholder="Search expenses..."
            value={filters.searchTerm}
            onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
            className="w-full"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Select
              label="Category"
              value={filters.category}
              onChange={(e) =>
                setFilters(prev => ({ ...prev, category: e.target.value as ExpenseCategory | 'All' }))
              }
              options={allCategories.map(cat => ({ value: cat, label: cat }))}
            />

            <Input
              type="date"
              label="From Date"
              value={filters.startDate}
              onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
            />

            <Input
              type="date"
              label="To Date"
              value={filters.endDate}
              onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
            />
          </div>

          {filteredExpenses.length > 0 && (
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Total in range:</span>
              <span className="text-lg font-bold text-primary-600">
                {formatCurrency(totalFiltered)}
              </span>
            </div>
          )}
        </div>

        {/* Expense List */}
        {filteredExpenses.length === 0 ? (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No expenses found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {expenses.length === 0
                ? 'Get started by adding your first expense.'
                : 'Try adjusting your filters.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredExpenses.map(expense => (
              <div
                key={expense.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div
                    className="w-2 h-12 rounded-full"
                    style={{ backgroundColor: getCategoryColor(expense.category) }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        {expense.description}
                      </span>
                      <span
                        className="px-2 py-1 text-xs font-medium rounded-full"
                        style={{
                          backgroundColor: `${getCategoryColor(expense.category)}20`,
                          color: getCategoryColor(expense.category),
                        }}
                      >
                        {expense.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      {formatDate(expense.date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-gray-900">
                    {formatCurrency(expense.amount)}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onEdit(expense)}
                      title="Edit expense"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteClick(expense.id, expense.description)}
                      title="Delete expense"
                      className="text-red-600 hover:bg-red-50"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
};
