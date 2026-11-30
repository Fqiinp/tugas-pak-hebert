const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Ada gangguan koneksi ke server.');
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),
  loginUnified: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  registerStudent: (payload) => request('/auth/student/register', { method: 'POST', body: JSON.stringify(payload) }),
  updateStudentProfile: (id, payload) => request(`/auth/student/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  loginAdmin: (payload) => request('/auth/admin', { method: 'POST', body: JSON.stringify(payload) }),

  getStudents: () => request('/students'),
  createStudent: (payload) => request('/students', { method: 'POST', body: JSON.stringify(payload) }),
  updateStudent: (id, payload) => request(`/students/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteStudent: (id) => request(`/students/${id}`, { method: 'DELETE' }),

  getQuestions: (level) => request(level ? `/questions?level=${level}` : '/questions'),
  checkSubmission: (payload) => request('/questions/check', { method: 'POST', body: JSON.stringify(payload) }),
  createQuestion: (payload) => request('/questions', { method: 'POST', body: JSON.stringify(payload) }),
  deleteQuestion: (id) => request(`/questions/${id}`, { method: 'DELETE' }),

  getLeaderboard: () => request('/leaderboard'),
  getStats: () => request('/leaderboard/stats'),
  resetDemo: () => request('/leaderboard/reset', { method: 'POST' })
};
