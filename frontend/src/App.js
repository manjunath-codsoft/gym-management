import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';
import LoginPage from './pages/auth/LoginPage';
import Dashboard from './pages/dashboard/Dashboard';
import MembersPage from './pages/members/MembersPage';
import TrainersPage from './pages/trainers/TrainersPage';
import SubscriptionsPage from './pages/subscriptions/SubscriptionsPage';
import PlansPage from './pages/subscriptions/PlansPage';
import DietPlansPage from './pages/diet/DietPlansPage';
import WorkoutPage from './pages/workout/WorkoutPage';
import AttendancePage from './pages/attendance/AttendancePage';
import AnnouncementsPage from './pages/announcements/AnnouncementsPage';
import ProfilePage from './pages/profile/ProfilePage';

function PrivateRoute({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-spinner" />;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" />;
  return children;
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/members" element={<PrivateRoute roles={['ADMIN','TRAINER']}><MembersPage /></PrivateRoute>} />
        <Route path="/trainers" element={<PrivateRoute roles={['ADMIN']}><TrainersPage /></PrivateRoute>} />
        <Route path="/subscriptions" element={<PrivateRoute roles={['ADMIN']}><SubscriptionsPage /></PrivateRoute>} />
        <Route path="/plans" element={<PrivateRoute roles={['ADMIN']}><PlansPage /></PrivateRoute>} />
        <Route path="/diet-plans" element={<DietPlansPage />} />
        <Route path="/workout-routines" element={<WorkoutPage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/announcements" element={<AnnouncementsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster position="top-right" toastOptions={{
          style: { background: '#1a1a27', color: '#f1f5f9', border: '1px solid rgba(255,255,255,0.07)' },
          success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }} />
      </AuthProvider>
    </BrowserRouter>
  );
}
