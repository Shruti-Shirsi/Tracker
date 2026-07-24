'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: 'food' | 'transport' | 'entertainment' | 'study' | 'utilities' | 'other';
  date: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface Attendance {
  id: string;
  subject: string;
  attended: number;
  total: number;
  date: string;
}

export interface Assignment {
  id: string;
  subject: string;
  title: string;
  dueDate: string;
  submitted: boolean;
}

export interface Exam {
  id: string;
  subject: string;
  date: string;
  time: string;
  location: string;
}

interface StudentData {
  expenses: Expense[];
  tasks: Task[];
  attendance: Attendance[];
  assignments: Assignment[];
  exams: Exam[];
  monthlyBudget: number;
}

interface StudentContextType {
  data: StudentData;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addAttendance: (attendance: Omit<Attendance, 'id'>) => void;
  updateAttendance: (id: string, updates: Partial<Attendance>) => void;
  addAssignment: (assignment: Omit<Assignment, 'id'>) => void;
  updateAssignment: (id: string, updates: Partial<Assignment>) => void;
  deleteAssignment: (id: string) => void;
  addExam: (exam: Omit<Exam, 'id'>) => void;
  deleteExam: (id: string) => void;
  updateMonthlyBudget: (budget: number) => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

const defaultData: StudentData = {
  expenses: [],
  tasks: [],
  attendance: [],
  assignments: [],
  exams: [],
  monthlyBudget: 5000,
};

export function StudentProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<StudentData>(defaultData);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('studentData');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error('[v0] Error loading data:', e);
      }
    }
    setLoaded(true);
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (loaded) {
      localStorage.setItem('studentData', JSON.stringify(data));
    }
  }, [data, loaded]);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setData((prev) => ({
      ...prev,
      expenses: [...prev.expenses, { ...expense, id: Date.now().toString() }],
    }));
  };

  const deleteExpense = (id: string) => {
    setData((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  };

  const addTask = (task: Omit<Task, 'id'>) => {
    setData((prev) => ({
      ...prev,
      tasks: [...prev.tasks, { ...task, id: Date.now().toString() }],
    }));
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    }));
  };

  const deleteTask = (id: string) => {
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  };

  const addAttendance = (attendance: Omit<Attendance, 'id'>) => {
    setData((prev) => ({
      ...prev,
      attendance: [...prev.attendance, { ...attendance, id: Date.now().toString() }],
    }));
  };

  const updateAttendance = (id: string, updates: Partial<Attendance>) => {
    setData((prev) => ({
      ...prev,
      attendance: prev.attendance.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    }));
  };

  const addAssignment = (assignment: Omit<Assignment, 'id'>) => {
    setData((prev) => ({
      ...prev,
      assignments: [...prev.assignments, { ...assignment, id: Date.now().toString() }],
    }));
  };

  const updateAssignment = (id: string, updates: Partial<Assignment>) => {
    setData((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    }));
  };

  const deleteAssignment = (id: string) => {
    setData((prev) => ({
      ...prev,
      assignments: prev.assignments.filter((a) => a.id !== id),
    }));
  };

  const addExam = (exam: Omit<Exam, 'id'>) => {
    setData((prev) => ({
      ...prev,
      exams: [...prev.exams, { ...exam, id: Date.now().toString() }],
    }));
  };

  const deleteExam = (id: string) => {
    setData((prev) => ({
      ...prev,
      exams: prev.exams.filter((e) => e.id !== id),
    }));
  };

  const updateMonthlyBudget = (budget: number) => {
    setData((prev) => ({
      ...prev,
      monthlyBudget: budget,
    }));
  };

  return (
    <StudentContext.Provider
      value={{
        data,
        addExpense,
        deleteExpense,
        addTask,
        updateTask,
        deleteTask,
        addAttendance,
        updateAttendance,
        addAssignment,
        updateAssignment,
        deleteAssignment,
        addExam,
        deleteExam,
        updateMonthlyBudget,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudentData() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudentData must be used within StudentProvider');
  }
  return context;
}
