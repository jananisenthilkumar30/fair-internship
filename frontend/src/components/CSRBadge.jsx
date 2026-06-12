import React from 'react';
import './CSRBadge.css';

export default function CSRBadge({ csrSupported, isStartup }) {
  return (
    <div className="badge-container">
      {csrSupported && <span className="badge csr-green">✓ CSR Supported</span>}
      {isStartup && <span className="badge startup-orange">🚀 Startup</span>}
    </div>
  );
}
