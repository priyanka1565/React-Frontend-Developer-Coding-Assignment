import React from 'react';
import './Loader.css';

export const Loader: React.FC = () => {
  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="loader"></div>
      <p className="loader-text">Loading users...</p>
    </div>
  );
};
