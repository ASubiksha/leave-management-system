import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Leave Management System</div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/apply-leave">Apply Leave</Link></li>
        <li><Link to="/leave-status">Leave Status</Link></li>
        {/* ✅ Dashboard link removed as per your request */}
      </ul>
    </nav>
  );
};

export default Navbar;








