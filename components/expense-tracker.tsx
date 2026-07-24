'use client';

import { useState } from 'react';
import { useStudentData } from '@/lib/context';
import { Trash2, Plus } from 'lucide-react';
import Button from './ui/button-custom';

const categories = ['food', 'transport', 'entertainment', 'study', 'utilities', 'other'] as const;

const categoryColors: Record<string, string> = {
  food: 'bg-orange-100 text-orange-800',
  transport: 'bg-blue-100 text-blue-800',
  entertainment: 'bg-purple-100 text-purple-800',
  study: 'bg-green-100 text-green-800',
  utilities: 'bg-gray-100 text-gray-800',
  other: 'bg-pink-100 text-pink-800',
};

export default function ExpenseTracker() {
  const { data, addExpense, deleteExpense, updateMonthlyBudget } = useStudentData();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'other' as const,
  });
  const [budgetEdit, setBudgetEdit] = useState(false);
  const [newBudget, setNewBudget] = useState(data.monthlyBudget.toString());

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.description && formData.amount) {
      addExpense({
        description: formData.description,
        amount: parseFloat(formData.amount),
        category: formData.category,
        date: new Date().toISOString().split('T')[0],
      });
      setFormData({ description: '', amount: '', category: 'other' });
      setShowForm(false);
    }
  };

  const handleUpdateBudget = () => {
    updateMonthlyBudget(parseFloat(newBudget));
    setBudgetEdit(false);
  };

  const monthlyExpenses = data.expenses
    .filter((e) => {
      const expenseDate = new Date(e.date);
      const now = new Date();
      return (
        expenseDate.getMonth() === now.getMonth() &&
        expenseDate.getFullYear() === now.getFullYear()
      );
    })
    .reduce((sum, e) => sum + e.amount, 0);

  const budgetRemaining = data.monthlyBudget - monthlyExpenses;
  const budgetPercentage = (monthlyExpenses / data.monthlyBudget) * 100;

  return (
    <div className="space-y-6">
      {/* Budget Overview */}
      <div className="rounded-lg border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Monthly Budget</h2>
            <p className="mt-2 text-3xl font-bold text-foreground">
              ₹{monthlyExpenses.toFixed(2)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              ₹{budgetRemaining.toFixed(2)} remaining of ₹{data.monthlyBudget.toFixed(2)}
            </p>
          </div>
          {!budgetEdit ? (
            <button
              onClick={() => setBudgetEdit(true)}
              className="text-sm text-primary hover:underline"
            >
              Edit Budget
            </button>
          ) : (
            <div className="flex gap-2">
              <input
                type="number"
                value={newBudget}
                onChange={(e) => setNewBudget(e.target.value)}
                className="w-24 rounded border border-border bg-background px-2 py-1 text-sm"
              />
              <Button
                onClick={handleUpdateBudget}
                variant="outline"
                className="text-xs"
              >
                Save
              </Button>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Spending</span>
            <span>{budgetPercentage.toFixed(0)}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className={`h-full transition-all ${
                budgetPercentage > 100
                  ? 'bg-red-500'
                  : budgetPercentage > 75
                    ? 'bg-yellow-500'
                    : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Add Expense Form */}
      {showForm ? (
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground">Add Expense</h3>
          <form onSubmit={handleAddExpense} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground">Description</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="e.g., Lunch at café"
                className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground">Amount (₹)</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, amount: e.target.value }))
                  }
                  placeholder="0.00"
                  step="0.01"
                  className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value as typeof formData.category,
                    }))
                  }
                  className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="flex-1">
                Add Expense
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowForm(false)}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <Button onClick={() => setShowForm(true)} className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          Add New Expense
        </Button>
      )}

      {/* Expenses List */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="font-semibold text-foreground">Recent Expenses</h3>
        <div className="mt-4 space-y-3">
          {data.expenses.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              No expenses tracked yet
            </p>
          ) : (
            data.expenses
              .slice()
              .reverse()
              .map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between gap-4 border-b border-border pb-3 last:border-0"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          categoryColors[expense.category]
                        }`}
                      >
                        {expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}
                      </span>
                      <div>
                        <p className="font-medium text-foreground">{expense.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(expense.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-semibold text-foreground">₹{expense.amount}</p>
                    <button
                      onClick={() => deleteExpense(expense.id)}
                      className="text-muted-foreground hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
}
