import React from 'react';
import './HintModal.scss';

const HintModal = ({ hint, loading, onClose }) => {
  return (
    <div className="hint-modal">
      <div className="hint-modal__overlay" onClick={onClose}></div>
      <div className="hint-modal__content">
        <div className="hint-modal__header">
          <h3 className="hint-modal__title">💡 Hint</h3>
          <button className="hint-modal__close" onClick={onClose}>×</button>
        </div>
        <div className="hint-modal__body">
          {loading ? (
            <div className="hint-modal__loading">
              <div className="hint-modal__spinner"></div>
              <p>Generating hint...</p>
            </div>
          ) : (
            <p className="hint-modal__hint">{hint}</p>
          )}
        </div>
        <div className="hint-modal__footer">
          <button className="hint-modal__btn" onClick={onClose}>
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};

export default HintModal;
