import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoadingSpinner from '../common/LoadingSpinner';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user, loading } = useSelector(state => state.auth);
  const location = useLocation();

  // Debug logs
  console.log('ProtectedRoute Debug:', {
    isAuthenticated,
    user,
    loading,
    allowedRoles,
    currentPath: location.pathname
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    console.log('❌ Non authentifié, redirection vers /login');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Vérifier les rôles si spécifiés
  if (allowedRoles.length > 0 && user && !allowedRoles.includes(user.role)) {
    console.log('❌ Rôle non autorisé:', user.role, 'Autorisés:', allowedRoles);
    return <Navigate to="/" replace />;
  }

  console.log('✅ Accès autorisé');
  return children;
};

export default ProtectedRoute; 