import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  studentRegister: (data) => api.post('/auth/student/register', data),
  studentLogin: (data) => api.post('/auth/student/login', data),
  companyRegister: (data) => api.post('/auth/company/register', data),
  companyLogin: (data) => api.post('/auth/company/login', data),
};

// Internship API
export const internshipAPI = {
  getAllInternships: () => api.get('/internship/all'),
  createInternship: (data) => api.post('/internship/create', data),
  getCompanyInternships: () => api.get('/internship/company'),
  applyInternship: (id) => api.post(`/internship/apply/${id}`),
};

// Submission API
export const submissionAPI = {
  createSubmission: (internshipId, data) =>
    api.post(`/submission/${internshipId}`, data),
  getStudentSubmissions: () => api.get('/submission/student/all'),
  approveSubmission: (id) => api.put(`/submission/approve/${id}`),
  payReward: (id) => api.put(`/submission/pay/${id}`),
  getCompanySubmissions: () => api.get('/submission/company/all'),
};

export default api;
