import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import StudentRegister from './pages/StudentRegister';
import StudentLogin from './pages/StudentLogin';
import StudentDashboard from './pages/StudentDashboard';
import CompanyRegister from './pages/CompanyRegister';
import CompanyLogin from './pages/CompanyLogin';
import CompanyDashboard from './pages/CompanyDashboard';
import PostInternship from './pages/PostInternship';


function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Check role-based access
  if (children.type.name === 'StudentDashboard' && user.role !== 'student') {
    return <Navigate to="/" replace />;
  }

  if (
    (children.type.name === 'CompanyDashboard' || children.type.name === 'PostInternship') &&
    user.role !== 'company'
  ) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student-register" element={<StudentRegister />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/company-register" element={<CompanyRegister />} />
        <Route path="/company-login" element={<CompanyLogin />} />
        <Route
          path="/company-dashboard"
          element={
            <ProtectedRoute>
              <CompanyDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/post-internship"
          element={
            <ProtectedRoute>
              <PostInternship />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
