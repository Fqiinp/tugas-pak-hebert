import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/client';

const AVATARS = ['🦁', '🐼', '🐰', '🐯', '🦊', '🐨', '🐶', '🐱', '🐸', '🐧', '🦄', '🐻'];

export default function KidsAuthPortal({
  initialTab = 'login',
  studentUser,
  adminUser,
  onStudentLoginSuccess,
  onAdminLoginSuccess
}) {
  const navigate = useNavigate();
  const [tab, setTab] = useState(initialTab); // 'login' | 'register'

  // Login state
  const [loginId, setLoginId] = useState('1');
  const [loginPassword, setLoginPassword] = useState('1234');

  // Register state
  const [regName, setRegName] = useState('');
  const [regAbsen, setRegAbsen] = useState('');
  const [regAvatar, setRegAvatar] = useState('🦁');
  const [regPassword, setRegPassword] = useState('1234');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setTab(initialTab);
    setError('');
  }, [initialTab]);

  useEffect(() => {
    if (studentUser) {
      navigate('/dashboard', { replace: true });
    } else if (adminUser) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [studentUser, adminUser, navigate]);

  // Shortcut keyboard tersembunyi khusus guru/admin: Ctrl + Shift + L
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        navigate('/admin/login');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.loginUnified({
        identifier: loginId,
        password: loginPassword
      });
      if (res.role === 'admin') {
        onAdminLoginSuccess(res.user);
        navigate('/admin/dashboard');
      } else {
        onStudentLoginSuccess(res.user);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.registerStudent({
        name: regName,
        absen: regAbsen,
        avatar: regAvatar,
        password: regPassword || '1234'
      });
      onStudentLoginSuccess(res.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="kids-auth-page">
      <div className="kids-auth-shell">
        {/* Panel Kiri: Sambutan Kartun Kiko si Burung Hantu (100% Fokus Siswa, Tanpa Tautan Guru) */}
        <div className="kids-auth-welcome">
          <div className="kids-brand" style={{ marginBottom: '18px' }}>
            <div className="mascot-logo">🦉</div>
            <div>
              <div className="brand-title">
                MONSAKUN <span className="kids-badge">KIDS</span>
              </div>
              <div className="brand-sub">Petualangan Soal Cerita SD</div>
            </div>
          </div>

          <div className="kiko-welcome-card">
            <span className="kw-owl">🦉</span>
            <div>
              <strong>Halo Adik Hebat!</strong>
              <p>
                Aku Kiko! Yuk masuk atau daftar dulu supaya bintang dan lencana prestasimu tersimpan di peta petualangan!
              </p>
            </div>
          </div>

          <div className="welcome-islands-list">
            <div className="wi-item p-mint">
              <span className="wi-ico">🏝️</span>
              <div>
                <strong>Pulau Tambah &amp; Kurang</strong>
                <span>10 tantangan cerita apel, balon, dan kue</span>
              </div>
            </div>

            <div className="wi-item p-sky">
              <span className="wi-ico">🌳</span>
              <div>
                <strong>Hutan Kali &amp; Bagi</strong>
                <span>10 tantangan berbagi donat, jeruk, dan stiker</span>
              </div>
            </div>

            <div className="wi-item p-berry">
              <span className="wi-ico">🏰</span>
              <div>
                <strong>Istana Campuran</strong>
                <span>10 tantangan seru dengan banyak cara benar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Panel Kanan: Kartu Masuk / Daftar Akun Siswa */}
        <div className="kids-card-box kids-auth-card">
          <div className="mode-switch-pills">
            <button
              type="button"
              className={tab === 'login' ? 'active' : ''}
              onClick={() => { setTab('login'); setError(''); }}
            >
              🔑 Masuk Akun
            </button>
            <button
              type="button"
              className={tab === 'register' ? 'active' : ''}
              onClick={() => { setTab('register'); setError(''); }}
            >
              ✨ Daftar Baru
            </button>
          </div>

          {error && <div className="toon-alert-err">{error}</div>}

          {tab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="toon-form">
              <div className="auth-form-title">
                <h2>🎈 Ayo Masuk &amp; Bermain!</h2>
                <p>Masukkan nomor absen dan kata sandi (PIN) milikmu.</p>
              </div>

              <label>
                <span>Nomor Absen</span>
                <input
                  type="text"
                  placeholder="Contoh: 1"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  required
                />
              </label>

              <label>
                <span>Kata Sandi / PIN</span>
                <input
                  type="password"
                  placeholder="Contoh: 1234"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                />
              </label>

              <button type="submit" className="btn-toon btn-green btn-block" disabled={loading}>
                {loading ? 'Sebentar ya...' : '🚀 Masuk ke Petualangan!'}
              </button>

              <div className="kids-demo-box">
                Akun contoh siswa: Nomor Absen <strong>1</strong> &bull; PIN <strong>1234</strong>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="toon-form">
              <div className="auth-form-title">
                <h2>🌟 Buat Akun Petualang Baru</h2>
                <p>Pilih karakter hewan lucumu dan isi namamu ya!</p>
              </div>

              <label>
                <span>Pilih Karakter Lucumu:</span>
                <div className="avatar-picker">
                  {AVATARS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      className={`avatar-choice ${regAvatar === av ? 'selected' : ''}`}
                      onClick={() => setRegAvatar(av)}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </label>

              <label>
                <span>Nama Panggilan / Lengkap</span>
                <input
                  type="text"
                  placeholder="Contoh: Bima Sakti"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  required
                />
              </label>

              <div className="form-row-2">
                <label>
                  <span>Nomor Absen</span>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    placeholder="Contoh: 11"
                    value={regAbsen}
                    onChange={(e) => setRegAbsen(e.target.value)}
                    required
                  />
                </label>

                <label>
                  <span>Buat PIN / Sandi</span>
                  <input
                    type="text"
                    placeholder="Contoh: 1234"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    required
                  />
                </label>
              </div>

              <button type="submit" className="btn-toon btn-yellow btn-block" disabled={loading}>
                {loading ? 'Mendaftarkan...' : '🎉 Daftar & Mulai Main!'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
