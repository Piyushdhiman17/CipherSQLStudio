import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { assignmentAPI } from '../../services/api';
import AssignmentCard from '../../components/AssignmentCard/AssignmentCard';
import Loader from '../../components/Loader/Loader';
import './AssignmentList.scss';

const AssignmentList = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const response = await assignmentAPI.getAll();
      setAssignments(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load assignments. Please try again later.');
      console.error('Error fetching assignments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignmentClick = (id) => {
    navigate(`/assignment/${id}`);
  };

  const filteredAssignments = filter === 'All' 
    ? assignments 
    : assignments.filter(a => a.difficulty === filter);

  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  if (loading) return <Loader />;

  return (
    <div className="assignment-list">
      <div className="assignment-list__container">
        <header className="assignment-list__header">
          <h1 className="assignment-list__title">SQL Assignments</h1>
          <p className="assignment-list__subtitle">
            Practice SQL queries and improve your database skills
          </p>
        </header>

        <div className="assignment-list__filters">
          {difficulties.map(diff => (
            <button
              key={diff}
              className={`assignment-list__filter-btn ${filter === diff ? 'assignment-list__filter-btn--active' : ''}`}
              onClick={() => setFilter(diff)}
            >
              {diff}
            </button>
          ))}
        </div>

        {error && (
          <div className="assignment-list__error">
            <p>{error}</p>
            <button onClick={fetchAssignments} className="assignment-list__retry-btn">
              Retry
            </button>
          </div>
        )}

        <div className="assignment-list__grid">
          {filteredAssignments.length === 0 ? (
            <div className="assignment-list__empty">
              <p>No assignments found for {filter} difficulty.</p>
            </div>
          ) : (
            filteredAssignments.map(assignment => (
              <AssignmentCard
                key={assignment._id}
                assignment={assignment}
                onClick={() => handleAssignmentClick(assignment._id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AssignmentList;
