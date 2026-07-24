'use client';

import { useStudentData } from '@/lib/context';

export default function Analytics() {
  const { data } = useStudentData();

  const totalExpenses = data.expenses.reduce((sum, e) => sum + e.amount, 0);
  const categoryBreakdown = data.expenses.reduce(
    (acc, expense) => {
      const existing = acc.find((c) => c.category === expense.category);
      if (existing) {
        existing.amount += expense.amount;
        existing.count += 1;
      } else {
        acc.push({ category: expense.category, amount: expense.amount, count: 1 });
      }
      return acc;
    },
    [] as Array<{ category: string; amount: number; count: number }>
  );

  const taskStats = {
    total: data.tasks.length,
    completed: data.tasks.filter((t) => t.completed).length,
    pending: data.tasks.filter((t) => !t.completed).length,
    highPriority: data.tasks.filter((t) => t.priority === 'high').length,
  };

  const completionRate =
    taskStats.total > 0 ? ((taskStats.completed / taskStats.total) * 100).toFixed(1) : 0;

  const assignmentStats = {
    total: data.assignments.length,
    submitted: data.assignments.filter((a) => a.submitted).length,
    pending: data.assignments.filter((a) => !a.submitted).length,
  };

  const attendanceStats = data.attendance.map((record) => ({
    subject: record.subject,
    percentage: ((record.attended / record.total) * 100).toFixed(1),
  }));

  const categoryColors: Record<string, string> = {
    food: 'bg-orange-500',
    transport: 'bg-blue-500',
    entertainment: 'bg-purple-500',
    study: 'bg-green-500',
    utilities: 'bg-gray-500',
    other: 'bg-pink-500',
  };

  return (
    <div className="space-y-8">
      {/* Task Analytics */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Task Overview */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground">Task Analytics</h2>
          <div className="mt-6 space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Completion Rate</span>
                <span className="font-bold text-foreground">{completionRate}%</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-green-500 transition-all"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded border border-border bg-secondary/50 p-3">
                <p className="text-xs text-muted-foreground">Total Tasks</p>
                <p className="mt-1 text-2xl font-bold text-foreground">{taskStats.total}</p>
              </div>
              <div className="rounded border border-border bg-secondary/50 p-3">
                <p className="text-xs text-muted-foreground">Completed</p>
                <p className="mt-1 text-2xl font-bold text-green-600">
                  {taskStats.completed}
                </p>
              </div>
              <div className="rounded border border-border bg-secondary/50 p-3">
                <p className="text-xs text-muted-foreground">Pending</p>
                <p className="mt-1 text-2xl font-bold text-yellow-600">
                  {taskStats.pending}
                </p>
              </div>
            </div>

            <div className="rounded border border-border bg-red-50 p-3">
              <p className="text-sm text-muted-foreground">High Priority Tasks</p>
              <p className="mt-1 text-2xl font-bold text-red-600">{taskStats.highPriority}</p>
            </div>
          </div>
        </div>

        {/* Assignment Analytics */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground">Assignment Analytics</h2>
          <div className="mt-6 space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Submission Rate</span>
                <span className="font-bold text-foreground">
                  {assignmentStats.total > 0
                    ? (
                        (assignmentStats.submitted / assignmentStats.total) *
                        100
                      ).toFixed(1)
                    : 0}
                  %
                </span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all"
                  style={{
                    width: `${
                      assignmentStats.total > 0
                        ? (assignmentStats.submitted / assignmentStats.total) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded border border-border bg-secondary/50 p-3">
                <p className="text-xs text-muted-foreground">Total</p>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {assignmentStats.total}
                </p>
              </div>
              <div className="rounded border border-border bg-secondary/50 p-3">
                <p className="text-xs text-muted-foreground">Submitted</p>
                <p className="mt-1 text-2xl font-bold text-green-600">
                  {assignmentStats.submitted}
                </p>
              </div>
              <div className="rounded border border-border bg-secondary/50 p-3">
                <p className="text-xs text-muted-foreground">Pending</p>
                <p className="mt-1 text-2xl font-bold text-yellow-600">
                  {assignmentStats.pending}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expense Analytics */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground">Expense Breakdown</h2>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Category Breakdown */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">By Category</h3>
            <div className="mt-4 space-y-3">
              {categoryBreakdown.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">
                  No expenses to analyze
                </p>
              ) : (
                categoryBreakdown
                  .sort((a, b) => b.amount - a.amount)
                  .map((cat) => (
                    <div key={cat.category}>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div
                            className={`h-3 w-3 rounded-full ${categoryColors[cat.category]}`}
                          />
                          <span className="text-foreground">
                            {cat.category.charAt(0).toUpperCase() + cat.category.slice(1)}
                          </span>
                        </div>
                        <span className="font-medium text-foreground">₹{cat.amount}</span>
                      </div>
                      <div className="mt-1 h-2 w-full rounded-full bg-secondary">
                        <div
                          className={`h-full rounded-full ${categoryColors[cat.category]}`}
                          style={{ width: `${(cat.amount / totalExpenses) * 100}%` }}
                        />
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {cat.count} transaction{cat.count !== 1 ? 's' : ''} (
                        {((cat.amount / totalExpenses) * 100).toFixed(1)}%)
                      </p>
                    </div>
                  ))
              )}
            </div>
          </div>

          {/* Total Stats */}
          <div className="space-y-4">
            <div className="rounded border border-border bg-secondary/50 p-4">
              <p className="text-sm text-muted-foreground">Total Expenses</p>
              <p className="mt-2 text-3xl font-bold text-foreground">
                ₹{totalExpenses.toFixed(2)}
              </p>
            </div>

            <div className="rounded border border-border bg-secondary/50 p-4">
              <p className="text-sm text-muted-foreground">Average per Transaction</p>
              <p className="mt-2 text-2xl font-bold text-foreground">
                ₹
                {data.expenses.length > 0
                  ? (totalExpenses / data.expenses.length).toFixed(2)
                  : '0.00'}
              </p>
            </div>

            <div className="rounded border border-border bg-secondary/50 p-4">
              <p className="text-sm text-muted-foreground">Total Transactions</p>
              <p className="mt-2 text-2xl font-bold text-foreground">{data.expenses.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Analytics */}
      {attendanceStats.length > 0 && (
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground">Attendance by Subject</h2>
          <div className="mt-4 space-y-4">
            {attendanceStats.map((stat) => (
              <div key={stat.subject}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{stat.subject}</span>
                  <span
                    className={`font-bold ${
                      parseFloat(stat.percentage) >= 75
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {stat.percentage}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-secondary">
                  <div
                    className={`h-full rounded-full ${
                      parseFloat(stat.percentage) >= 75
                        ? 'bg-green-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
