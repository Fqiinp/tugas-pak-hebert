import React, { useState, useEffect } from 'react';
import { api } from '../../api/client';

export default function StatistikAdmin() {
  const [stats, setStats] = useState(null);
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    setLoading(true);
    try {
      const [st, lb] = await Promise.all([api.getStats(), api.getLeaderboard()]);
      setStats(st);
      setRanking(lb);
    } finally {
      setLoading(false);
    }
  }

  if (loading || !stats) {
    return <div className="toon-loading">📊 Memuat grafik statistik...</div>;
  }

  const diag = stats.diagnosisCounts || {};

  return (
    <div className="kids-rank-page">
      <div className="rank-header">
        <div>
          <h2>📊 Statistik Pembelajaran MONSAKUN Kids</h2>
          <p>Analisis ketuntasan setiap level, akurasi siswa, dan pola diagnosis penyusunan cerita.</p>
        </div>
        <button className="btn-toon btn-sky" onClick={loadStats}>
          🔄 Segarkan Statistik
        </button>
      </div>

      <div className="profile-metrics-row" style={{ marginBottom: '22px' }}>
        <div className="metric-box m-sky">
          <span>Total Soal Tersedia</span>
          <strong>{stats.totalQuestions} Soal</strong>
        </div>
        <div className="metric-box m-mint">
          <span>Ketepatan Jawaban</span>
          <strong>{stats.avgAccuracy}%</strong>
        </div>
        <div className="metric-box m-yellow">
          <span>Rata-rata Skor Siswa</span>
          <strong>{stats.avgScore} Poin</strong>
        </div>
        <div className="metric-box m-pink">
          <span>Total Percobaan Baru</span>
          <strong>{stats.totalSubmissions} Kali</strong>
        </div>
      </div>

      <div className="profile-columns">
        <div className="kids-card-box">
          <h3>🗺️ Ketuntasan Siswa per Level</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '8px' }}>
            {stats.levelCompletion.map((item) => (
              <div key={item.level}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, marginBottom: '6px' }}>
                  <span>{item.label} ({item.questionCount} soal)</span>
                  <span style={{ color: '#0284c7' }}>{item.completionPercent}%</span>
                </div>
                <div className="stat-bar-track">
                  <div
                    className={`stat-bar-fill fill-lvl-${item.level}`}
                    style={{ width: `${item.completionPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="kids-card-box">
          <h3>🔍 Analisis Diagnosis Jawaban Siswa</h3>
          <p className="mini-tip">
            Menunjukkan hasil evaluasi otomatis saat siswa menekan tombol "Cek Jawabanku":
          </p>
          <div className="toon-badges-list">
            <div className="toon-badge-item unlocked">
              <span className="tb-icon">✅</span>
              <div className="tb-info">
                <strong>Susunan Tepat (Benar)</strong>
                <span>Siswa menyusun 3 kartu dengan struktur &amp; logika benar</span>
              </div>
              <span className="tb-status">{diag.SUCCESS || 0}x</span>
            </div>

            <div className="toon-badge-item">
              <span className="tb-icon">🔄</span>
              <div className="tb-info">
                <strong>Urutan Terbalik (Langkah 1 &amp; 2)</strong>
                <span>Kartu benar namun posisi awal dan kejadian tertukar</span>
              </div>
              <span className="tb-status">{diag.ORDER_SWAP || 0}x</span>
            </div>

            <div className="toon-badge-item">
              <span className="tb-icon">❓</span>
              <div className="tb-info">
                <strong>Slot 3 Bukan Kalimat Tanya</strong>
                <span>Siswa belum meletakkan kartu pertanyaan di kotak ke-3</span>
              </div>
              <span className="tb-status">{diag.STRUCTURE_SLOT3 || 0}x</span>
            </div>

            <div className="toon-badge-item">
              <span className="tb-icon">🧩</span>
              <div className="tb-info">
                <strong>Kartu Pengecoh Terpilih</strong>
                <span>Angka atau cerita kartu tidak cocok dengan hitungan</span>
              </div>
              <span className="tb-status">{diag.SEMANTIC_MISMATCH || 0}x</span>
            </div>
          </div>
        </div>
      </div>

      <div className="kids-card-box" style={{ marginTop: '18px' }}>
        <h3>🏅 5 Siswa dengan Capaian Tertinggi</h3>
        <div className="rank-list-card">
          <table className="kids-table">
            <thead>
              <tr>
                <th>Peringkat</th>
                <th>Nama Siswa</th>
                <th>Soal Tuntas</th>
                <th>Akurasi</th>
                <th>Total Poin</th>
              </tr>
            </thead>
            <tbody>
              {ranking.slice(0, 5).map((s) => (
                <tr key={s.id}>
                  <td><strong>#{s.rank}</strong></td>
                  <td>{s.avatar || '🦁'} <strong>{s.name}</strong></td>
                  <td>{s.solvedCount} / {s.totalQuestions} soal</td>
                  <td>{s.accuracy}%</td>
                  <td><strong className="pts-text">⭐ {s.score}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
