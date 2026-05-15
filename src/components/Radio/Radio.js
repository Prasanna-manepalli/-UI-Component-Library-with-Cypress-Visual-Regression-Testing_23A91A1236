import React from 'react';
import './Radio.css';

const Radio = ({ disabled = false, label, ...props }) => {
  return (
    <div className="radio-wrapper">
      <input
        type="radio"
        className="radio"
        disabled={disabled}
        {...props}
      />
      {label && <label className="radio-label">{label}</label>}
    </div>
  );
};

export default Radio;
