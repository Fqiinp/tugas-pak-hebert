import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { api } from '../../api/client';

export default function RankingPage({ studentUser }) {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRanking();
  }, []);

  async function loadRanking() {
    setLoading(true);
    try {
      const data = await api.getLeaderboard();
      setRanking(data);
    } finally {
      setLoading(false);
    }
  }

  if (!studentUser) {
    return <Navigate to="/" replace />;
  }

  const top3 = ranking.slice(0, 3);

  return (
    <div className="kids-main">
      <div className="kids-rank-page">
        <div className="rank-header">
          <div>
            <h2>🏆 Papan Ranking Bintang</h2>
            <p>Ayo kumpulkan bintang sebanyak-banyaknya dan jadilah juara!</p>
          </div>
          <button className="btn-toon btn-sky" onClick={loadRanking}>
            🔄 Perbarui
          </button>
        </div>

        {loading ? (
          <div className="toon-loading">🦉 Mengambil daftar peringkat...</div>
        ) : (
          <>
            <div className="kids-podium">
              {top3.map((stu) => (
                <div key={stu.id} className={`podium-box place-${stu.rank}`}>
                  <div className="crown-tag">
                    {stu.rank === 1 ? '👑 Juara 1' : stu.rank === 2 ? '🥈 Juara 2' : '🥉 Juara 3'}
                  </div>
                  <div className="podium-avatar">{stu.avatar || '🦁'}</div>
                  <div className="podium-student">{stu.name}</div>
                  <div className="podium-pts">⭐ {stu.score} Poin</div>
                  <div className="podium-detail">
                    {stu.solvedCount}/{stu.totalQuestions} Soal Selesai
                  </div>
                </div>
              ))}
            </div>

            <div className="rank-list-card">
              <table className="kids-table">
                <thead>
                  <tr>
                    <th>Peringkat</th>
                    <th>Pemain</th>
                    <th>Absen</th>
                    <th>Soal Selesai</th>
                    <th>Total Poin</th>
                  </tr>
                </thead>
                <tbody>
                  {ranking.map((stu) => {
                    const isMe = studentUser && studentUser.id === stu.id;
                    return (
                      <tr key={stu.id} className={isMe ? 'row-me' : ''}>
                        <td>
                          <span className="rank-bubble">#{stu.rank}</span>
                        </td>
                        <td>
                          <span className="table-av">{stu.avatar || '🦁'}</span>
                          <strong>{stu.name}</strong>
                          {isMe && <span className="you-pill">Kamu!</span>}
                        </td>
                        <td>No. {stu.absen}</td>
                        <td>
                          <div className="kid-bar-wrap">
                            <div className="kid-bar">
                              <div className="kid-bar-fill" style={{ width: `${stu.progressPercent}%` }} />
                            </div>
                            <span>{stu.solvedCount}/{stu.totalQuestions}</span>
                          </div>
                        </td>
                        <td><strong className="pts-text">⭐ {stu.score}</strong></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
