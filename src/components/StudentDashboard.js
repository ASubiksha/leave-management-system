import React from "react";
import { useNavigate } from "react-router-dom";
import "./StudentDashboard.css";

import logoImage from "./photos/homehomeicon.jpg";
import studentDashboardImage from "./photos/studentdash.jpg";

// Feature images
import leaveapplication from "./photos/leaveapplication.jpg";
import leavetracker from "./photos/leave tracker.jpg";
import leaveaproval from "./photos/leaveaproval.jpg";
import studentonboard from "./photos/student onboard.jpg";
import calender from "./photos/calender.jpg";
import leave from "./photos/leave.jpg";
import notification from "./photos/notification.jpg";
import support from "./photos/support.jpg";

const StudentDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/"); // ← FIXED: go to home after logout
  };

  const features = [
    { name: "Leave Application", image: leaveapplication },
    { name: "Leave Tracker", image: leavetracker },
    { name: "Faculty Approval", image: leaveaproval },
    { name: "Student Onboarding", image: studentonboard },
    { name: "Academic Calendar Sync", image: calender },
    { name: "Leave Policies", image: leave },
    { name: "Notification", image: notification },
    { name: "Help & Support", image: support },
  ];

  return (
    <div className="student-dashboard-wrapper">
      <div className="student-dashboard-container">
        {/* Topbar */}
        <div className="student-topbar">
          <div className="logo-title-wrap">
            <img src={logoImage} alt="logo" className="student-logo" />
            <span className="student-app-name">ZenLeave</span>
          </div>
          <button className="student-logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* Sidebar */}
        <div className="student-sidebar">
          <ul>
            <li onClick={() => navigate('/student/dashboard')}>Dashboard</li>
            <li onClick={() => navigate("/student/apply-leave")}>Apply Leave</li>
            <li onClick={() => navigate("/student/leave-status")}>Leave Status</li>
            <li onClick={() => navigate("/student/student-details")}>Student Details</li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="student-content">
          <img
            src={studentDashboardImage}
            alt="Student Dashboard Visual"
            className="student-dashboard-image"
          />
          <h1>Welcome to Leave Management System!</h1>

          <div className="student-tagline-box">
            <h2 className="student-tagline-main">Track. Manage. Approve.</h2>
            <div className="student-tagline-lines">
              <p>From Classroom to cloud-No more PaperWork</p>
              <p>Because your leave requests deserve respect and speed.</p>
            </div>
          </div>

          {/* Role Cards */}
          <div className="student-roles-section">
            <div className="student-role-card light-card">
              <h3><strong>Students</strong></h3>
              <p>Apply for leaves effortlessly, view your leave history, check approval status, and keep track of total leave days used—all in one place.</p>
            </div>

            <div className="student-role-card highlight-card">
              <h3><strong>Faculty Advisors</strong></h3>
              <p>Review student leave applications quickly, verify eligibility, and ensure that institutional rules are followed for fair approvals.</p>
            </div>

            <div className="student-role-card light-card">
              <h3><strong>Admin Panel</strong></h3>
              <p>Monitor leave trends, manage academic policies, and ensure smooth coordination between departments and students for better governance.</p>
            </div>
          </div>

          {/* Features Section */}
          <h2 className="features-heading">Features</h2>
          <div className="leave-modules-grid">
            {features.map((feature, index) => (
              <div key={index} className="leave-module-card">
                <img src={feature.image} alt={feature.name} className="feature-icon" />
                <div className="image-card-overlay">
                  <p>{feature.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;














