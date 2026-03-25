import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import './Layout.css';

const NAV_ITEMS = [
  { to: '/dashboard', icon: '⚡', label: 'Dashboard', roles: ['ADMIN','TRAINER','MEMBER'] },
  { to: '/members', icon: '👥', label: 'Members', roles: ['ADMIN','TRAINER'] },
  { to: '/trainers', icon: '🏋️', label: 'Trainers', roles: ['ADMIN'] },
  { to: '/subscriptions', icon: '💳', label: 'Subscriptions', roles: ['ADMIN'] },
  { to: '/plans', icon: '📋', label: 'Plans', roles: ['ADMIN'] },
  { to: '/diet-plans', icon: '🥗', label: 'Diet Plans', roles: ['ADMIN','TRAINER','MEMBER'] },
  { to: '/workout-routines', icon: '💪', label: 'Workouts', roles: ['ADMIN','TRAINER','MEMBER'] },
  { to: '/attendance', icon: '📅', label: 'Attendance', roles: ['ADMIN','TRAINER','MEMBER'] },
  { to: '/announcements', icon: '📢', label: 'Announcements', roles: ['ADMIN','TRAINER','MEMBER'] },
];

export default function Layout() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const allowed = NAV_ITEMS.filter(item => item.roles.includes(user?.role));

  return (
    <div className={`layout ${collapsed ? 'collapsed' : ''}`}>
      <aside className="sidebar">
        <div className="sidebar-header">
          {!collapsed && (
            <div className="brand">
              <span className="brand-icon">🔥</span>
              <span className="brand-name">GYMPRO</span>
            </div>
          )}
          <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? '→' : '←'}
          </button>
        </div>

        <nav className="sidebar-nav">
          {allowed.map(item => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">{item.icon}</span>
              {!collapsed && <span className="nav-label">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">👤</span>
            {!collapsed && <span className="nav-label">Profile</span>}
          </NavLink>
          <button className="nav-item logout-btn" onClick={handleLogout}>
            <span className="nav-icon">🚪</span>
            {!collapsed && <span className="nav-label">Logout</span>}
          </button>
        </div>
      </aside>

      <main className="main-content">
        <div className="topbar">
          <div className="topbar-left">
            {/* breadcrumb or title could go here */}
          </div>
          <div className="topbar-right">
            <div className="user-badge">
              <div className="user-avatar">{user?.firstName?.[0]}{user?.lastName?.[0]}</div>
              <div className="user-info">
                <span className="user-name">{user?.firstName} {user?.lastName}</span>
                <span className="user-role">{user?.role}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
