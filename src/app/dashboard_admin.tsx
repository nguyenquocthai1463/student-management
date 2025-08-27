"use client";

import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Users, BookOpen, Calendar, Award } from 'lucide-react';

export default function StudentManagementDashboard() {
  const [activeTab, setActiveTab] = useState('students');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // sample data
  const [students, setStudents] = useState([
    { id: 1, name: 'John Smith', email: 'john@email.com', class: 'Class A', grade: 'A', status: 'Active' },
    { id: 2, name: 'Emily Davis', email: 'emily@email.com', class: 'Class A', grade: 'B+', status: 'Active' },
    { id: 3, name: 'Michael Brown', email: 'michael@email.com', class: 'Class B', grade: 'A-', status: 'Active' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@email.com', class: 'Class B', grade: 'B', status: 'Inactive' }
  ]);

  const [attendance, setAttendance] = useState([
    { id: 1, studentName: 'John Smith', class: 'Class A', date: '2024-03-15', status: 'Present' },
    { id: 2, studentName: 'Emily Davis', class: 'Class A', date: '2024-03-15', status: 'Present' },
    { id: 3, studentName: 'Michael Brown', class: 'Class B', date: '2024-03-15', status: 'Absent' },
    { id: 4, studentName: 'Sarah Wilson', class: 'Class B', date: '2024-03-15', status: 'Present' }
  ]);

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    class: '',
    grade: '',
    status: 'Active'
  });

  const classes = ['Class A', 'Class B', 'Class C'];

  // CRUD 
  const addStudent = () => {
    if (newStudent.name && newStudent.email && newStudent.class) {
      const student = {
        id: Math.max(...students.map(s => s.id)) + 1,
        ...newStudent
      };
      setStudents([...students, student]);
      setNewStudent({ name: '', email: '', class: '', grade: '', status: 'Active' });
      setShowAddModal(false);
    }
  };

  const deleteStudent = (id: number) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const startEdit = (student : any) => {
    setEditingStudent(student);
    setNewStudent(student);
    setShowAddModal(true);
  };

  const updateStudent = () => {
    // setStudents(students.map(s => 
    //   s.id === editingStudent.id ? { ...newStudent } : s
    // ));
    setEditingStudent(null);
    setNewStudent({ name: '', email: '', class: '', grade: '', status: 'Active' });
    setShowAddModal(false);
  };

  const updateAttendance = (id: number, newStatus: string) => {
    setAttendance(attendance.map(a => 
      a.id === id ? { ...a, status: newStatus } : a
    ));
  };

  // tap
  const StudentsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Students Management</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          Add Student
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Class</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Grade</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{student.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.class}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.grade}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      student.status === 'Active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEdit(student)}
                        className="text-blue-600 hover:text-blue-800 p-1"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => deleteStudent(student.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const ClassListTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Class Lists</h2>
      
      <div className="grid gap-6">
        {classes.map((className) => {
          const classStudents = students.filter(s => s.class === className);
          return (
            <div key={className} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-800">{className}</h3>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {classStudents.length} students
                </span>
              </div>
              
              <div className="grid gap-3">
                {classStudents.map((student) => (
                  <div key={student.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="font-medium text-gray-900">{student.name}</span>
                      <span className="ml-3 text-gray-600 text-sm">{student.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">Grade: {student.grade}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        student.status === 'Active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {student.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const AttendanceTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Attendance Management</h2>
        <div className="text-sm text-gray-600">Today: March 15, 2024</div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Student Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Class</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {attendance.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{record.studentName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{record.class}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{record.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      record.status === 'Present' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={record.status}
                      onChange={(e) => updateAttendance(record.id, e.target.value)}
                      className="text-sm border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Late">Late</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const GradesTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Grade Management</h2>
      
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Student Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Class</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Current Grade</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Update Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{student.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.class}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                      student.grade.startsWith('A') ? 'bg-green-100 text-green-700' :
                      student.grade.startsWith('B') ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {student.grade}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={student.grade}
                      onChange={(e) => {
                        const updatedStudents = students.map(s => 
                          s.id === student.id ? { ...s, grade: e.target.value } : s
                        );
                        setStudents(updatedStudents);
                      }}
                      className="text-sm border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="A">A</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B">B</option>
                      <option value="B-">B-</option>
                      <option value="C+">C+</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                      <option value="F">F</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* header home*/}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Student Management System</h1>
            <div className="text-sm text-gray-500">Admin Dashboard</div>
          </div>
        </div>
      </div>

      {/* navigation tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: 'students', label: 'Students', icon: Users },
              { id: 'classes', label: 'Class Lists', icon: BookOpen },
              { id: 'attendance', label: 'Attendance', icon: Calendar },
              { id: 'grades', label: 'Grades', icon: Award }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'students' && <StudentsTab />}
        {activeTab === 'classes' && <ClassListTab />}
        {activeTab === 'attendance' && <AttendanceTab />}
        {activeTab === 'grades' && <GradesTab />}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">
              {editingStudent ? 'Edit Student' : 'Add New Student'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Student name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="student@email.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                <select
                  value={newStudent.class}
                  onChange={(e) => setNewStudent({ ...newStudent, class: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Class</option>
                  {classes.map((cls) => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
                <select
                  value={newStudent.grade}
                  onChange={(e) => setNewStudent({ ...newStudent, grade: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Grade</option>
                  <option value="A">A</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B">B</option>
                  <option value="B-">B-</option>
                  <option value="C+">C+</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                  <option value="F">F</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={newStudent.status}
                  onChange={(e) => setNewStudent({ ...newStudent, status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingStudent(null);
                  setNewStudent({ name: '', email: '', class: '', grade: '', status: 'Active' });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={editingStudent ? updateStudent : addStudent}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                {editingStudent ? 'Update' : 'Add'} Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}