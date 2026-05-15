import React from 'react';
import './Button.css';

const Button = ({ variant = 'primary', disabled = false, children, ...props }) => {
  return (
    <button
      className={`button button-${variant}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
