import React, { useState } from 'react';
import './SubmissionForm.css';

export default function SubmissionForm({ onSubmit, loading }) {
  const [submissionLink, setSubmissionLink] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submissionLink.trim()) {
      onSubmit(submissionLink);
      setSubmissionLink('');
    }
  };

  return (
    <form className="submission-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="submissionLink">Submission Link</label>
        <input
          type="text"
          id="submissionLink"
          placeholder="e.g., https://github.com/user/project"
          value={submissionLink}
          onChange={(e) => setSubmissionLink(e.target.value)}
          required
        />
      </div>
      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? 'Submitting...' : 'Submit Task'}
      </button>
    </form>
  );
}
