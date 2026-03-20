import React from 'react';

function ErrorMessage({ message }) {
  return (
    <div className="error-message">
      <p>⚠️ {message}. Please try again.</p>
    </div>
  );
}

export default ErrorMessage;