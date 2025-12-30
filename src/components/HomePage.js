// HomePage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';
import homeIcon from './photos/homehomeicon.jpg';

const HomePage = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [zoomOut, setZoomOut] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setZoomOut(true), 400);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.includes('@gmail.com') || password.length < 8) {
      alert('Enter correct email and password');
      return;
    }
    if (isAdmin) {
      navigate('/admin/dashboard');
    } else {
      navigate('/student/dashboard');

    }
  };

  return (
    <div className="home-main-container">
      <div className="icon-title-container">
        <div className="logo-with-name">
          <img
            src={homeIcon}
            alt="ZenLeave Icon"
            className={`zen-icon-main ${zoomOut ? 'zoom-out' : ''}`}
          />
          <h2 className="zenleave-name">ZenLeave</h2>
        </div>

        {!showLogin && (
          <div className="intro-content">
            <h1 className="main-title">Leave Management System</h1>
            <p className="main-subtitle">
              Apply. Approve. Manage Leaves with Ease.
            </p>
            <button className="main-get-started" onClick={() => setShowLogin(true)}>
              Get Started
            </button>
          </div>
        )}
      </div>

      {showLogin && (
        <form className="login-form" onSubmit={handleLogin}>
          <h3>{isAdmin ? 'Admin' : 'Student'} Login</h3>
          <input
            type="email"
            placeholder={isAdmin ? 'Admin Email' : 'Student Email'}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password (min 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
          <p className="switch-role" onClick={() => setIsAdmin(!isAdmin)}>
            Switch to {isAdmin ? 'Student' : 'Admin'} Login
          </p>
        </form>
      )}
    </div>
  );
};

export default HomePage;





















