import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Fair Internship Portal</h1>
        <p>CSR-Funded, Task-Based Internship Opportunities</p>
        <p className="subtitle">Ensuring transparent, fair, and paid internship experiences</p>

        <div className="features">
          <div className="feature">
            <h3>✓ No Unpaid Internships</h3>
            <p>Every internship comes with guaranteed stipend</p>
          </div>
          <div className="feature">
            <h3>✓ Task-Based Selection</h3>
            <p>Evaluated on skills, not interviews</p>
          </div>
          <div className="feature">
            <h3>✓ CSR Supported</h3>
            <p>Corporate Social Responsibility backed opportunities</p>
          </div>
          <div className="feature">
            <h3>✓ Fair Rewards</h3>
            <p>Transparent tracking and timely payments</p>
          </div>
        </div>

        <div className="cta-buttons">
          <Link to="/student-login" className="btn btn-primary">
            Student Login
          </Link>
          <Link to="/company-login" className="btn btn-secondary">
            Company Login
          </Link>
        </div>
      </div>

      <div className="info-section">
        <div className="info-card">
          <h2>For Students</h2>
          <p>Browse paid internship opportunities, submit your task-based assignments, and track your rewards.</p>
          <Link to="/student-register" className="btn-link">
            Create Student Account →
          </Link>
        </div>

        <div className="info-card">
          <h2>For Companies</h2>
          <p>Post internship opportunities with guaranteed stipends, review student submissions, and process payments.</p>
          <Link to="/company-register" className="btn-link">
            Create Company Account →
          </Link>
        </div>
      </div>
    </div>
  );
}
