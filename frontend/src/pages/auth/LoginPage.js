import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import './LoginPage.css';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.login(form);
      login(res.data, res.data.token);
      toast.success(`Welcome back, ${res.data.firstName}!`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    const creds = {
      admin: { email: 'manju123@gmail.com', password: 'Manju@123' },
      trainer: { email: 'trainer@gym.com', password: 'trainer123' },
      member: { email: 'member@gym.com', password: 'member123' },
    };
    setForm(creds[role]);
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="bg-orb orb1" />
        <div className="bg-orb orb2" />
      </div>

      <div className="login-card">
        <div className="login-brand">
          <span className="login-brand-icon">🔥</span>
          <h1 className="login-brand-name">GYMPRO</h1>
          <p className="login-tagline">Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="your@email.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>

        <div className="demo-section">
          <p className="demo-label">Demo Accounts</p>
          <div className="demo-btns">
            <button className="demo-btn" onClick={() => fillDemo('admin')}>Admin</button>
            <button className="demo-btn" onClick={() => fillDemo('trainer')}>Trainer</button>
            <button className="demo-btn" onClick={() => fillDemo('member')}>Member</button>
          </div>
        </div>
      </div>
    </div>
  );
}
