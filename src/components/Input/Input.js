import React from 'react';
import './Input.css';

const Input = ({ type = 'text', disabled = false, error = false, ...props }) => {
  return (
    <div className="input-wrapper">
      <input
        type={type}
        className={`input input-${type} ${error ? 'input-error' : ''}`}
        disabled={disabled}
        {...props}
      />
    </div>
  );
};

export default Input;
