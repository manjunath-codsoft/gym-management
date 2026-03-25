import React, { useEffect, useState } from 'react';
import { dashboardAPI, subscriptionAPI, announcementAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import './Dashboard.css';

const StatCard = ({ icon, label, value, color, sub }) => (
  <div className="stat-card" style={{ '--card-color': color }}>
    <div className="stat-icon">{icon}</div>
    <div className="stat-info">
      <div className="stat-value">{value ?? '—'}</div>
      <div className="stat-label">{label}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  </div>
);

export default function Dashboard() {
  const { user, isAdmin, isTrainer } = useAuth();
  const [stats, setStats] = useState(null);
  const [expiring, setExpiring] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (isAdmin() || isTrainer()) {
          const [s, e, a] = await Promise.all([
            dashboardAPI.getStats(),
            subscriptionAPI.getExpiring(7),
            announcementAPI.getActive(),
          ]);
          setStats(s.data);
          setExpiring(e.data);
          setAnnouncements(a.data);
        } else {
          const a = await announcementAPI.getActive();
          setAnnouncements(a.data);
        }
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  const revenueData = stats ? [
    { name: 'Revenue', monthly: Number(stats.monthlyRevenue), yearly: Number(stats.yearlyRevenue) / 12 }
  ] : [];

  if (loading) return <div className="loading-spinner" />;

  return (
    <div className="dashboard">
      <div className="page-header mb-6">
        <h1 className="page-title">DASHBOARD</h1>
        <p className="page-subtitle">Welcome back, {user?.firstName}! Here's what's happening.</p>
      </div>

      {(isAdmin() || isTrainer()) && stats && (
        <>
          <div className="stats-grid">
            <StatCard icon="👥" label="Total Members" value={stats.totalMembers} color="var(--blue)" />
            <StatCard icon="✅" label="Active Members" value={stats.activeMembers} color="var(--green)" />
            <StatCard icon="💳" label="Active Subscriptions" value={stats.activeSubscriptions} color="var(--accent)" />
            <StatCard icon="📅" label="Today's Attendance" value={stats.todayAttendance} color="var(--purple)" />
            <StatCard icon="💰" label="Monthly Revenue" value={`₹${Number(stats.monthlyRevenue).toLocaleString()}`} color="var(--yellow)" />
            <StatCard icon="🏋️" label="Trainers" value={stats.totalTrainers} color="var(--accent)" />
            <StatCard icon="⚠️" label="Expiring Soon" value={stats.expiringSubscriptions} color="var(--red)" sub="in 7 days" />
            <StatCard icon="📈" label="Yearly Revenue" value={`₹${Number(stats.yearlyRevenue).toLocaleString()}`} color="var(--green)" />
          </div>

          {expiring.length > 0 && (
            <div className="card mt-4 mb-4">
              <h3 className="section-title">⚠️ Expiring Subscriptions (Next 7 Days)</h3>
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Member</th><th>Plan</th><th>Expires</th><th>Status</th></tr></thead>
                  <tbody>
                    {expiring.slice(0, 5).map(s => (
                      <tr key={s.id}>
                        <td>{s.member?.firstName} {s.member?.lastName}</td>
                        <td>{s.plan?.name}</td>
                        <td>{s.endDate}</td>
                        <td><span className="badge badge-yellow">Expiring</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {announcements.length > 0 && (
        <div className="card">
          <h3 className="section-title">📢 Announcements</h3>
          <div className="announcements-list">
            {announcements.map(a => (
              <div key={a.id} className="announcement-item">
                <div className="announcement-title">{a.title}</div>
                <div className="announcement-content">{a.content}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isAdmin() && !isTrainer() && announcements.length === 0 && (
        <div className="card welcome-card">
          <h2 className="welcome-title">💪 Welcome to GymPro!</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Use the sidebar to view your diet plans, workout routines, and attendance.</p>
        </div>
      )}
    </div>
  );
}
