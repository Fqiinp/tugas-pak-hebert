const express = require('express');
const router = express.Router();
const cloudDb = require('../config/cloudDb');

router.get('/', async (req, res) => {
  try {
    const { level } = req.query;
    let questions = await cloudDb.getQuestions();
    if (level) {
      questions = questions.filter((q) => Number(q.level) === Number(level));
    }
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/check', async (req, res) => {
  try {
    const { questionId, selectedCardIds, studentId, attemptCount = 1 } = req.body;
    const questions = await cloudDb.getQuestions();
    const question = questions.find((q) => q.id === questionId);

    if (!question) {
      return res.status(404).json({ error: 'Soal tidak ditemukan.' });
    }

    if (!Array.isArray(selectedCardIds) || selectedCardIds.length !== 3 || selectedCardIds.some((id) => !id)) {
      return res.json({
        correct: false,
        diagnosisType: 'INCOMPLETE',
        feedback: 'Isi dulu ketiga kotak cerita (Langkah 1, Langkah 2, dan Langkah 3) sampai penuh ya!'
      });
    }

    const matchedIndex = question.validCombinations.findIndex(
      (combo) =>
        combo.length === 3 &&
        combo[0] === selectedCardIds[0] &&
        combo[1] === selectedCardIds[1] &&
        combo[2] === selectedCardIds[2]
    );

    let updatedStudent = null;
    const students = await cloudDb.getStudents();
    const student = students.find((s) => s.id === studentId);

    if (matchedIndex >= 0) {
      const earnedPoints = attemptCount <= 1 ? 100 : attemptCount === 2 ? 85 : 70;
      if (student) {
        student.attempts = (student.attempts || 0) + 1;
        if (!student.solvedIds.includes(question.id)) {
          student.solvedIds.push(question.id);
          student.score = (student.score || 0) + earnedPoints;
        }
        const saved = await cloudDb.upsertStudent(student);
        const { password, ...safe } = saved;
        updatedStudent = safe;
      }

      await cloudDb.recordSubmission({
        id: `sub-${Date.now()}`,
        userId: studentId || 'guest',
        questionId: question.id,
        selectedCardIds,
        isCorrect: true,
        diagnosisType: 'SUCCESS',
        matchedVariant: matchedIndex + 1,
        earnedPoints,
        submittedAt: new Date().toISOString()
      });

      const alternativeCombinations = question.validCombinations.map((combo, idx) => ({
        variantNumber: idx + 1,
        isCurrent: idx === matchedIndex,
        sentences: combo.map((cid) => question.cards.find((c) => c.id === cid)?.text || '')
      }));

      return res.json({
        correct: true,
        diagnosisType: 'SUCCESS',
        matchedVariant: matchedIndex + 1,
        totalValidVariants: question.validCombinations.length,
        alternativeCombinations,
        earnedPoints,
        student: updatedStudent,
        feedback:
          question.validCombinations.length > 1
            ? `Horeee, Hebat! Susunan ceritamu BENAR (Cara #${matchedIndex + 1} dari ${question.validCombinations.length} cara yang benar)!`
            : 'Horeee, Hebat! Susunan ceritamu sudah pas dan cocok dengan hitungannya!'
      });
    }

    if (student) {
      student.attempts = (student.attempts || 0) + 1;
      const saved = await cloudDb.upsertStudent(student);
      const { password, ...safe } = saved;
      updatedStudent = safe;
    }

    const chosenCards = selectedCardIds.map((id) => question.cards.find((c) => c.id === id));
    const slot3Text = chosenCards[2]?.text || '';
    const isSlot3Question = slot3Text.trim().endsWith('?') || slot3Text.trim().toLowerCase().startsWith('berapa');

    let diagnosisType = 'SEMANTIC_MISMATCH';
    let feedback = `Ups, ada kartu jebakan yang tidak cocok dengan hitungan ${question.expression}. Coba baca pelan-pelan lagi ya!`;

    const allValidCardIds = new Set(question.validCombinations.flat());
    const allChosenAreValidCards = selectedCardIds.every((id) => allValidCardIds.has(id));
    const hasDuplicates = new Set(selectedCardIds).size !== 3;

    if (!isSlot3Question) {
      diagnosisType = 'STRUCTURE_SLOT3';
      feedback = 'Kotak nomor 3 harus diisi kartu PERTANYAAN (yang ada tanda tanya "?" di belakangnya) ya!';
    } else if (hasDuplicates) {
      diagnosisType = 'DUPLICATE_CARD';
      feedback = 'Kamu memasang kartu yang sama dua kali. Pilih 3 kartu yang berbeda ya!';
    } else if (allChosenAreValidCards) {
      diagnosisType = 'ORDER_SWAP';
      feedback = 'Kartu pilihanmu sudah bagus, tapi urutannya masih terbalik! Coba tukar posisi Langkah 1 dan Langkah 2.';
    }

    await cloudDb.recordSubmission({
      id: `sub-${Date.now()}`,
      userId: studentId || 'guest',
      questionId: question.id,
      selectedCardIds,
      isCorrect: false,
      diagnosisType,
      earnedPoints: 0,
      submittedAt: new Date().toISOString()
    });

    return res.json({
      correct: false,
      diagnosisType,
      student: updatedStudent,
      feedback
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { level, topic, theme, emoji, expression, goalPrompt, hint, cards, validCombinations } = req.body;
    if (!level || !expression || !goalPrompt || !Array.isArray(cards) || cards.length < 3 || !Array.isArray(validCombinations) || validCombinations.length < 1) {
      return res.status(400).json({ error: 'Data soal belum lengkap. Minimal 3 kartu dan 1 jawaban benar.' });
    }

    const questions = await cloudDb.getQuestions();
    const sameLevel = questions.filter((q) => Number(q.level) === Number(level));
    const newQuestion = {
      id: `L${level}-Q${Date.now().toString().slice(-4)}`,
      level: Number(level),
      number: sameLevel.length + 1,
      topic: topic || 'Matematika SD',
      theme: theme || 'Cerita Seru',
      emoji: emoji || '🌟',
      expression,
      goalPrompt,
      hint: hint || 'Susun Langkah 1 (Awal), Langkah 2 (Kejadian), dan Langkah 3 (Pertanyaan).',
      cards,
      validCombinations
    };

    questions.push(newQuestion);
    await cloudDb.saveQuestions(questions);
    res.status(201).json(newQuestion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const questions = await cloudDb.getQuestions();
    const filtered = questions.filter((q) => q.id !== id);
    await cloudDb.saveQuestions(filtered);
    await cloudDb.deleteDocFromFirestore('questions', id);
    res.json({ deleted: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
