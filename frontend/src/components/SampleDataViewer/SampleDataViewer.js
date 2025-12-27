import React from 'react';
import './SampleDataViewer.scss';

const SampleDataViewer = ({ tableName, schema, sampleData }) => {
  return (
    <div className="sample-data-viewer">
      <h2 className="sample-data-viewer__heading">Sample Data</h2>
      
      <div className="sample-data-viewer__table-info">
        <h3 className="sample-data-viewer__table-name">Table: {tableName}</h3>
        
        <div className="sample-data-viewer__schema">
          <h4>Schema:</h4>
          <div className="sample-data-viewer__schema-list">
            {Object.entries(schema).map(([column, type]) => (
              <div key={column} className="sample-data-viewer__schema-item">
                <span className="sample-data-viewer__column">{column}</span>
                <span className="sample-data-viewer__type">{type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sample-data-viewer__data">
        <h4>Sample Rows:</h4>
        <div className="sample-data-viewer__table-wrapper">
          <table className="sample-data-viewer__table">
            <thead>
              <tr>
                {Object.keys(schema).map(column => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sampleData.slice(0, 5).map((row, index) => (
                <tr key={index}>
                  {Object.keys(schema).map(column => (
                    <td key={column}>{row[column]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {sampleData.length > 5 && (
          <p className="sample-data-viewer__more">
            ... and {sampleData.length - 5} more rows
          </p>
        )}
      </div>
    </div>
  );
};

export default SampleDataViewer;
