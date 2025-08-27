import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const user = localStorage.getItem('user');
  
  if (!user) {
    // Store the attempted URL to redirect back after login
    localStorage.setItem('redirectAfterLogin', location.pathname);
    // Redirect to login page if not authenticated
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute; 