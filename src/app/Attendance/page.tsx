'use client';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSave,
  faEdit,
  faCalendarAlt,
  faUsers,
  faChevronDown,
  faCheckCircle,
  faTimesCircle,
  faClock,
} from '@fortawesome/free-solid-svg-icons';

export default function AttendanceDashboard() {
  const [selectedClass, setSelectedClass] = useState('Class 1');
  const [selectedDate, setSelectedDate] = useState('2025-10-15');
  const [isEditing, setIsEditing] = useState(false);
  const [students, setStudents] = useState([
    { id: 1, name: 'Emma Johnson', roll: '001', status: 'Present', avatar: 'EJ' },
    { id: 2, name: 'Liam Smith', roll: '002', status: 'Present', avatar: 'LS' },
    { id: 3, name: 'Olivia Brown', roll: '003', status: 'Absent', avatar: 'OB' },
    { id: 4, name: 'Noah Davis', roll: '004', status: 'Late', avatar: 'ND' },
    { id: 5, name: 'Ava Wilson', roll: '005', status: 'Present', avatar: 'AW' },
    { id: 6, name: 'Ethan Martinez', roll: '006', status: 'Present', avatar: 'EM' },
    { id: 7, name: 'Sophia Garcia', roll: '007', status: 'Late', avatar: 'SG' },
    { id: 8, name: 'Mason Rodriguez', roll: '008', status: 'Absent', avatar: 'MR' },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Present':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Absent':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Late':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-blue-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-cyan-500',
      'bg-teal-500',
    ];
    return colors[name.charCodeAt(0) % colors.length];
  };

  const updateStatus = (id: number, newStatus: string) => {
    setStudents(
      students.map((student) =>
        student.id === id ? { ...student, status: newStatus } : student
      )
    );
  };

  const attendanceStats = {
    total: students.length,
    present: students.filter((s) => s.status === 'Present').length,
    absent: students.filter((s) => s.status === 'Absent').length,
    late: students.filter((s) => s.status === 'Late').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-800">Attendance Management</h1>
              <p className="text-sm text-gray-500 mt-1">
                Track and manage student attendance
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer transition"
                >
                  <option>Class 1</option>
                  <option>Class 2</option>
                  <option>Class 3</option>
                  <option>Class 4</option>
                  <option>Class 5</option>
                </select>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FontAwesomeIcon icon={faUsers} className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Students</p>
                <p className="text-2xl font-semibold text-gray-800">
                  {attendanceStats.total}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <FontAwesomeIcon icon={faCheckCircle} className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Present</p>
                <p className="text-2xl font-semibold text-emerald-600">
                  {attendanceStats.present}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <FontAwesomeIcon icon={faTimesCircle} className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Absent</p>
                <p className="text-2xl font-semibold text-red-600">
                  {attendanceStats.absent}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                <FontAwesomeIcon icon={faClock} className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Late</p>
                <p className="text-2xl font-semibold text-amber-600">
                  {attendanceStats.late}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faCalendarAlt} className="w-5 h-5 text-gray-500" />
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">
                  Attendance Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {isEditing ? (
                <>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition flex items-center gap-2 shadow-sm"
                  >
                    <FontAwesomeIcon icon={faSave} className="w-4 h-4" />
                    Save Changes
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition flex items-center gap-2 shadow-sm"
                >
                  <FontAwesomeIcon icon={faEdit} className="w-4 h-4" />
                  Edit Attendance
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">
                    Student
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">
                    Roll No.
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-gray-700">
                    Mark Attendance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full ${getAvatarColor(
                            student.name
                          )} flex items-center justify-center text-white font-medium text-sm shadow-sm`}
                        >
                          {student.avatar}
                        </div>
                        <span className="text-sm font-medium text-gray-800">
                          {student.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600 font-mono">
                        {student.roll}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                          student.status
                        )}`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {['Present', 'Absent', 'Late'].map((status) => (
                          <button
                            key={status}
                            disabled={!isEditing}
                            onClick={() => updateStatus(student.id, status)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                              student.status === status
                                ? status === 'Present'
                                  ? 'bg-emerald-600 text-white shadow-sm'
                                  : status === 'Absent'
                                  ? 'bg-red-600 text-white shadow-sm'
                                  : 'bg-amber-600 text-white shadow-sm'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            } ${
                              !isEditing
                                ? 'opacity-50 cursor-not-allowed'
                                : 'cursor-pointer'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Showing{' '}
              <span className="font-semibold text-gray-800">
                {students.length}
              </span>{' '}
              students in{' '}
              <span className="font-semibold text-gray-800">
                {selectedClass}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
