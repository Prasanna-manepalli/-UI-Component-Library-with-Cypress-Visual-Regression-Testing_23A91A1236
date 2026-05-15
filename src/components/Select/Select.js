import React from 'react';
import './Select.css';

const Select = ({ disabled = false, children, ...props }) => {
  return (
    <select
      className="select"
      disabled={disabled}
      {...props}
    >
      {children}
    </select>
  );
};

export default Select;
