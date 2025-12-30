// ✅ AdminDashboard.js - ZenLeave with Cream-Brown theme
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';
import logo from './photos/homehomeicon.jpg'; // ✅ make sure this path is correct

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard-wrapper">
      <header className="admin-navbar">
        <div className="logo-title">
          <img src={logo} alt="ZenLeave Logo" className="zen-icon" />
          <h1 className="zenleave-title">ZenLeave</h1>
        </div>
        <button className="logout-btn">Logout</button>
      </header>

      <div className="admin-dashboard">
        <h2 className="admin-heading">Admin Dashboard</h2>

        <div className="admin-cards">
          <div className="dashboard-card green">
            <h3>Total Students</h3>
            <p>120</p>
          </div>
          <div className="dashboard-card orange">
            <h3>Pending Leaves</h3>
            <p>5</p>
          </div>
          <div className="dashboard-card red">
            <h3>Rejected Leaves</h3>
            <p>2</p>
          </div>
        </div>

        <div className="admin-filters">
          <select>
            <option>Select Department</option>
            <option>IT</option>
            <option>CSE</option>
            <option>ECE</option>
          </select>
          <select>
            <option>Select Year</option>
            <option>I</option>
            <option>II</option>
            <option>III</option>
            <option>IV</option>
          </select>
        </div>

        <button
          className="view-requests-btn"
          onClick={() => navigate('/admin-leave-table')}
        >
          View Leave Requests
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;

