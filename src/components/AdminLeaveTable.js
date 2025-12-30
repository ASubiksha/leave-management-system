import React, { useState } from 'react';
import './AdminLeaveTable.css';
import { useNavigate } from 'react-router-dom';

const AdminLeaveTable = () => {
  const navigate = useNavigate();

  // Sample leave requests (replace with API data later)
  const [leaveRequests, setLeaveRequests] = useState([
    { id: 1, studentName: 'Subiksha', from: '2025-09-05', to: '2025-09-07', reason: 'Medical Leave', status: 'Pending' },
    { id: 2, studentName: 'Arun', from: '2025-09-10', to: '2025-09-11', reason: 'Family Function', status: 'Pending' },
    { id: 3, studentName: 'Priya', from: '2025-09-15', to: '2025-09-18', reason: 'Travel', status: 'Approved' },
  ]);

  // Handle Approve / Reject
  const handleAction = (id, action) => {
    const updatedRequests = leaveRequests.map((req) =>
      req.id === id ? { ...req, status: action } : req
    );
    setLeaveRequests(updatedRequests);
    alert(`Leave ${action} for request ID: ${id} (Demo)`);
  };

  return (
    <div className="admin-leave-container">
      <div className="admin-leave-box">
        <h2>Leave Requests - Admin</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaveRequests.map((req) => (
              <tr key={req.id}>
                <td>{req.id}</td>
                <td>{req.studentName}</td>
                <td>{req.from}</td>
                <td>{req.to}</td>
                <td>{req.reason}</td>
                <td className={req.status.toLowerCase()}>{req.status}</td>
                <td>
                  {req.status === 'Pending' ? (
                    <div className="action-buttons">
                      <button
                        className="approve-btn"
                        onClick={() => handleAction(req.id, 'Approved')}
                      >
                        Approve
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => handleAction(req.id, 'Rejected')}
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span className={req.status.toLowerCase()}>{req.status}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ✅ Corrected Navigation */}
        <button className="back-btn" onClick={() => navigate('/AdminDashboard')}>
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default AdminLeaveTable;






