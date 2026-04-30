import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, MapPin, History, LogOut
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user ? user.split('@')[0].slice(0, 2).toUpperCase() : 'U';

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">✈️</div>
        <span className="sidebar-logo-text">Smart Tourism</span>
      </div>

      <nav className="sidebar-nav">
        <p className="sidebar-section-title">Menu</p>

        <NavLink
          to="/dashboard"
          id="nav-dashboard"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <LayoutDashboard size={18} className="link-icon" />
          Dashboard
        </NavLink>

        <NavLink
          to="/plan"
          id="nav-plan"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <MapPin size={18} className="link-icon" />
          Plan a Trip
        </NavLink>

        <NavLink
          to="/history"
          id="nav-history"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <History size={18} className="link-icon" />
          Trip History
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{initials}</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-email">{user || 'User'}</div>
          </div>
        </div>
        <button id="btn-logout" className="logout-btn" onClick={handleLogout}>
          <LogOut size={15} /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
