'use client';

import { useState } from 'react';
import { useStudentData } from '@/lib/context';
import { Trash2, Plus, CheckCircle2, Calendar } from 'lucide-react';
import Button from './ui/button-custom';

export default function AcademicTracker() {
  const {
    data,
    addAttendance,
    updateAttendance,
    addAssignment,
    updateAssignment,
    deleteAssignment,
    addExam,
    deleteExam,
  } = useStudentData();

  const [activeTab, setActiveTab] = useState<'attendance' | 'assignments' | 'exams'>(
    'attendance'
  );
  const [showAttendanceForm, setShowAttendanceForm] = useState(false);
  const [attendanceForm, setAttendanceForm] = useState({
    subject: '',
    attended: '',
    total: '',
  });

  const [showAssignmentForm, setShowAssignmentForm] = useState(false);
  const [assignmentForm, setAssignmentForm] = useState({
    subject: '',
    title: '',
    dueDate: '',
  });

  const [showExamForm, setShowExamForm] = useState(false);
  const [examForm, setExamForm] = useState({
    subject: '',
    date: '',
    time: '',
    location: '',
  });

  // Handle Attendance
  const handleAddAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    if (attendanceForm.subject && attendanceForm.attended && attendanceForm.total) {
      addAttendance({
        subject: attendanceForm.subject,
        attended: parseInt(attendanceForm.attended),
        total: parseInt(attendanceForm.total),
        date: new Date().toISOString().split('T')[0],
      });
      setAttendanceForm({ subject: '', attended: '', total: '' });
      setShowAttendanceForm(false);
    }
  };

  // Handle Assignment
  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (assignmentForm.subject && assignmentForm.title && assignmentForm.dueDate) {
      addAssignment({
        subject: assignmentForm.subject,
        title: assignmentForm.title,
        dueDate: assignmentForm.dueDate,
        submitted: false,
      });
      setAssignmentForm({ subject: '', title: '', dueDate: '' });
      setShowAssignmentForm(false);
    }
  };

  // Handle Exam
  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (examForm.subject && examForm.date && examForm.time) {
      addExam({
        subject: examForm.subject,
        date: examForm.date,
        time: examForm.time,
        location: examForm.location,
      });
      setExamForm({ subject: '', date: '', time: '', location: '' });
      setShowExamForm(false);
    }
  };

  const avgAttendance =
    data.attendance.length > 0
      ? (
          data.attendance.reduce((sum, a) => sum + a.attended / a.total, 0) /
          data.attendance.length *
          100
        ).toFixed(1)
      : 0;

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-border">
        {(['attendance', 'assignments', 'exams'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-medium transition-colors ${
              activeTab === tab
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Attendance Tab */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm text-muted-foreground">Subjects Tracked</p>
              <p className="mt-2 text-2xl font-bold text-foreground">
                {data.attendance.length}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm text-muted-foreground">Average Attendance</p>
              <p className="mt-2 text-2xl font-bold text-foreground">{avgAttendance}%</p>
            </div>
          </div>

          {/* Add Attendance Form */}
          {showAttendanceForm ? (
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground">Add Attendance Record</h3>
              <form onSubmit={handleAddAttendance} className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground">Subject</label>
                  <input
                    type="text"
                    value={attendanceForm.subject}
                    onChange={(e) =>
                      setAttendanceForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="e.g., Mathematics"
                    className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground">
                      Classes Attended
                    </label>
                    <input
                      type="number"
                      value={attendanceForm.attended}
                      onChange={(e) =>
                        setAttendanceForm((prev) => ({ ...prev, attended: e.target.value }))
                      }
                      placeholder="0"
                      className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground">
                      Total Classes
                    </label>
                    <input
                      type="number"
                      value={attendanceForm.total}
                      onChange={(e) =>
                        setAttendanceForm((prev) => ({ ...prev, total: e.target.value }))
                      }
                      placeholder="0"
                      className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    Add Record
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAttendanceForm(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          ) : (
            <Button onClick={() => setShowAttendanceForm(true)} className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Add Attendance Record
            </Button>
          )}

          {/* Attendance List */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-semibold text-foreground">Attendance Records</h3>
            <div className="mt-4 space-y-3">
              {data.attendance.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">
                  No attendance records yet
                </p>
              ) : (
                data.attendance.map((record) => {
                  const percentage = ((record.attended / record.total) * 100).toFixed(1);
                  return (
                    <div
                      key={record.id}
                      className="flex items-center justify-between gap-4 border-b border-border pb-3 last:border-0"
                    >
                      <div>
                        <p className="font-medium text-foreground">{record.subject}</p>
                        <p className="text-xs text-muted-foreground">
                          {record.attended} / {record.total} classes
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-bold text-lg ${
                            parseFloat(percentage) >= 75
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}
                        >
                          {percentage}%
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Assignments Tab */}
      {activeTab === 'assignments' && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm text-muted-foreground">Total Assignments</p>
              <p className="mt-2 text-2xl font-bold text-foreground">
                {data.assignments.length}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm text-muted-foreground">Submitted</p>
              <p className="mt-2 text-2xl font-bold text-foreground">
                {data.assignments.filter((a) => a.submitted).length}
              </p>
            </div>
          </div>

          {/* Add Assignment Form */}
          {showAssignmentForm ? (
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground">Add Assignment</h3>
              <form onSubmit={handleAddAssignment} className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground">Subject</label>
                  <input
                    type="text"
                    value={assignmentForm.subject}
                    onChange={(e) =>
                      setAssignmentForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="e.g., English Literature"
                    className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground">
                    Assignment Title
                  </label>
                  <input
                    type="text"
                    value={assignmentForm.title}
                    onChange={(e) =>
                      setAssignmentForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="e.g., Chapter summary"
                    className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground">Due Date</label>
                  <input
                    type="date"
                    value={assignmentForm.dueDate}
                    onChange={(e) =>
                      setAssignmentForm((prev) => ({ ...prev, dueDate: e.target.value }))
                    }
                    className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground"
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    Add Assignment
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAssignmentForm(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          ) : (
            <Button onClick={() => setShowAssignmentForm(true)} className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Add Assignment
            </Button>
          )}

          {/* Assignments List */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-semibold text-foreground">Assignments</h3>
            <div className="mt-4 space-y-3">
              {data.assignments.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">
                  No assignments tracked yet
                </p>
              ) : (
                data.assignments
                  .sort(
                    (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
                  )
                  .map((assignment) => (
                    <div
                      key={assignment.id}
                      className="flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-secondary/50"
                    >
                      <button
                        onClick={() =>
                          updateAssignment(assignment.id, { submitted: !assignment.submitted })
                        }
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {assignment.submitted ? (
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : (
                          <Calendar className="h-5 w-5" />
                        )}
                      </button>

                      <div className="flex-1">
                        <p
                          className={`font-medium ${
                            assignment.submitted
                              ? 'line-through text-muted-foreground'
                              : 'text-foreground'
                          }`}
                        >
                          {assignment.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {assignment.subject} •{' '}
                          {new Date(assignment.dueDate).toLocaleDateString()}
                        </p>
                      </div>

                      <button
                        onClick={() => deleteAssignment(assignment.id)}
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
      )}

      {/* Exams Tab */}
      {activeTab === 'exams' && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Upcoming Exams</p>
            <p className="mt-2 text-2xl font-bold text-foreground">{data.exams.length}</p>
          </div>

          {/* Add Exam Form */}
          {showExamForm ? (
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground">Add Exam Schedule</h3>
              <form onSubmit={handleAddExam} className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground">Subject</label>
                  <input
                    type="text"
                    value={examForm.subject}
                    onChange={(e) =>
                      setExamForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="e.g., Physics"
                    className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground">Date</label>
                    <input
                      type="date"
                      value={examForm.date}
                      onChange={(e) =>
                        setExamForm((prev) => ({ ...prev, date: e.target.value }))
                      }
                      className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground">Time</label>
                    <input
                      type="time"
                      value={examForm.time}
                      onChange={(e) =>
                        setExamForm((prev) => ({ ...prev, time: e.target.value }))
                      }
                      className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground">Location</label>
                  <input
                    type="text"
                    value={examForm.location}
                    onChange={(e) =>
                      setExamForm((prev) => ({ ...prev, location: e.target.value }))
                    }
                    placeholder="e.g., Room 101"
                    className="mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    Add Exam
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowExamForm(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          ) : (
            <Button onClick={() => setShowExamForm(true)} className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Add Exam Schedule
            </Button>
          )}

          {/* Exams List */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-semibold text-foreground">Exam Schedule</h3>
            <div className="mt-4 space-y-3">
              {data.exams.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">
                  No exams scheduled yet
                </p>
              ) : (
                data.exams
                  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                  .map((exam) => (
                    <div
                      key={exam.id}
                      className="flex items-center justify-between gap-4 rounded-lg border border-border p-3 hover:bg-secondary/50"
                    >
                      <div>
                        <p className="font-medium text-foreground">{exam.subject}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(exam.date).toLocaleDateString()} at {exam.time}
                        </p>
                        {exam.location && (
                          <p className="text-xs text-muted-foreground">📍 {exam.location}</p>
                        )}
                      </div>

                      <button
                        onClick={() => deleteExam(exam.id)}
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
      )}
    </div>
  );
}
