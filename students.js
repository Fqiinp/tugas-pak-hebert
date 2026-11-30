const express = require('express');
const router = express.Router();
const cloudDb = require('../config/cloudDb');

router.get('/', async (req, res) => {
  try {
    const students = await cloudDb.getStudents();
    const questions = await cloudDb.getQuestions();
    const totalQuestions = questions.length;

    const list = [...students]
      .sort((a, b) => Number(a.absen) - Number(b.absen))
      .map((s) => {
        const { password, ...safe } = s;
        const solvedCount = s.solvedIds?.length || 0;
        const accuracy = s.attempts > 0 ? Math.min(100, Math.round((solvedCount / s.attempts) * 100)) : 0;
        return {
          ...safe,
          avatar: s.avatar || '🦁',
          solvedCount,
          totalQuestions,
          accuracy
        };
      });

    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, absen, avatar = '🦁', password = '1234', bio = 'Semangat belajar!' } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Nama siswa wajib diisi.' });
    }
    const newStudent = {
      id: `stu-${Date.now()}`,
      name: name.trim(),
      absen: Number(absen) || 1,
      avatar,
      password: String(password).trim() || '1234',
      bio,
      score: 0,
      solvedIds: [],
      attempts: 0
    };
    const saved = await cloudDb.upsertStudent(newStudent);
    const { password: _, ...safe } = saved;
    res.status(201).json(safe);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const students = await cloudDb.getStudents();
    const student = students.find((s) => s.id === id);
    if (!student) return res.status(404).json({ error: 'Siswa tidak ditemukan.' });

    const { name, absen, avatar, bio, resetProgress } = req.body;
    if (name && name.trim()) student.name = name.trim();
    if (absen !== undefined) student.absen = Number(absen);
    if (avatar) student.avatar = avatar;
    if (typeof bio === 'string') student.bio = bio;
    if (resetProgress) {
      student.score = 0;
      student.solvedIds = [];
      student.attempts = 0;
    }

    const updated = await cloudDb.upsertStudent(student);
    const { password, ...safe } = updated;
    res.json(safe);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await cloudDb.deleteStudent(id);
    res.json({ deleted: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
