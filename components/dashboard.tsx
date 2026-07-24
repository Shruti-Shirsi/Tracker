'use client';

import { useState } from 'react';
import { useStudentData } from '@/lib/context';
import {
  TrendingUp,
  Calendar,
  BookOpen,
  CheckCircle,
  DollarSign,
  BarChart3,
} from 'lucide-react';
import ExpenseTracker from './expense-tracker';
import Planner from './planner';
import AcademicTracker from './academic-tracker';
import Analytics from './analytics';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'expenses' | 'planner' | 'academics' | 'analytics'>('overview');
  const { data } = useStudentData();

  const totalExpenses = data.expenses
    .filter((e) => {
      const expenseDate = new Date(e.date);
      const now = new Date();
      return (
        expenseDate.getMonth() === now.getMonth() &&
        expenseDate.getFullYear() === now.getFullYear()
      );
    })
    .reduce((sum, e) => sum + e.amount, 0);

  const completedTasks = data.tasks.filter((t) => t.completed).length;
  const pendingAssignments = data.assignments.filter((a) => !a.submitted).length;
  const upcomingExams = data.exams.length;

  const navigationItems = [
    { id: 'overview' as const, label: 'Overview', icon: BarChart3 },
    { id: 'expenses' as const, label: 'Expenses', icon: DollarSign },
    { id: 'planner' as const, label: 'Planner', icon: Calendar },
    { id: 'academics' as const, label: 'Academics', icon: BookOpen },
    { id: 'analytics' as const, label: 'Analytics', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Student Life Manager</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Organize your academics, finances, and time
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="border-b border-border bg-background">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Expenses</p>
                    <p className="mt-2 text-2xl font-bold text-foreground">
                      ₹{totalExpenses.toFixed(2)}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Budget: ₹{data.monthlyBudget.toFixed(2)}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-primary opacity-80" />
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Tasks Completed</p>
                    <p className="mt-2 text-2xl font-bold text-foreground">{completedTasks}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Total: {data.tasks.length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-primary opacity-80" />
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Assignments</p>
                    <p className="mt-2 text-2xl font-bold text-foreground">
                      {pendingAssignments}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Total: {data.assignments.length}
                    </p>
                  </div>
                  <BookOpen className="h-8 w-8 text-primary opacity-80" />
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Upcoming Exams</p>
                    <p className="mt-2 text-2xl font-bold text-foreground">{upcomingExams}</p>
                    <p className="mt-1 text-xs text-muted-foreground">Total scheduled</p>
                  </div>
                  <Calendar className="h-8 w-8 text-primary opacity-80" />
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Recent Expenses */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-lg font-semibold text-foreground">Recent Expenses</h2>
                <div className="mt-4 space-y-3">
                  {data.expenses.slice(-5).reverse().map((expense) => (
                    <div
                      key={expense.id}
                      className="flex items-center justify-between border-b border-border pb-3 last:border-0"
                    >
                      <div>
                        <p className="font-medium text-foreground">{expense.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(expense.date).toLocaleDateString()}
                        </p>
                      </div>
                      <p className="font-semibold text-foreground">₹{expense.amount}</p>
                    </div>
                  ))}
                  {data.expenses.length === 0 && (
                    <p className="text-center text-sm text-muted-foreground">
                      No expenses yet. Start tracking!
                    </p>
                  )}
                </div>
              </div>

              {/* Upcoming Tasks */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-lg font-semibold text-foreground">Upcoming Tasks</h2>
                <div className="mt-4 space-y-3">
                  {data.tasks
                    .filter((t) => !t.completed)
                    .slice(0, 5)
                    .map((task) => (
                      <div
                        key={task.id}
                        className="flex items-start gap-3 border-b border-border pb-3 last:border-0"
                      >
                        <div className="mt-1">
                          <div
                            className={`h-4 w-4 rounded border-2 ${
                              task.priority === 'high'
                                ? 'border-red-500'
                                : task.priority === 'medium'
                                  ? 'border-yellow-500'
                                  : 'border-green-500'
                            }`}
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{task.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(task.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  {data.tasks.filter((t) => !t.completed).length === 0 && (
                    <p className="text-center text-sm text-muted-foreground">
                      No pending tasks. Great!
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'expenses' && <ExpenseTracker />}
        {activeTab === 'planner' && <Planner />}
        {activeTab === 'academics' && <AcademicTracker />}
        {activeTab === 'analytics' && <Analytics />}
      </main>
    </div>
  );
}
