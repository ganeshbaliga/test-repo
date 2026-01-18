'use client';

import React, { useState, useEffect } from 'react';
import { ExpenseFormData, ExpenseCategory, Expense } from '@/types';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import { validateAmount } from '@/utils/currency';
import { formatDateForInput } from '@/utils/date';

interface ExpenseFormProps {
  onSubmit: (data: ExpenseFormData) => void;
  initialData?: Expense;
  onCancel?: () => void;
}

const categories: ExpenseCategory[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];

export const ExpenseForm: React.FC<ExpenseFormProps> = ({
  onSubmit,
  initialData,
  onCancel,
}) => {
  const [formData, setFormData] = useState<ExpenseFormData>({
    date: formatDateForInput(new Date()),
    amount: '',
    category: 'Food',
    description: '',
  });

  const [errors, setErrors] = useState<Partial<ExpenseFormData>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ExpenseFormData, boolean>>>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        date: initialData.date,
        amount: initialData.amount.toString(),
        category: initialData.category,
        description: initialData.description,
      });
    }
  }, [initialData]);

  const validateForm = (): boolean => {
    const newErrors: Partial<ExpenseFormData> = {};

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (!validateAmount(formData.amount)) {
      newErrors.amount = 'Please enter a valid amount between $0.01 and $999,999.99';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 3) {
      newErrors.description = 'Description must be at least 3 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: keyof ExpenseFormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateForm();
  };

  const handleChange = (field: keyof ExpenseFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      validateForm();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      date: true,
      amount: true,
      category: true,
      description: true,
    });

    if (validateForm()) {
      onSubmit(formData);
      if (!initialData) {
        setFormData({
          date: formatDateForInput(new Date()),
          amount: '',
          category: 'Food',
          description: '',
        });
        setTouched({});
        setErrors({});
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          type="date"
          label="Date"
          value={formData.date}
          onChange={(e) => handleChange('date', e.target.value)}
          onBlur={() => handleBlur('date')}
          error={touched.date ? errors.date : undefined}
          max={formatDateForInput(new Date())}
          required
        />

        <Input
          type="text"
          label="Amount ($)"
          placeholder="0.00"
          value={formData.amount}
          onChange={(e) => {
            const value = e.target.value.replace(/[^0-9.]/g, '');
            handleChange('amount', value);
          }}
          onBlur={() => handleBlur('amount')}
          error={touched.amount ? errors.amount : undefined}
          required
        />
      </div>

      <Select
        label="Category"
        value={formData.category}
        onChange={(e) => handleChange('category', e.target.value as ExpenseCategory)}
        options={categories.map(cat => ({ value: cat, label: cat }))}
        required
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          onBlur={() => handleBlur('description')}
          placeholder="What did you spend on?"
          rows={3}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
            touched.description && errors.description ? 'border-red-500' : 'border-gray-300'
          }`}
          required
        />
        {touched.description && errors.description && (
          <p className="mt-1 text-sm text-red-600">{errors.description}</p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" variant="primary" className="flex-1">
          {initialData ? 'Update Expense' : 'Add Expense'}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};
