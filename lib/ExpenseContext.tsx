'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Expense, ExpenseFormData, ExpenseCategory } from '@/types';
import { storage } from '@/utils/storage';

interface ExpenseContextType {
  expenses: Expense[];
  addExpense: (expenseData: ExpenseFormData) => void;
  updateExpense: (id: string, expenseData: ExpenseFormData) => void;
  deleteExpense: (id: string) => void;
  isLoading: boolean;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadedExpenses = storage.getExpenses();
    setExpenses(loadedExpenses);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      storage.saveExpenses(expenses);
    }
  }, [expenses, isLoading]);

  const addExpense = (expenseData: ExpenseFormData) => {
    const newExpense: Expense = {
      id: `expense-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      date: expenseData.date,
      amount: parseFloat(expenseData.amount),
      category: expenseData.category,
      description: expenseData.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setExpenses(prev => [newExpense, ...prev]);
  };

  const updateExpense = (id: string, expenseData: ExpenseFormData) => {
    setExpenses(prev =>
      prev.map(expense =>
        expense.id === id
          ? {
              ...expense,
              date: expenseData.date,
              amount: parseFloat(expenseData.amount),
              category: expenseData.category,
              description: expenseData.description,
              updatedAt: new Date().toISOString(),
            }
          : expense
      )
    );
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        updateExpense,
        deleteExpense,
        isLoading,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};
