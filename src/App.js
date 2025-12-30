import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 🔗 Pages/Components
import HomePage from './components/HomePage';
import StudentDashboard from './components/StudentDashboard';
import ApplyLeave from './components/ApplyLeave';
import LeaveStatus from './components/LeaveStatus';
import StudentTablePage from './components/StudentTablePage';
import AdminDashboard from './components/AdminDashboard';
import AdminLeaveTable from './components/AdminLeaveTable';

// ✅ Admin wrapper with demo data
const AdminLeaveTableWrapper = () => {
  const [leaveRequests, setLeaveRequests] = React.useState([
    {
      registerNo: 'IT2023001',
      name: 'Ravi Kumar',
      department: 'IT',
      year: 'III',
      fromDate: '2025-07-04',
      toDate: '2025-07-06',
      reason: 'Medical Leave',
      status: 'Pending',
    },
    {
      registerNo: 'IT2023002',
      name: 'Priya Sharma',
      department: 'CSE',
      year: 'II',
      fromDate: '2025-07-05',
      toDate: '2025-07-07',
      reason: 'Family Function',
      status: 'Pending',
    },
  ]);

  const handleStatusChange = (index, newStatus) => {
    const updated = [...leaveRequests];
    updated[index].status = newStatus;
    setLeaveRequests(updated);
  };

  return (
    <AdminLeaveTable
      leaveRequests={leaveRequests}
      onStatusChange={handleStatusChange}
    />
  );
};

// 🚀 App Component
const App = () => {
  return (
    <Router>
      <Routes>
        {/* 🏠 Public */}
        <Route path="/" element={<HomePage />} />

        {/* 👨‍🎓 Student Routes */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/apply-leave" element={<ApplyLeave />} />
        <Route path="/student/leave-status" element={<LeaveStatus />} />
        <Route path="/student/student-details" element={<StudentTablePage />} />

        {/* 🛠️ Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin-leave-table" element={<AdminLeaveTableWrapper />} />

        {/* 🔁 Optional fallback */}
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
