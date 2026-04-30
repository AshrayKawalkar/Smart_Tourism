import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = ({ children }) => (
  <div className="app-layout">
    <Sidebar />
    <div style={{ flex: 1 }}>
      <Navbar />
      <main className="main-content">{children}</main>
    </div>
  </div>
);

export default Layout;
