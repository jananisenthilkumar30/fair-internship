import React, { useState, useEffect } from 'react';
import { internshipAPI, submissionAPI } from '../services/api';
import InternshipCard from '../components/InternshipCard';
import './StudentDashboard.css';

export default function StudentDashboard() {
  const [internships, setInternships] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('available');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [internshipsRes, submissionsRes] = await Promise.all([
        internshipAPI.getAllInternships(),
        submissionAPI.getStudentSubmissions(),
      ]);

      setInternships(internshipsRes.data.internships);
      setSubmissions(submissionsRes.data.submissions);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (internshipId) => {
    try {
      await internshipAPI.applyInternship(internshipId);
      alert('Application submitted successfully!');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to apply');
    }
  };

  if (loading) return <div className="dashboard-container">Loading...</div>;

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'available' ? 'active' : ''}`}
          onClick={() => setActiveTab('available')}
        >
          Available Internships
        </button>
        <button
          className={`tab-btn ${activeTab === 'submissions' ? 'active' : ''}`}
          onClick={() => setActiveTab('submissions')}
        >
          My Submissions ({submissions.length})
        </button>
      </div>

      <div className="dashboard-container">
        {activeTab === 'available' && (
          <div className="internships-section">
            <h2>Browse Internships</h2>
            {internships.length === 0 ? (
              <p>No internships available</p>
            ) : (
              internships.map((internship) => (
                <InternshipCard
                  key={internship._id}
                  internship={internship}
                  onApply={handleApply}
                />
              ))
            )}
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="submissions-section">
            <h2>Your Submissions</h2>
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
                      <strong>Submission Link:</strong> <a href={submission.submissionLink} target="_blank" rel="noopener noreferrer">{submission.submissionLink}</a>
                    </p>
                    <p>
                      <strong>Reward Amount:</strong> ₹{submission.rewardAmount?.toLocaleString()}
                    </p>
                    <p>
                      <strong>Paid:</strong> {submission.rewardPaid ? '✓ Yes' : '✗ Pending'}
                    </p>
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
