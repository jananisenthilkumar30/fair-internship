import React from 'react';
import './InternshipCard.css';

export default function InternshipCard({ internship, onApply }) {
  const { _id, title, description, stipend, csrSupported, taskDescription, companyId } =
    internship;
  const company = companyId;

  return (
    <div className="internship-card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        {csrSupported && <span className="csr-badge">CSR Supported ✓</span>}
      </div>

      <div className="card-company">
        <strong>{company?.companyName}</strong>
        {company?.isStartup && <span className="startup-tag">Startup</span>}
      </div>

      <p className="card-description">{description}</p>

      <div className="stipend-section">
        <p className="stipend-label">Monthly Stipend</p>
        <p className="stipend-amount">₹{stipend.toLocaleString()}</p>
      </div>

      <div className="task-section">
        <h4>Task Description</h4>
        <p>{taskDescription}</p>
      </div>

      <button className="apply-btn" onClick={() => onApply(_id)}>
        Apply Now
      </button>
    </div>
  );
}
