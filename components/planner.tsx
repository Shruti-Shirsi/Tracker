'use client';

import { useState } from 'react';
import { useStudentData } from '@/lib/context';
import { Trash2, Plus, CheckCircle2, Circle } from 'lucide-react';
import Button from './ui/button-custom';

const priorityColors: Record<string, string> = {
  high: 'border-red-500 bg-red-50',
  medium: 'border-yellow-500 bg-yellow-50',
  low: 'border-green-500 bg-green-50',
};

export default function Planner() {
  const { data, addTask, updateTask, deleteTask } = useStudentData();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium' as const,
  });
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.dueDate) {
      addTask({
        title: formData.title,
        description: formData.description,
        dueDate: formData.dueDate,
        priority: formData.priority,
        completed: false,
      });
      setFormData({
        title: '',
        description: '',
        dueDate: '',
        priority: 'medium',
      });
      setShowForm(false);
    }
  };

  const filteredTasks = data.tasks.filter((task) => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const upcomingTasks = data.tasks
    .filter((t) => !t.completed)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Total Tasks</p>
          <p className="mt-2 text-2xl font-bold text-foreground">{data.tasks.length}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {data.tasks.filter((t) => !t.completed).length}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {data.tasks.filter((t) => t.completed).length}
          </p>
        </div>
      </div>

      {/* Add Task Form */}
      {showForm ? (
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground">Add New Task</h3>
          <form onSubmit={handleAddTask} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground">Task Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Study for Physics exam"
                className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Add details about this task"
                rows={3}
                className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, dueDate: e.target.value }))
                  }
                  className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      priority: e.target.value as typeof formData.priority,
                    }))
                  }
                  className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="flex-1">
                Add Task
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
          Add New Task
        </Button>
      )}

      {/* Upcoming Tasks */}
      {upcomingTasks.length > 0 && (
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground">Upcoming Tasks</h3>
          <div className="mt-4 space-y-3">
            {upcomingTasks.slice(0, 5).map((task) => (
              <div
                key={task.id}
                className={`rounded-lg border-l-4 p-3 ${priorityColors[task.priority]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{task.title}</p>
                    {task.description && (
                      <p className="mt-1 text-xs text-muted-foreground">{task.description}</p>
                    )}
                    <p className="mt-2 text-xs text-muted-foreground">
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded px-2 py-1 text-xs font-medium capitalize">
                      {task.priority}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tasks List with Filter */}
      <div className="rounded-lg border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">All Tasks</h3>
          <div className="flex gap-2">
            {(['all', 'pending', 'completed'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
                  filter === f
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {filteredTasks.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              {filter === 'completed' ? 'No completed tasks yet' : 'No tasks to show'}
            </p>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-secondary/50"
              >
                <button
                  onClick={() => updateTask(task.id, { completed: !task.completed })}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </button>

                <div className="flex-1">
                  <p
                    className={`font-medium ${
                      task.completed
                        ? 'line-through text-muted-foreground'
                        : 'text-foreground'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(task.dueDate).toLocaleDateString()} •{' '}
                    <span className="capitalize">{task.priority} priority</span>
                  </p>
                </div>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-muted-foreground hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
