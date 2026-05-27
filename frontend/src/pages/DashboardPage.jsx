import React from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="page-wrapper">
      <div className="card dashboard-card">
        <div className="logo-mark" style={{ marginBottom: '1rem' }}>⬡</div>
        <h1 className="card-title">Dashboard</h1>
        <p className="card-subtitle" style={{ marginBottom: '1.5rem' }}>
          You're logged in successfully
        </p>
        <div className="user-info">
          <div className="user-avatar">{user.name?.charAt(0).toUpperCase() || '?'}</div>
          <div>
            <p className="user-name">{user.name}</p>
            <p className="user-email">{user.email}</p>
          </div>
        </div>
        <button className="submit-btn logout-btn" onClick={handleLogout}>
          Sign out
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;
