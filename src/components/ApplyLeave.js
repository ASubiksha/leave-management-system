import React, { useState } from 'react';
import './ApplyLeave.css';
import { useNavigate } from 'react-router-dom';

const ApplyLeave = () => {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (fromDate && toDate && reason) {
      alert('Leave Applied Successfully (Demo)');
      // You can send data to backend here
    } else {
      alert('Please fill all fields');
    }
  };

  const handleBackToDashboard = () => {
    navigate('/student/dashboard');
 // or your dashboard route
  };

  return (
    <div className="apply-leave-container">
      <div className="apply-leave-box">
        <h2>Apply for Leave</h2>
        <form onSubmit={handleSubmit}>
          <label>From Date:</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />

          <label>To Date:</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />

          <label>Reason:</label>
          <textarea
            placeholder="Enter reason for leave"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          ></textarea>

          <button type="submit" className="apply-btn">
            Apply Leave
          </button>
        </form>

        <button className="back-btn" onClick={handleBackToDashboard}>
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ApplyLeave;




