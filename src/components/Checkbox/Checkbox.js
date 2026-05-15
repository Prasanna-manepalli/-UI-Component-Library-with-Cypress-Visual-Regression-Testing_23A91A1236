import React from 'react';
import './Checkbox.css';

const Checkbox = ({ disabled = false, label, ...props }) => {
  return (
    <div className="checkbox-wrapper">
      <input
        type="checkbox"
        className="checkbox"
        disabled={disabled}
        {...props}
      />
      {label && <label className="checkbox-label">{label}</label>}
    </div>
  );
};

export default Checkbox;
