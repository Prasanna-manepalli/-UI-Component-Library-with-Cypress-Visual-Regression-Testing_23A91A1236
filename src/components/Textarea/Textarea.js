import React from 'react';
import './Textarea.css';

const Textarea = ({ disabled = false, ...props }) => {
  return (
    <textarea
      className="textarea"
      disabled={disabled}
      {...props}
    />
  );
};

export default Textarea;
