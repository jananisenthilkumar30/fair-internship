import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { internshipAPI } from '../services/api';
import './PostInternship.css';

export default function PostInternship() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    stipend: '',
    taskDescription: '',
    csrSupported: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await internshipAPI.createInternship({
        ...formData,
        stipend: parseInt(formData.stipend),
      });
      alert('Internship posted successfully!');
      navigate('/company-dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post internship');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-internship">
      <div className="page-header">
        <h1>Post New Internship</h1>
      </div>

      <div className="form-container">
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Internship Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g., Full Stack Developer Intern"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Describe the internship role and responsibilities"
              rows="4"
            />
          </div>

          <div className="form-group">
            <label htmlFor="stipend">Monthly Stipend (₹) *</label>
            <input
              type="number"
              id="stipend"
              name="stipend"
              value={formData.stipend}
              onChange={handleChange}
              required
              min="1"
              placeholder="e.g., 5000"
            />
            <small>This is mandatory and will be paid to the selected candidate</small>
          </div>

          <div className="form-group">
            <label htmlFor="taskDescription">Task Description *</label>
            <textarea
              id="taskDescription"
              name="taskDescription"
              value={formData.taskDescription}
              onChange={handleChange}
              required
              placeholder="Describe the task/assignment to be completed"
              rows="4"
            />
          </div>

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                name="csrSupported"
                checked={formData.csrSupported}
                onChange={handleChange}
              />
              This internship is CSR-supported
            </label>
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Posting...' : 'Post Internship'}
          </button>
        </form>
      </div>
    </div>
  );
}
