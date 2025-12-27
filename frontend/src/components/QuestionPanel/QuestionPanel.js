import React from 'react';
import './QuestionPanel.scss';

const QuestionPanel = ({ assignment }) => {
  return (
    <div className="question-panel">
      <h2 className="question-panel__heading">Assignment Question</h2>
      <div className="question-panel__content">
        <p className="question-panel__question">{assignment.question}</p>
      </div>
      
      {assignment.hints && assignment.hints.length > 0 && (
        <div className="question-panel__hints">
          <h3>Hints:</h3>
          <ul>
            {assignment.hints.map((hint, index) => (
              <li key={index}>{hint}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default QuestionPanel;
