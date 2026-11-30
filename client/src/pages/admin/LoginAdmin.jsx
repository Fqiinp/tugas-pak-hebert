import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../../api/client';

export default function LoginAdmin({ adminUser, onLoginSuccess }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState('guru');
  const [password, setPassword] = useState('guru123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (adminUser) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [adminUser, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.loginAdmin({ username, password });
      onLoginSuccess(res.user);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="kids-auth-page">
      <div className="kids-card-box" style={{ maxWidth: '440px', width: '100%' }}>
        <div className="login-card-header">
          <span className="big-emoji-badge">👩‍🏫</span>
          <div>
            <h2>Login Guru / Admin</h2>
            <p>Masuk untuk mengelola soal cerita, siswa, dan statistik.</p>
          </div>
        </div>

        {error && <div className="toon-alert-err">{error}</div>}

        <form onSubmit={handleSubmit} className="toon-form">
          <label>
            <span>Username Guru</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <div className="kids-demo-box">
            Akun Demo Guru: <strong>guru</strong> &bull; Password <strong>guru123</strong>
          </div>

          <button type="submit" className="btn-toon btn-green btn-block" disabled={loading}>
            {loading ? 'Memeriksa...' : 'Masuk ke Dashboard Admin →'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '8px' }}>
          <Link to="/" className="btn-back-chooser" style={{ textDecoration: 'none' }}>
            ← Kembali ke Halaman Masuk Siswa
          </Link>
        </div>
      </div>
    </div>
  );
}
