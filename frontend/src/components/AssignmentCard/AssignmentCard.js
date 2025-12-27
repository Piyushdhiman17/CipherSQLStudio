import React from 'react';
import './AssignmentCard.scss';

const AssignmentCard = ({ assignment, onClick }) => {
  const getDifficultyClass = (difficulty) => {
    return `assignment-card__difficulty--${difficulty.toLowerCase()}`;
  };

  return (
    <div className="assignment-card" onClick={onClick}>
      <div className="assignment-card__header">
        <h3 className="assignment-card__title">{assignment.title}</h3>
        <span className={`assignment-card__difficulty ${getDifficultyClass(assignment.difficulty)}`}>
          {assignment.difficulty}
        </span>
      </div>
      <p className="assignment-card__description">{assignment.description}</p>
      <button className="assignment-card__btn">
        Start Assignment
        <span className="assignment-card__arrow">→</span>
      </button>
    </div>
  );
};

export default AssignmentCard;
