import React from 'react';
import './Card.css';

const Card = ({ title, description, image, children, actions }) => {
  return (
    <div className="card">
      {image && <div className="card-image" style={{ backgroundImage: `url(${image})` }}></div>}
      <div className="card-content">
        {title && <h3 className="card-title">{title}</h3>}
        {description && <p className="card-description">{description}</p>}
        {children}
      </div>
      {actions && <div className="card-actions">{actions}</div>}
    </div>
  );
};

export default Card;
