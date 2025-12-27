import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { assignmentAPI, queryAPI, hintAPI } from '../../services/api';
import QuestionPanel from '../../components/QuestionPanel/QuestionPanel';
import SampleDataViewer from '../../components/SampleDataViewer/SampleDataViewer';
import ResultsPanel from '../../components/ResultsPanel/ResultsPanel';
import HintModal from '../../components/HintModal/HintModal';
import Loader from '../../components/Loader/Loader';
import './AssignmentAttempt.scss';

const AssignmentAttempt = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [assignment, setAssignment] = useState(null);
  const [query, setQuery] = useState('-- Write your SQL query here\nSELECT * FROM ');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [executing, setExecuting] = useState(false);
  const [error, setError] = useState(null);
  const [showHintModal, setShowHintModal] = useState(false);
  const [hint, setHint] = useState('');
  const [loadingHint, setLoadingHint] = useState(false);
  const [activePanel, setActivePanel] = useState('question'); // For mobile view

  useEffect(() => {
    fetchAssignment();
  }, [id]);

  const fetchAssignment = async () => {
    try {
      setLoading(true);
      const response = await assignmentAPI.getById(id);
      setAssignment(response.data.data);
      setQuery(`-- Write your SQL query here\nSELECT * FROM ${response.data.data.tableName}`);
      setError(null);
    } catch (err) {
      setError('Failed to load assignment');
      console.error('Error fetching assignment:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteQuery = async () => {
    if (!query.trim()) {
      setError('Please enter a query');
      return;
    }

    try {
      setExecuting(true);
      setError(null);
      const response = await queryAPI.execute(query, id);
      setResults(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Query execution failed');
      setResults(null);
    } finally {
      setExecuting(false);
    }
  };

  const handleGetHint = async () => {
    try {
      setLoadingHint(true);
      setShowHintModal(true);
      const response = await hintAPI.getHint(id, query);
      setHint(response.data.data.hint);
    } catch (err) {
      setHint('Failed to generate hint. Please try again.');
      console.error('Error getting hint:', err);
    } finally {
      setLoadingHint(false);
    }
  };

  const editorOptions = {
    minimap: { enabled: false },
    fontSize: 14,
    lineNumbers: 'on',
    roundedSelection: false,
    scrollBeyondLastLine: false,
    automaticLayout: true,
    tabSize: 2,
  };

  if (loading) return <Loader />;

  if (!assignment) {
    return (
      <div className="assignment-attempt__error">
        <h2>Assignment not found</h2>
        <button onClick={() => navigate('/')}>Back to Assignments</button>
      </div>
    );
  }

  return (
    <div className="assignment-attempt">
      <div className="assignment-attempt__header">
        <button className="assignment-attempt__back-btn" onClick={() => navigate('/')}>
          ← Back
        </button>
        <h1 className="assignment-attempt__title">{assignment.title}</h1>
        <span className={`assignment-attempt__difficulty assignment-attempt__difficulty--${assignment.difficulty.toLowerCase()}`}>
          {assignment.difficulty}
        </span>
      </div>

      {/* Mobile Panel Tabs */}
      <div className="assignment-attempt__mobile-tabs">
        <button 
          className={`assignment-attempt__tab ${activePanel === 'question' ? 'assignment-attempt__tab--active' : ''}`}
          onClick={() => setActivePanel('question')}
        >
          Question
        </button>
        <button 
          className={`assignment-attempt__tab ${activePanel === 'data' ? 'assignment-attempt__tab--active' : ''}`}
          onClick={() => setActivePanel('data')}
        >
          Sample Data
        </button>
        <button 
          className={`assignment-attempt__tab ${activePanel === 'editor' ? 'assignment-attempt__tab--active' : ''}`}
          onClick={() => setActivePanel('editor')}
        >
          Editor
        </button>
      </div>

      <div className="assignment-attempt__layout">
        {/* Left Panel */}
        <div className={`assignment-attempt__left ${activePanel === 'question' || activePanel === 'data' ? 'assignment-attempt__left--visible' : ''}`}>
          <div className={`assignment-attempt__panel ${activePanel === 'question' ? 'assignment-attempt__panel--visible' : ''}`}>
            <QuestionPanel assignment={assignment} />
          </div>
          <div className={`assignment-attempt__panel ${activePanel === 'data' ? 'assignment-attempt__panel--visible' : ''}`}>
            <SampleDataViewer 
              tableName={assignment.tableName}
              schema={assignment.tableSchema}
              sampleData={assignment.sampleData}
            />
          </div>
        </div>

        {/* Right Panel */}
        <div className={`assignment-attempt__right ${activePanel === 'editor' ? 'assignment-attempt__right--visible' : ''}`}>
          <div className="assignment-attempt__editor-section">
            <div className="assignment-attempt__editor-header">
              <h3>SQL Editor</h3>
              <div className="assignment-attempt__actions">
                <button 
                  className="assignment-attempt__hint-btn"
                  onClick={handleGetHint}
                  disabled={loadingHint}
                >
                  💡 Get Hint
                </button>
                <button 
                  className="assignment-attempt__execute-btn"
                  onClick={handleExecuteQuery}
                  disabled={executing}
                >
                  {executing ? 'Executing...' : '▶ Execute'}
                </button>
              </div>
            </div>
            
            <div className="assignment-attempt__editor">
              <Editor
                height="300px"
                defaultLanguage="sql"
                value={query}
                onChange={(value) => setQuery(value || '')}
                theme="vs-dark"
                options={editorOptions}
              />
            </div>
          </div>

          <div className="assignment-attempt__results-section">
            <ResultsPanel 
              results={results}
              error={error}
              executing={executing}
            />
          </div>
        </div>
      </div>

      {showHintModal && (
        <HintModal
          hint={hint}
          loading={loadingHint}
          onClose={() => setShowHintModal(false)}
        />
      )}
    </div>
  );
};

export default AssignmentAttempt;
