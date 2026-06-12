import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleLogin = () => {
    navigate('/student-login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          💼 Fair Internship
        </Link>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          {token ? (
            <>
              <span className="user-info">{user.name || user.companyName}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/student-login">Student Login</Link>
              <Link to="/company-login">Company Login</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
