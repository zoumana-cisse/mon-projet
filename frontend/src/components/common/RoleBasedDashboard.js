import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

// Dashboards spécifiques
import AdminDashboard from '../dashboards/AdminDashboard';
import SellerDashboard from '../dashboards/SellerDashboard';
import BuyerDashboard from '../dashboards/BuyerDashboard';

const RoleBasedDashboard = () => {
  const { user, isAuthenticated } = useSelector(state => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  switch (user?.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'seller':
      return <SellerDashboard />;
    case 'user':
    default:
      return <BuyerDashboard />;
  }
};

export default RoleBasedDashboard;