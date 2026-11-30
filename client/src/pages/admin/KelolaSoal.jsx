import React, { useState } from 'react';
import { api } from '../../api/client';

export default function KelolaSoal({ questions, onRefreshQuestions }) {
  const [filterLevel, setFilterLevel] = useState('ALL');
  const [showForm, setShowForm] = useState(false);

  const [level, setLevel] = useState(1);
  const [topic, setTopic] = useState('Penjumlahan');
  const [theme, setTheme] = useState('');
  const [emoji, setEmoji] = useState('🌟');
  const [expression, setExpression] = useState('');
  const [goalPrompt, setGoalPrompt] = useState('');
  const [hint, setHint] = useState('');
  const [cardInputs, setCardInputs] = useState(['', '', '', '', '']);
  const [combo1, setCombo1] = useState(['c1', 'c2', 'c3']);
  const [enableCombo2, setEnableCombo2] = useState(false);
  const [combo2, setCombo2] = useState(['c2', 'c1', 'c3']);
  const [saving, setSaving] = useState(false);

  async function handleCreateQuestion(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const cards = cardInputs
        .map((txt, idx) => ({ id: `c${idx + 1}`, text: txt.trim() }))
        .filter((c) => c.text.length > 0);

      if (cards.length < 3) {
        alert('Minimal isi 3 kartu kalimat!');
        setSaving(false);
        return;
      }

      const validCombinations = [combo1];
      if (enableCombo2) {
        validCombinations.push(combo2);
      }

      await api.createQuestion({
        level: Number(level),
        topic,
        theme,
        emoji,
        expression,
        goalPrompt,
        hint,
        cards,
        validCombinations
      });

      setShowForm(false);
      setTheme('');
      setExpression('');
      setGoalPrompt('');
      setHint('');
      setCardInputs(['', '', '', '', '']);
      await onRefreshQuestions();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm(`Yakin ingin menghapus soal ${id}?`)) return;
    await api.deleteQuestion(id);
    await onRefreshQuestions();
  }

  const displayedQuestions =
    filterLevel === 'ALL'
      ? questions
      : questions.filter((q) => Number(q.level) === Number(filterLevel));

  return (
    <div className="kids-rank-page">
      <div className="rank-header">
        <div>
          <h2>📚 Kelola Soal</h2>
          <p>Atur bank soal cerita MONSAKUN bertingkat dan tentukan variasi jawaban benar.</p>
        </div>
        <button className="btn-toon btn-green" onClick={() => setShowForm((p) => !p)}>
          {showForm ? '✕ Tutup Form' : '➕ Tambah Soal Baru'}
        </button>
      </div>

      <div className="filter-row" style={{ marginBottom: '16px' }}>
        {['ALL', 1, 2, 3].map((lvl) => (
          <button
            key={lvl}
            className={filterLevel === lvl ? 'active' : ''}
            onClick={() => setFilterLevel(lvl)}
          >
            {lvl === 'ALL' ? `Semua Level (${questions.length})` : `Level ${lvl}`}
          </button>
        ))}
      </div>

      {showForm && (
        <form className="toon-form-box" onSubmit={handleCreateQuestion}>
          <h4>Buat Soal Cerita Baru</h4>
          <div className="form-row-3">
            <label>
              <span>Level</span>
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value={1}>Level 1 (Tambah &amp; Kurang)</option>
                <option value={2}>Level 2 (Kali &amp; Bagi)</option>
                <option value={3}>Level 3 (Campuran)</option>
              </select>
            </label>
            <label>
              <span>Hitungan Matematika</span>
              <input
                type="text"
                placeholder="Contoh: 5 + 4 = 9"
                value={expression}
                onChange={(e) => setExpression(e.target.value)}
                required
              />
            </label>
            <label>
              <span>Judul Tema &amp; Ikon</span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <input
                  type="text"
                  style={{ width: '56px', textAlign: 'center' }}
                  value={emoji}
                  onChange={(e) => setEmoji(e.target.value)}
                />
                <input
                  type="text"
                  style={{ flex: 1 }}
                  placeholder="Contoh: Koleksi Bola"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  required
                />
              </div>
            </label>
          </div>

          <label>
            <span>Petunjuk Soal untuk Siswa</span>
            <input
              type="text"
              placeholder="Susun 3 kartu cerita untuk hitungan 5 + 4 = 9!"
              value={goalPrompt}
              onChange={(e) => setGoalPrompt(e.target.value)}
              required
            />
          </label>

          <div>
            <strong>Kartu Kalimat (c1 sampai c5):</strong>
            {cardInputs.map((val, idx) => (
              <div key={idx} className="card-line">
                <span className="cid-pill">c{idx + 1}</span>
                <input
                  type="text"
                  placeholder={
                    idx === 2
                      ? 'Kartu pertanyaan: Berapa jumlah seluruh...?'
                      : idx >= 3
                      ? 'Kartu tambahan / pengecoh (opsional)'
                      : `Kalimat kartu c${idx + 1}`
                  }
                  value={val}
                  onChange={(e) => {
                    const next = [...cardInputs];
                    next[idx] = e.target.value;
                    setCardInputs(next);
                  }}
                  required={idx < 3}
                />
              </div>
            ))}
          </div>

          <div className="combo-grid">
            <div>
              <strong>Jawaban Benar #1 (Kotak 1 &rarr; 2 &rarr; 3):</strong>
              <div className="combo-picks">
                {[0, 1, 2].map((sIdx) => (
                  <select
                    key={sIdx}
                    value={combo1[sIdx]}
                    onChange={(e) => {
                      const next = [...combo1];
                      next[sIdx] = e.target.value;
                      setCombo1(next);
                    }}
                  >
                    {['c1', 'c2', 'c3', 'c4', 'c5'].map((cid) => (
                      <option key={cid} value={cid}>{cid}</option>
                    ))}
                  </select>
                ))}
              </div>
            </div>

            <div>
              <label style={{ flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  checked={enableCombo2}
                  onChange={(e) => setEnableCombo2(e.target.checked)}
                />
                <span>Tambah Jawaban Benar #2 (Multi-Jawaban)</span>
              </label>
              {enableCombo2 && (
                <div className="combo-picks">
                  {[0, 1, 2].map((sIdx) => (
                    <select
                      key={sIdx}
                      value={combo2[sIdx]}
                      onChange={(e) => {
                        const next = [...combo2];
                        next[sIdx] = e.target.value;
                        setCombo2(next);
                      }}
                    >
                      {['c1', 'c2', 'c3', 'c4', 'c5'].map((cid) => (
                        <option key={cid} value={cid}>{cid}</option>
                      ))}
                    </select>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button type="submit" className="btn-toon btn-green" disabled={saving}>
            {saving ? 'Menyimpan...' : '💾 Simpan Soal ke Database'}
          </button>
        </form>
      )}

      <div className="rank-list-card">
        <table className="kids-table">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Level</th>
              <th>Tema &amp; Hitungan</th>
              <th>Variasi Jawaban</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {displayedQuestions.map((q) => (
              <tr key={q.id}>
                <td><strong>{q.id}</strong></td>
                <td>Level {q.level}</td>
                <td>
                  <div>{q.emoji || '🌟'} <strong>{q.theme}</strong></div>
                  <span className="math-mini">{q.expression}</span>
                </td>
                <td>
                  <span className="valid-pill">{q.validCombinations.length} cara benar</span>
                </td>
                <td>
                  <button className="btn-del-mini" onClick={() => handleDelete(q.id)}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
