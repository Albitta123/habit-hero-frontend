// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Check if user is authenticated by checking if a token exists in localStorage
  const isAuthenticated = !!localStorage.getItem('token');

  // If authenticated, render child routes/components
  // Otherwise, redirect to login page
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
