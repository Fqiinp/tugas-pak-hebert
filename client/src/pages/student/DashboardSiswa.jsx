import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { api } from '../../api/client';

const ISLANDS = {
  1: { name: 'Pulau Tambah & Kurang', icon: '🏝️', colorClass: 'island-mint' },
  2: { name: 'Hutan Kali & Bagi', icon: '🌳', colorClass: 'island-sky' },
  3: { name: 'Istana Campuran', icon: '🏰', colorClass: 'island-berry' }
};

const DECK_COLORS = ['deck-sky', 'deck-mint', 'deck-amber', 'deck-berry', 'deck-violet', 'deck-coral'];
const AVATARS = ['🦁', '🐼', '🐰', '🐯', '🦊', '🐨', '🐶', '🐱', '🐸', '🐧', '🦄', '🐻'];

export default function DashboardSiswa({
  questions,
  studentUser,
  onStudentUpdate
}) {
  const [subView, setSubView] = useState('arena'); // 'arena' | 'profil'
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [slots, setSlots] = useState([null, null, null]);
  const [showHint, setShowHint] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [result, setResult] = useState(null);
  const [checking, setChecking] = useState(false);

  // State Edit Profil
  const [editName, setEditName] = useState(studentUser?.name || '');
  const [editAbsen, setEditAbsen] = useState(studentUser?.absen || 1);
  const [editAvatar, setEditAvatar] = useState(studentUser?.avatar || '🦁');
  const [editBio, setEditBio] = useState(studentUser?.bio || '');
  const [editPassword, setEditPassword] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [savedProfileMsg, setSavedProfileMsg] = useState('');

  useEffect(() => {
    if (studentUser) {
      setEditName(studentUser.name || '');
      setEditAbsen(studentUser.absen || 1);
      setEditAvatar(studentUser.avatar || '🦁');
      setEditBio(studentUser.bio || '');
    }
  }, [studentUser?.id]);

  const levelQuestions = questions.filter((q) => Number(q.level) === selectedLevel);
  const currentQuestion = levelQuestions[questionIndex] || levelQuestions[0];
  const solvedIds = studentUser?.solvedIds || [];

  const solvedPerLevel = {
    1: questions.filter((q) => Number(q.level) === 1 && solvedIds.includes(q.id)).length,
    2: questions.filter((q) => Number(q.level) === 2 && solvedIds.includes(q.id)).length,
    3: questions.filter((q) => Number(q.level) === 3 && solvedIds.includes(q.id)).length
  };

  useEffect(() => {
    setSlots([null, null, null]);
    setShowHint(false);
    setAttemptCount(0);
    setResult(null);
  }, [selectedLevel, questionIndex, currentQuestion?.id]);

  if (!studentUser) {
    return <Navigate to="/" replace />;
  }

  if (!currentQuestion) {
    return (
      <div className="kids-main">
        <div className="toon-loading">🦉 Kiko sedang menyiapkan kartu soal...</div>
      </div>
    );
  }

  function handleSelectCard(cardId) {
    const existingSlotIdx = slots.indexOf(cardId);
    if (existingSlotIdx !== -1) {
      const next = [...slots];
      next[existingSlotIdx] = null;
      setSlots(next);
      setResult(null);
      return;
    }

    const emptyIdx = slots.indexOf(null);
    if (emptyIdx !== -1) {
      const next = [...slots];
      next[emptyIdx] = cardId;
      setSlots(next);
      setResult(null);
    }
  }

  function handleClearSlot(slotIdx) {
    const next = [...slots];
    next[slotIdx] = null;
    setSlots(next);
    setResult(null);
  }

  function handleResetSlots() {
    setSlots([null, null, null]);
    setResult(null);
  }

  async function handleCheckAnswer() {
    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);
    setChecking(true);
    try {
      const response = await api.checkSubmission({
        questionId: currentQuestion.id,
        selectedCardIds: slots,
        studentId: studentUser.id,
        attemptCount: nextAttempt
      });
      setResult(response);
      if (response.student) {
        onStudentUpdate(response.student);
      }
    } catch (err) {
      setResult({ correct: false, feedback: err.message });
    } finally {
      setChecking(false);
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    setSavingProfile(true);
    setSavedProfileMsg('');
    try {
      const res = await api.updateStudentProfile(studentUser.id, {
        name: editName,
        absen: editAbsen,
        avatar: editAvatar,
        bio: editBio,
        password: editPassword || undefined
      });
      onStudentUpdate(res.user);
      setEditPassword('');
      setSavedProfileMsg('Profil berhasil disimpan! ✨');
      setTimeout(() => setSavedProfileMsg(''), 3000);
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingProfile(false);
    }
  }

  const slotHints = [
    { badge: '1️⃣ Awal Cerita', placeholder: 'Klik kartu cerita awal di bawah!' },
    { badge: '2️⃣ Kejadian', placeholder: 'Klik kartu kejadiannya!' },
    { badge: '3️⃣ Pertanyaan (?)', placeholder: 'Klik kartu pertanyaan (?)!' }
  ];

  const isCurrentSolved = solvedIds.includes(currentQuestion.id);

  const badges = [
    { icon: '🌱', title: 'Langkah Pertama', desc: 'Menyelesaikan minimal 1 soal cerita', unlocked: solvedIds.length >= 1 },
    { icon: '🏝️', title: 'Penjelajah Pulau Tambah & Kurang', desc: 'Menyelesaikan 5 soal di Level 1', unlocked: solvedPerLevel[1] >= 5 },
    { icon: '🌳', title: 'Jagoan Hutan Kali & Bagi', desc: 'Menyelesaikan 5 soal di Level 2', unlocked: solvedPerLevel[2] >= 5 },
    { icon: '🏰', title: 'Ksatria Istana Campuran', desc: 'Menyelesaikan 5 soal di Level 3', unlocked: solvedPerLevel[3] >= 5 },
    { icon: '👑', title: 'Juara Bintang MONSAKUN', desc: 'Menyelesaikan 20 soal atau lebih', unlocked: solvedIds.length >= 20 }
  ];

  return (
    <div className="kids-main">
      {/* Header Ringkasan Dashboard Siswa */}
      <div className="student-dash-header">
        <div className="sdh-left">
          <div className="sdh-avatar">{studentUser.avatar || '🦁'}</div>
          <div>
            <span className="role-tag-toon">Dashboard Siswa &bull; Absen No. {studentUser.absen}</span>
            <h2>Halo, {studentUser.name}!</h2>
            <p>
              ⭐ <strong>{studentUser.score || 0} Poin</strong> &bull; 🧩 <strong>{solvedIds.length}/{questions.length} Soal Selesai</strong>
            </p>
          </div>
        </div>

        <div className="sdh-switch">
          <button
            className={`btn-toon ${subView === 'arena' ? 'btn-green' : 'btn-sky'}`}
            onClick={() => setSubView('arena')}
          >
            🎮 Arena Bermain
          </button>
          <button
            className={`btn-toon ${subView === 'profil' ? 'btn-yellow' : 'btn-sky'}`}
            onClick={() => setSubView('profil')}
          >
            👤 Profil &amp; Lencana
          </button>
        </div>
      </div>

      {subView === 'arena' ? (
        <>
          {/* Pilih Pulau / Level */}
          <div className="islands-row">
            {[1, 2, 3].map((lvl) => {
              const totalInLvl = questions.filter((q) => Number(q.level) === lvl).length;
              return (
                <button
                  key={lvl}
                  className={`island-btn ${ISLANDS[lvl].colorClass} ${selectedLevel === lvl ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedLevel(lvl);
                    setQuestionIndex(0);
                  }}
                >
                  <span className="island-emoji">{ISLANDS[lvl].icon}</span>
                  <div className="island-text">
                    <strong>Level {lvl}: {ISLANDS[lvl].name}</strong>
                    <span>⭐ {solvedPerLevel[lvl]} / {totalInLvl} Selesai</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Nomor Soal 1 - 10 */}
          <div className="stage-dots">
            {levelQuestions.map((q, idx) => {
              const done = solvedIds.includes(q.id);
              return (
                <button
                  key={q.id}
                  className={`stage-dot ${idx === questionIndex ? 'current' : ''} ${done ? 'done' : ''}`}
                  onClick={() => setQuestionIndex(idx)}
                >
                  {done ? '⭐' : idx + 1}
                </button>
              );
            })}
          </div>

          {/* Panggung Utama Terpusat (MONSAKUN Kids v4) */}
          <div className="kids-center-stage">
            <div className="stage-target-banner">
              <div className="target-top">
                <span className="theme-chip">
                  {currentQuestion.emoji || '🌟'} {currentQuestion.theme}
                </span>
                {currentQuestion.validCombinations?.length > 1 && (
                  <span className="multi-chip">
                    ✨ Ada {currentQuestion.validCombinations.length} cara benar!
                  </span>
                )}
                {isCurrentSolved && <span className="star-chip">⭐ Sudah Selesai!</span>}
              </div>

              <div className="big-math-pill">{currentQuestion.expression}</div>
              <p className="kids-instruction">{currentQuestion.goalPrompt}</p>
            </div>

            <div className="slots-section-center">
              <div className="slots-header">
                <h3>🧩 Susun 3 Kartu Cerita di Sini:</h3>
                <button type="button" className="btn-clear-all" onClick={handleResetSlots}>
                  🔄 Ulangi
                </button>
              </div>

              <div className="horizontal-kid-slots">
                {slots.map((cardId, idx) => {
                  const cardObj = currentQuestion.cards.find((c) => c.id === cardId);
                  return (
                    <div
                      key={idx}
                      className={`h-kid-slot slot-color-${idx + 1} ${cardObj ? 'filled' : 'empty'}`}
                      onClick={() => cardObj && handleClearSlot(idx)}
                    >
                      <div className="kid-slot-badge">{slotHints[idx].badge}</div>
                      {cardObj ? (
                        <div className="kid-slot-filled">
                          <p>{cardObj.text}</p>
                          <small>Klik untuk lepas</small>
                        </div>
                      ) : (
                        <div className="kid-slot-empty">{slotHints[idx].placeholder}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="deck-section-center">
              <div className="deck-title">
                <h3>🃏 Pilih Kartu Kalimat</h3>
                <p>Klik kartu di bawah ini untuk memasukkannya ke kotak susunan!</p>
              </div>

              <div className="centered-deck-grid">
                {currentQuestion.cards.map((card, i) => {
                  const placedIndex = slots.indexOf(card.id);
                  const isPlaced = placedIndex !== -1;
                  const colorClass = DECK_COLORS[i % DECK_COLORS.length];

                  return (
                    <button
                      key={card.id}
                      type="button"
                      className={`story-card-btn ${colorClass} ${isPlaced ? 'used' : ''}`}
                      onClick={() => handleSelectCard(card.id)}
                    >
                      <div className="story-card-top">
                        <span className="card-letter">Kartu {String.fromCharCode(65 + i)}</span>
                        {isPlaced && (
                          <span className="card-placed-tag">Kotak {placedIndex + 1}</span>
                        )}
                      </div>
                      <div className="story-card-body">{card.text}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="kid-actions">
              <button
                type="button"
                className="btn-toon btn-sky"
                onClick={() => setShowHint((prev) => !prev)}
              >
                🦉 {showHint ? 'Tutup Bantuan Kiko' : 'Minta Bantuan Kiko'}
              </button>

              <button
                type="button"
                className="btn-toon btn-green"
                onClick={handleCheckAnswer}
                disabled={checking}
              >
                {checking ? '⏳ Mengecek...' : '✅ Cek Jawabanku!'}
              </button>
            </div>

            {showHint && (
              <div className="kiko-bubble">
                <span className="kiko-face">🦉</span>
                <div>
                  <strong>Kata Kiko:</strong> {currentQuestion.hint}
                </div>
              </div>
            )}

            {result && (
              <div className={`kid-result ${result.correct ? 'win' : 'try-again'}`}>
                <div className="result-big-title">
                  {result.correct ? '🎉 YEAY! KAMU HEBAT!' : '🦉 Yuk Coba Lagi!'}
                </div>
                <p>{result.feedback}</p>

                {result.correct && result.totalValidVariants > 1 && (
                  <div className="other-ways-box">
                    <strong>Lihat semua cara susunan yang benar:</strong>
                    {result.alternativeCombinations.map((v) => (
                      <div key={v.variantNumber} className="way-card">
                        <span>Cara #{v.variantNumber} {v.isCurrent ? '(Pilihanmu ⭐)' : ''}</span>
                        <ol>
                          {v.sentences.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                )}

                {result.correct && questionIndex < levelQuestions.length - 1 && (
                  <button
                    type="button"
                    className="btn-toon btn-yellow"
                    style={{ marginTop: '12px' }}
                    onClick={() => setQuestionIndex((prev) => prev + 1)}
                  >
                    ➡️ Soal Berikutnya!
                  </button>
                )}
              </div>
            )}
          </div>
        </>
      ) : (
        /* Sub-tampilan Profil & Lencana */
        <div className="profile-columns">
          <form className="kids-card-box" onSubmit={handleSaveProfile}>
            <h3>✏️ Ubah Profilku</h3>
            {savedProfileMsg && <div className="toon-alert-ok">{savedProfileMsg}</div>}

            <label>
              <span>Pilih Karakter Lucumu:</span>
              <div className="avatar-picker">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    className={`avatar-choice ${editAvatar === av ? 'selected' : ''}`}
                    onClick={() => setEditAvatar(av)}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </label>

            <label>
              <span>Nama Tampilan</span>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                required
              />
            </label>

            <label>
              <span>Nomor Absen</span>
              <input
                type="number"
                min="1"
                max="50"
                value={editAbsen}
                onChange={(e) => setEditAbsen(e.target.value)}
                required
              />
            </label>

            <label>
              <span>Motto Belajar</span>
              <input
                type="text"
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
              />
            </label>

            <label>
              <span>PIN / Sandi Baru (Opsional)</span>
              <input
                type="text"
                placeholder="Kosongkan jika tidak ingin mengganti PIN"
                value={editPassword}
                onChange={(e) => setEditPassword(e.target.value)}
              />
            </label>

            <button type="submit" className="btn-toon btn-yellow btn-block" disabled={savingProfile}>
              {savingProfile ? 'Menyimpan...' : '💾 Simpan Profil'}
            </button>
          </form>

          <div className="kids-card-box">
            <h3>🏅 Koleksi Lencana Bintang</h3>
            <div className="toon-badges-list">
              {badges.map((b, i) => (
                <div key={i} className={`toon-badge-item ${b.unlocked ? 'unlocked' : 'locked'}`}>
                  <div className="tb-icon">{b.unlocked ? b.icon : '🔒'}</div>
                  <div className="tb-info">
                    <strong>{b.title}</strong>
                    <span>{b.desc}</span>
                  </div>
                  <span className="tb-status">{b.unlocked ? 'Didapat!' : 'Terkunci'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
