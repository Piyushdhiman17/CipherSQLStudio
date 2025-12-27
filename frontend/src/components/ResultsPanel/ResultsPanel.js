import React from 'react';
import './ResultsPanel.scss';

const ResultsPanel = ({ results, error, executing }) => {
  if (executing) {
    return (
      <div className="results-panel">
        <h3 className="results-panel__heading">Query Results</h3>
        <div className="results-panel__loading">
          <div className="results-panel__spinner"></div>
          <p>Executing query...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-panel">
        <h3 className="results-panel__heading">Query Results</h3>
        <div className="results-panel__error">
          <span className="results-panel__error-icon">⚠️</span>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="results-panel">
        <h3 className="results-panel__heading">Query Results</h3>
        <div className="results-panel__empty">
          <p>Execute a query to see results</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel">
      <div className="results-panel__header">
        <h3 className="results-panel__heading">Query Results</h3>
        <div className="results-panel__meta">
          <span className="results-panel__count">
            {results.rowCount} {results.rowCount === 1 ? 'row' : 'rows'}
          </span>
          <span className="results-panel__time">
            {results.executionTime}ms
          </span>
        </div>
      </div>

      {results.rows.length === 0 ? (
        <div className="results-panel__empty">
          <p>Query returned no rows</p>
        </div>
      ) : (
        <div className="results-panel__table-wrapper">
          <table className="results-panel__table">
            <thead>
              <tr>
                {results.fields.map((field, index) => (
                  <th key={index}>{field.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {results.fields.map((field, colIndex) => (
                    <td key={colIndex}>
                      {row[field.name] !== null && row[field.name] !== undefined 
                        ? String(row[field.name]) 
                        : 'NULL'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ResultsPanel;
