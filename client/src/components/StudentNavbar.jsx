import React from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function StudentNavbar({ studentUser, onLogout }) {
  return (
    <header className="kids-navbar">
      <div className="kids-navbar-inner">
        <Link to="/dashboard" className="kids-brand" style={{ textDecoration: 'none' }}>
          <div className="mascot-logo">🦉</div>
          <div>
            <div className="brand-title">
              MONSAKUN <span className="kids-badge">KIDS</span>
            </div>
            <div className="brand-sub">Petualangan Soal Cerita SD</div>
          </div>
        </Link>

        <nav className="kids-nav-tabs">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `kids-tab tab-play ${isActive ? 'active' : ''}`}
          >
            🎮 Dashboard Siswa
          </NavLink>

          <NavLink
            to="/ranking"
            className={({ isActive }) => `kids-tab tab-rank ${isActive ? 'active' : ''}`}
          >
            🏆 Ranking
          </NavLink>
        </nav>

        {studentUser && (
          <div className="kids-nav-right">
            <div className="player-pill">
              <Link to="/dashboard" className="player-profile-btn" style={{ textDecoration: 'none' }}>
                <span className="player-avatar">{studentUser.avatar || '🦁'}</span>
                <div className="player-meta">
                  <strong>{studentUser.name}</strong>
                  <span>⭐ {studentUser.score || 0} Poin</span>
                </div>
              </Link>
              <button className="btn-exit-mini" onClick={onLogout}>
                Keluar
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
