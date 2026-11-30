import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { api } from './api/client';

import StudentNavbar from './components/StudentNavbar';
import KidsAuthPortal from './pages/student/KidsAuthPortal';
import DashboardSiswa from './pages/student/DashboardSiswa';
import RankingPage from './pages/student/RankingPage';

import AdminLayout from './components/AdminLayout';
import LoginAdmin from './pages/admin/LoginAdmin';
import DashboardAdmin from './pages/admin/DashboardAdmin';
import KelolaSoal from './pages/admin/KelolaSoal';
import KelolaSiswa from './pages/admin/KelolaSiswa';
import StatistikAdmin from './pages/admin/StatistikAdmin';

function StudentProtectedShell({ studentUser, onLogout, apiError }) {
  if (!studentUser) {
    return <Navigate to="/" replace />;
  }
  return (
    <div className="kids-app">
      <StudentNavbar studentUser={studentUser} onLogout={onLogout} />
      {apiError && (
        <div className="kids-main" style={{ paddingBottom: 0 }}>
          <div className="toon-alert-err">{apiError}</div>
        </div>
      )}
      <Outlet />
    </div>
  );
}

export default function App() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [apiError, setApiError] = useState('');

  const [studentUser, setStudentUser] = useState(() => {
    const saved = localStorage.getItem('monsakun_kids_v4_stu');
    return saved ? JSON.parse(saved) : null;
  });

  const [adminUser, setAdminUser] = useState(() => {
    const saved = localStorage.getItem('monsakun_kids_v4_adm');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    initApp();
  }, []);

  async function initApp() {
    try {
      const allQuestions = await api.getQuestions();
      setQuestions(allQuestions);
      setApiError('');
    } catch (err) {
      setApiError('Server belum menyala. Jalankan run-app.bat atau npm run dev terlebih dahulu ya!');
    }
  }

  async function refreshQuestions() {
    const allQuestions = await api.getQuestions();
    setQuestions(allQuestions);
  }

  function handleStudentLogin(user) {
    setStudentUser(user);
    localStorage.setItem('monsakun_kids_v4_stu', JSON.stringify(user));
  }

  function handleStudentUpdate(updatedUser) {
    setStudentUser(updatedUser);
    localStorage.setItem('monsakun_kids_v4_stu', JSON.stringify(updatedUser));
  }

  function handleStudentLogout() {
    setStudentUser(null);
    localStorage.removeItem('monsakun_kids_v4_stu');
    navigate('/');
  }

  function handleAdminLogin(user) {
    setAdminUser(user);
    localStorage.setItem('monsakun_kids_v4_adm', JSON.stringify(user));
  }

  function handleAdminLogout() {
    setAdminUser(null);
    localStorage.removeItem('monsakun_kids_v4_adm');
    navigate('/');
  }

  return (
    <Routes>
      {/* Halaman Awal: Login atau Daftar Siswa (Tanpa Tautan Guru/Admin Terlihat) */}
      <Route
        path="/"
        element={
          <KidsAuthPortal
            initialTab="login"
            studentUser={studentUser}
            adminUser={adminUser}
            onStudentLoginSuccess={handleStudentLogin}
            onAdminLoginSuccess={handleAdminLogin}
          />
        }
      />
      <Route
        path="/login"
        element={
          <KidsAuthPortal
            initialTab="login"
            studentUser={studentUser}
            adminUser={adminUser}
            onStudentLoginSuccess={handleStudentLogin}
            onAdminLoginSuccess={handleAdminLogin}
          />
        }
      />
      <Route
        path="/register"
        element={
          <KidsAuthPortal
            initialTab="register"
            studentUser={studentUser}
            adminUser={adminUser}
            onStudentLoginSuccess={handleStudentLogin}
            onAdminLoginSuccess={handleAdminLogin}
          />
        }
      />

      {/* Rute Siswa Terproteksi */}
      <Route
        element={
          <StudentProtectedShell
            studentUser={studentUser}
            onLogout={handleStudentLogout}
            apiError={apiError}
          />
        }
      >
        <Route
          path="/dashboard"
          element={
            <DashboardSiswa
              questions={questions}
              studentUser={studentUser}
              onStudentUpdate={handleStudentUpdate}
            />
          }
        />
        <Route
          path="/ranking"
          element={<RankingPage studentUser={studentUser} />}
        />
      </Route>

      {/* Rute Admin / Guru (/admin) */}
      <Route
        path="/admin/login"
        element={<LoginAdmin adminUser={adminUser} onLoginSuccess={handleAdminLogin} />}
      />

      <Route
        path="/admin"
        element={
          adminUser ? (
            <AdminLayout adminUser={adminUser} onLogout={handleAdminLogout} />
          ) : (
            <Navigate to="/admin/login" replace />
          )
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route
          path="dashboard"
          element={<DashboardAdmin onRefreshQuestions={refreshQuestions} />}
        />
        <Route
          path="soal"
          element={<KelolaSoal questions={questions} onRefreshQuestions={refreshQuestions} />}
        />
        <Route path="siswa" element={<KelolaSiswa />} />
        <Route path="statistik" element={<StatistikAdmin />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
