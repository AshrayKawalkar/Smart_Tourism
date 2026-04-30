import React from 'react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/plan':      'Plan a Trip',
  '/history':   'Trip History',
};

const Navbar = () => {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || 'Smart Tourism';

  return (
    <header className="navbar">
      <span className="navbar-title">{title}</span>
      <div className="navbar-right">
        <span className="navbar-badge">✨ AI Powered</span>
      </div>
    </header>
  );
};

export default Navbar;
