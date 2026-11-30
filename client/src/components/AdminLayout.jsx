import React from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';

export default function AdminLayout({ adminUser, onLogout }) {
  return (
    <div className="admin-shell">
      <header className="kids-navbar admin-nav-border">
        <div className="kids-navbar-inner">
          <Link to="/admin/dashboard" className="kids-brand" style={{ textDecoration: 'none' }}>
            <div className="mascot-logo admin-logo">👩‍🏫</div>
            <div>
              <div className="brand-title">
                MONSAKUN <span className="kids-badge admin-badge">ADMIN</span>
              </div>
              <div className="brand-sub">Panel Pengelolaan Guru</div>
            </div>
          </Link>

          <nav className="kids-nav-tabs">
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) => `kids-tab tab-play ${isActive ? 'active' : ''}`}
            >
              🏠 Dashboard Admin
            </NavLink>

            <NavLink
              to="/admin/soal"
              className={({ isActive }) => `kids-tab tab-profile ${isActive ? 'active' : ''}`}
            >
              📚 Kelola Soal
            </NavLink>

            <NavLink
              to="/admin/siswa"
              className={({ isActive }) => `kids-tab tab-rank ${isActive ? 'active' : ''}`}
            >
              🎒 Kelola Siswa
            </NavLink>

            <NavLink
              to="/admin/statistik"
              className={({ isActive }) => `kids-tab tab-stats ${isActive ? 'active' : ''}`}
            >
              📊 Statistik
            </NavLink>
          </nav>

          <div className="kids-nav-right">
            <div className="player-pill">
              <span className="player-avatar">{adminUser?.avatar || '👩‍🏫'}</span>
              <div className="player-meta">
                <strong>{adminUser?.name || 'Admin'}</strong>
                <span>Guru &amp; Admin</span>
              </div>
              <button className="btn-exit-mini" onClick={onLogout}>
                Keluar
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="kids-main">
        <Outlet />
      </main>
    </div>
  );
}
