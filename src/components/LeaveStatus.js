import React from 'react';
import './LeaveStatus.css';
import { useNavigate } from 'react-router-dom';

const LeaveStatus = () => {
  const navigate = useNavigate();

  const leaves = [
    { id: 1, fromDate: '2025-06-20', toDate: '2025-06-22', reason: 'Medical', status: 'Approved' },
    { id: 2, fromDate: '2025-06-25', toDate: '2025-06-26', reason: 'Personal', status: 'Pending' },
  ];

  const handleBackToDashboard = () => {
    navigate('/student/dashboard');
  };

  return (
    <div className="leave-status-background">
      <div className="leave-status-card">
        <h3>Your Leave Status</h3>
        <div className="leave-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>From</th>
                <th>To</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((leave) => (
                <tr key={leave.id}>
                  <td>{leave.fromDate}</td>
                  <td>{leave.toDate}</td>
                  <td>{leave.reason}</td>
                  <td className={leave.status.toLowerCase()}>{leave.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ✅ Updated Button Section */}
        <div className="dashboard-button-container">
          <button className="return-dashboard-link" onClick={handleBackToDashboard}>
            ← Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaveStatus;


