import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { internshipAPI, submissionAPI } from '../services/api';
import './CompanyDashboard.css';

export default function CompanyDashboard() {
  const navigate = useNavigate();
  const [internships, setInternships] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('internships');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [internshipsRes, submissionsRes] = await Promise.all([
        internshipAPI.getCompanyInternships(),
        submissionAPI.getCompanySubmissions(),
      ]);

      setInternships(internshipsRes.data.internships);
      setSubmissions(submissionsRes.data.submissions);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (submissionId) => {
    try {
      await submissionAPI.approveSubmission(submissionId);
      alert('Submission approved!');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to approve');
    }
  };

  const handlePayReward = async (submissionId) => {
    try {
      await submissionAPI.payReward(submissionId);
      alert('Reward paid successfully!');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to pay reward');
    }
  };

  if (loading) return <div className="dashboard-container">Loading...</div>;

  const stats = {
    totalInternships: internships.length,
    totalApplications: internships.reduce((sum, i) => sum + i.applicants.length, 0),
    totalSubmissions: submissions.length,
    totalApplications: submissions.length,
  };

  return (
    <div className="company-dashboard">
      <div className="dashboard-header">
        <h1>Company Dashboard</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="dashboard-container">
        <div className="stats-section">
          <div className="stat-card">
            <h3>{stats.totalInternships}</h3>
            <p>Active Internships</p>
          </div>
          <div className="stat-card">
            <h3>{stats.totalApplications}</h3>
            <p>Total Applicants</p>
          </div>
          <div className="stat-card">
            <h3>{stats.totalSubmissions}</h3>
            <p>Submissions Received</p>
          </div>
        </div>

        <div className="action-buttons">
          <Link to="/post-internship" className="btn btn-primary">
            + Post New Internship
          </Link>
        </div>

        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'internships' ? 'active' : ''}`}
            onClick={() => setActiveTab('internships')}
          >
            Posted Internships
          </button>
          <button
            className={`tab-btn ${activeTab === 'submissions' ? 'active' : ''}`}
            onClick={() => setActiveTab('submissions')}
          >
            Submissions
          </button>
        </div>

        {activeTab === 'internships' && (
          <div className="internships-section">
            <h2>Your Posted Internships</h2>
            {internships.length === 0 ? (
              <p>No internships posted yet</p>
            ) : (
              internships.map((internship) => (
                <div key={internship._id} className="internship-item">
                  <div className="internship-info">
                    <h3>{internship.title}</h3>
                    <p>{internship.description}</p>
                    <div className="internship-details">
                      <span className="stipend">₹{internship.stipend.toLocaleString()}/month</span>
                      {internship.csrSupported && <span className="csr-tag">CSR Supported</span>}
                      <span className="applicants">Applicants: {internship.applicants.length}</span>
                    </div>
                  </div>

                  {internship.applicants.length > 0 && (
                    <div className="applicants-list">
                      <h4>Applicants:</h4>
                      <ul>
                        {internship.applicants.map((student) => (
                          <li key={student._id}>
                            {student.name} - {student.email}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="submissions-section">
            <h2>Submissions to Review</h2>
            {submissions.length === 0 ? (
              <p>No submissions yet</p>
            ) : (
              <div className="submissions-list">
                {submissions.map((submission) => (
                  <div key={submission._id} className="submission-item">
                    <div className="submission-header">
                      <h3>{submission.internshipId?.title}</h3>
                      <span className={`status ${submission.status.toLowerCase()}`}>
                        {submission.status}
                      </span>
                    </div>

                    <p>
                      <strong>Student:</strong> {submission.studentId?.name} ({submission.studentId?.email})
                    </p>
                    <p>
                      <strong>Submission Link:</strong>{' '}
                      <a href={submission.submissionLink} target="_blank" rel="noopener noreferrer">
                        {submission.submissionLink}
                      </a>
                    </p>
                    <p>
                      <strong>Reward Amount:</strong> ₹{submission.rewardAmount?.toLocaleString()}
                    </p>
                    <p>
                      <strong>Paid:</strong> {submission.rewardPaid ? '✓ Yes' : '✗ Pending'}
                    </p>

                    <div className="action-buttons">
                      {submission.status === 'Pending' && (
                        <button
                          className="btn btn-approve"
                          onClick={() => handleApprove(submission._id)}
                        >
                          Approve
                        </button>
                      )}
                      {submission.status === 'Approved' && !submission.rewardPaid && (
                        <button
                          className="btn btn-pay"
                          onClick={() => handlePayReward(submission._id)}
                        >
                          Pay Reward
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
