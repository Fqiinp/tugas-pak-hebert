import React, { useState, useEffect } from 'react';
import { api } from '../../api/client';

const AVATARS = ['🦁', '🐼', '🐰', '🐯', '🦊', '🐨', '🐶', '🐱', '🐸', '🐧', '🦄', '🐻'];

export default function KelolaSiswa() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  const [name, setName] = useState('');
  const [absen, setAbsen] = useState(11);
  const [avatar, setAvatar] = useState('🦁');
  const [password, setPassword] = useState('1234');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    setLoading(true);
    try {
      const list = await api.getStudents();
      setStudents(list);
      setAbsen(list.length + 1);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddStudent(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.createStudent({ name, absen, avatar, password });
      setName('');
      setShowAdd(false);
      await loadStudents();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleResetProgress(stu) {
    if (!window.confirm(`Reset skor dan progres soal milik ${stu.name} menjadi 0?`)) return;
    await api.updateStudent(stu.id, { resetProgress: true });
    await loadStudents();
  }

  async function handleDeleteStudent(stu) {
    if (!window.confirm(`Hapus akun siswa ${stu.name}?`)) return;
    await api.deleteStudent(stu.id);
    await loadStudents();
  }

  return (
    <div className="kids-rank-page">
      <div className="rank-header">
        <div>
          <h2>🎒 Kelola Siswa</h2>
          <p>Tambah akun siswa baru, pantau progres soal, atau reset nilai siswa.</p>
        </div>
        <button className="btn-toon btn-green" onClick={() => setShowAdd((p) => !p)}>
          {showAdd ? '✕ Tutup Form' : '➕ Tambah Siswa'}
        </button>
      </div>

      {showAdd && (
        <form className="toon-form-box" onSubmit={handleAddStudent}>
          <h4>Daftarkan Siswa Baru</h4>
          <div className="form-row-4">
            <label>
              <span>Nama Siswa</span>
              <input
                type="text"
                placeholder="Contoh: Bima Sakti"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label>
              <span>Nomor Absen</span>
              <input
                type="number"
                min="1"
                max="60"
                value={absen}
                onChange={(e) => setAbsen(e.target.value)}
                required
              />
            </label>
            <label>
              <span>PIN / Sandi</span>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            <label>
              <span>Avatar Karakter</span>
              <select value={avatar} onChange={(e) => setAvatar(e.target.value)}>
                {AVATARS.map((av) => (
                  <option key={av} value={av}>{av} Karakter {av}</option>
                ))}
              </select>
            </label>
          </div>
          <button type="submit" className="btn-toon btn-green" disabled={saving}>
            {saving ? 'Menyimpan...' : '💾 Simpan Data Siswa'}
          </button>
        </form>
      )}

      {loading ? (
        <div className="toon-loading">Memuat daftar siswa...</div>
      ) : (
        <div className="rank-list-card">
          <table className="kids-table">
            <thead>
              <tr>
                <th>Absen</th>
                <th>Nama Siswa</th>
                <th>Soal Selesai</th>
                <th>Akurasi</th>
                <th>Skor</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {students.map((stu) => (
                <tr key={stu.id}>
                  <td><strong>No. {stu.absen}</strong></td>
                  <td>
                    <span className="table-av">{stu.avatar || '🦁'}</span>
                    <strong>{stu.name}</strong>
                  </td>
                  <td>{stu.solvedCount} / {stu.totalQuestions} soal</td>
                  <td>{stu.accuracy}%</td>
                  <td><strong className="pts-text">⭐ {stu.score}</strong></td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn-clear-all" onClick={() => handleResetProgress(stu)}>
                        Reset Nilai
                      </button>
                      <button className="btn-del-mini" onClick={() => handleDeleteStudent(stu)}>
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
