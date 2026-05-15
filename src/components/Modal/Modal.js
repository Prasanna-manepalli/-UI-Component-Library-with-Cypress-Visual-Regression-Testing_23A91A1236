import React, { useState } from 'react';
import './Modal.css';

const Modal = ({ children, title }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <>
      <button
        className="modal-trigger-button"
        onClick={openModal}
        data-testid="open-modal-button"
      >
        Open Modal
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-container" data-testid="modal-container" onClick={e => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h2 className="modal-title">{title || 'Modal Title'}</h2>
                <button
                  className="modal-close-btn"
                  onClick={closeModal}
                  data-testid="modal-close-button"
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                {children}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Modal;
