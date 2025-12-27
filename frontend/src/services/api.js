import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Assignments API
export const assignmentAPI = {
  getAll: () => api.get('/assignments'),
  getById: (id) => api.get(`/assignments/${id}`),
  create: (data) => api.post('/assignments', data),
};

// Query API
export const queryAPI = {
  execute: (query, assignmentId) => api.post('/query/execute', { query, assignmentId }),
  getHistory: (assignmentId) => api.get(`/query/history/${assignmentId}`),
};

// Hints API
export const hintAPI = {
  getHint: (assignmentId, userQuery) => api.post('/hints', { assignmentId, userQuery }),
};

export default api;
