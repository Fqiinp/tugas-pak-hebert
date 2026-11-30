const express = require('express');
const router = express.Router();
const cloudDb = require('../config/cloudDb');

function sanitizeStudent(s) {
  const { password, ...safe } = s;
  return safe;
}

const ADMIN_USER = {
  id: 'admin-01',
  name: 'Ibu Ratna Sari, S.Pd.',
  avatar: '👩‍🏫',
  roleTitle: 'Guru & Admin',
  username: 'guru'
};

// Unified Login (Nomor Absen Siswa atau Username Guru secara otomatis)
router.post('/login', async (req, res) => {
  try {
    const { identifier, absen, password } = req.body;
    const rawId = String(identifier ?? absen ?? '').trim();

    if (!rawId) {
      return res.status(400).json({ error: 'Yuk isi nomor absenmu terlebih dahulu!' });
    }

    // Jika guru memasukkan username 'guru' di form login utama -> arahkan otomatis ke /admin
    if (rawId.toLowerCase() === 'guru') {
      if (String(password).trim() === 'guru123') {
        return res.json({ role: 'admin', user: ADMIN_USER });
      }
      return res.status(401).json({ error: 'Kata sandi tidak sesuai.' });
    }

    const numAbsen = Number(rawId);
    if (!numAbsen) {
      return res.status(404).json({ error: 'Nomor absen tidak ditemukan. Coba daftar akun baru dulu ya!' });
    }

    const students = await cloudDb.getStudents();
    const found = students.find((s) => Number(s.absen) === numAbsen);

    if (!found) {
      return res.status(404).json({
        error: `Nomor absen ${numAbsen} belum terdaftar. Klik tab "Daftar Baru" untuk membuat akun!`
      });
    }

    if (found.password && password && String(found.password) !== String(password).trim()) {
      return res.status(401).json({ error: 'Kata sandi / PIN belum cocok, coba lagi ya!' });
    }

    res.json({ role: 'student', user: sanitizeStudent(found) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Daftar Akun Siswa Baru
router.post('/student/register', async (req, res) => {
  try {
    const { name, absen, avatar = '🦁', password = '1234', bio = 'Semangat belajar soal cerita!' } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Yuk tulis namamu terlebih dahulu!' });
    }
    const numAbsen = Number(absen);
    if (!numAbsen || numAbsen < 1) {
      return res.status(400).json({ error: 'Nomor absen harus diisi angka mulai dari 1.' });
    }

    const students = await cloudDb.getStudents();
    const duplicate = students.find((s) => Number(s.absen) === numAbsen);
    if (duplicate) {
      return res.status(409).json({
        error: `Nomor absen ${numAbsen} sudah dipakai oleh ${duplicate.name}. Langsung masuk di tab "Masuk" ya!`
      });
    }

    const newStudent = {
      id: `stu-${Date.now()}`,
      name: name.trim(),
      absen: numAbsen,
      avatar,
      password: String(password || '1234').trim(),
      bio,
      score: 0,
      solvedIds: [],
      attempts: 0
    };

    const saved = await cloudDb.upsertStudent(newStudent);
    res.status(201).json({ role: 'student', user: sanitizeStudent(saved) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Profil Siswa
router.put('/student/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, absen, avatar, bio, password } = req.body;
    const students = await cloudDb.getStudents();
    const student = students.find((s) => s.id === id);

    if (!student) {
      return res.status(404).json({ error: 'Profil siswa tidak ditemukan.' });
    }

    if (name && name.trim()) student.name = name.trim();
    if (absen) student.absen = Number(absen);
    if (avatar) student.avatar = avatar;
    if (typeof bio === 'string') student.bio = bio.trim();
    if (password && password.trim()) student.password = password.trim();

    const updated = await cloudDb.upsertStudent(student);
    res.json({ role: 'student', user: sanitizeStudent(updated) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login Admin (/admin/login)
router.post('/admin', (req, res) => {
  const { username, password } = req.body;
  if (String(username).trim() === 'guru' && String(password).trim() === 'guru123') {
    return res.json({ role: 'admin', user: ADMIN_USER });
  }
  return res.status(401).json({ error: 'Username atau password admin salah. Gunakan guru / guru123.' });
});

module.exports = router;
