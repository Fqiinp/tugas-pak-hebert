import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';

export default function DashboardAdmin({ onRefreshQuestions }) {
  const [stats, setStats] = useState(null);
  const [ranking, setRanking] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const [st, lb] = await Promise.all([api.getStats(), api.getLeaderboard()]);
    setStats(st);
    setRanking(lb);
  }

  async function handleResetDemo() {
    if (!window.confirm('Kembalikan seluruh bank soal (30 soal) dan data awal siswa?')) return;
    await api.resetDemo();
    await onRefreshQuestions();
    await loadData();
  }

  function exportCsv() {
    const header = 'Peringkat,Nama Siswa,Absen,Soal Selesai,Total Soal,Akurasi (%),Skor\n';
    const rows = ranking
      .map((s) => `${s.rank},"${s.name}",${s.absen},${s.solvedCount},${s.totalQuestions},${s.accuracy},${s.score}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rekap-nilai-monsakun-kids.csv';
    a.click();
  }

  return (
    <div className="kids-rank-page">
      <div className="rank-header">
        <div>
          <h2>🏠 Dashboard Admin</h2>
          <p>Ringkasan pengelolaan soal cerita MONSAKUN Kids, data siswa, dan capaian bintang.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn-toon btn-sky" onClick={exportCsv}>
            📥 Unduh Nilai CSV
          </button>
          <button className="btn-toon btn-coral" onClick={handleResetDemo}>
            🔄 Reset Data Awal
          </button>
        </div>
      </div>

      {stats && (
        <div className="profile-metrics-row" style={{ marginBottom: '22px' }}>
          <div className="metric-box m-sky">
            <span>Total Bank Soal</span>
            <strong>{stats.totalQuestions} Soal</strong>
            <small>L1: {stats.levelCounts.level1} | L2: {stats.levelCounts.level2} | L3: {stats.levelCounts.level3}</small>
          </div>
          <div className="metric-box m-mint">
            <span>Soal Multi-Jawaban</span>
            <strong>{stats.multiAnswerCount} Soal</strong>
            <small>&gt; 1 cara susunan benar</small>
          </div>
          <div className="metric-box m-yellow">
            <span>Total Siswa</span>
            <strong>{stats.totalStudents} Anak</strong>
            <small>Rata-rata {stats.avgScore} poin</small>
          </div>
          <div className="metric-box m-pink">
            <span>Ketepatan Rata-rata</span>
            <strong>{stats.avgAccuracy}%</strong>
            <small>{stats.cloudStatus?.provider}</small>
          </div>
        </div>
      )}

      <div className="admin-shortcuts-grid">
        <Link to="/admin/soal" className="admin-shortcut-card p-sky" style={{ textDecoration: 'none' }}>
          <span className="as-icon">📚</span>
          <div>
            <strong>Kelola Soal</strong>
            <p>Tambah soal cerita baru, atur multi-jawaban benar, atau hapus soal.</p>
          </div>
        </Link>

        <Link to="/admin/siswa" className="admin-shortcut-card p-mint" style={{ textDecoration: 'none' }}>
          <span className="as-icon">🎒</span>
          <div>
            <strong>Kelola Siswa</strong>
            <p>Tambah akun siswa, ubah nama/absen, atau reset progres nilai siswa.</p>
          </div>
        </Link>

        <Link to="/admin/statistik" className="admin-shortcut-card p-berry" style={{ textDecoration: 'none' }}>
          <span className="as-icon">📊</span>
          <div>
            <strong>Statistik</strong>
            <p>Lihat grafik ketuntasan tiap level dan analisis diagnosis jawaban siswa.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
