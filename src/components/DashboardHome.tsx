import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import PatientDashboard from './PatientDashboard';
import AdminDashboard from './AdminDashboard';

export default function DashboardHome() {
  const { user, logout } = useAuth();

  if (!user) return null;

  if (user.role === 'patient') {
    return <PatientDashboard />;
  }

  return <AdminDashboard role={user.role} onSignOut={logout} />;
}
