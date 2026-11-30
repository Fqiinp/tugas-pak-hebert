const express = require('express');
const router = express.Router();
const cloudDb = require('../config/cloudDb');

router.get('/', async (req, res) => {
  try {
    const students = await cloudDb.getStudents();
    const questions = await cloudDb.getQuestions();
    const totalQuestions = questions.length;

    const ranked = [...students]
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return (b.solvedIds?.length || 0) - (a.solvedIds?.length || 0);
      })
      .map((s, idx) => {
        const { password, ...safe } = s;
        const solvedCount = s.solvedIds?.length || 0;
        const accuracy = s.attempts > 0 ? Math.min(100, Math.round((solvedCount / s.attempts) * 100)) : 0;
        return {
          ...safe,
          avatar: s.avatar || '🦁',
          rank: idx + 1,
          solvedCount,
          totalQuestions,
          progressPercent: totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0,
          accuracy
        };
      });

    res.json(ranked);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const students = await cloudDb.getStudents();
    const questions = await cloudDb.getQuestions();
    const submissions = await cloudDb.getSubmissions();

    const multiAnswerCount = questions.filter((q) => (q.validCombinations?.length || 0) > 1).length;
    const avgScore =
      students.length > 0
        ? Math.round(students.reduce((acc, s) => acc + (s.score || 0), 0) / students.length)
        : 0;

    const levelCompletion = [1, 2, 3].map((lvl) => {
      const lvlQs = questions.filter((q) => Number(q.level) === lvl);
      const lvlIds = new Set(lvlQs.map((q) => q.id));
      const maxPossible = students.length * lvlQs.length;
      const totalSolvedInLvl = students.reduce(
        (sum, s) => sum + (s.solvedIds || []).filter((id) => lvlIds.has(id)).length,
        0
      );
      const percent = maxPossible > 0 ? Math.round((totalSolvedInLvl / maxPossible) * 100) : 0;
      return {
        level: lvl,
        label: lvl === 1 ? 'Level 1 (Pulau Tambah & Kurang)' : lvl === 2 ? 'Level 2 (Hutan Kali & Bagi)' : 'Level 3 (Istana Campuran)',
        questionCount: lvlQs.length,
        completionPercent: percent
      };
    });

    const totalSolvedAll = students.reduce((sum, s) => sum + (s.solvedIds?.length || 0), 0);
    const totalAttemptsAll = students.reduce((sum, s) => sum + (s.attempts || 0), 0);
    const avgAccuracy = totalAttemptsAll > 0 ? Math.min(100, Math.round((totalSolvedAll / totalAttemptsAll) * 100)) : 0;

    const diagnosisCounts = {
      SUCCESS: submissions.filter((x) => x.diagnosisType === 'SUCCESS').length,
      STRUCTURE_SLOT3: submissions.filter((x) => x.diagnosisType === 'STRUCTURE_SLOT3').length,
      ORDER_SWAP: submissions.filter((x) => x.diagnosisType === 'ORDER_SWAP').length,
      SEMANTIC_MISMATCH: submissions.filter((x) => x.diagnosisType === 'SEMANTIC_MISMATCH').length
    };

    res.json({
      totalQuestions: questions.length,
      levelCounts: {
        level1: questions.filter((q) => Number(q.level) === 1).length,
        level2: questions.filter((q) => Number(q.level) === 2).length,
        level3: questions.filter((q) => Number(q.level) === 3).length
      },
      multiAnswerCount,
      totalStudents: students.length,
      avgScore,
      avgAccuracy,
      totalSubmissions: submissions.length,
      levelCompletion,
      diagnosisCounts,
      cloudStatus: cloudDb.getStatus()
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/reset', async (req, res) => {
  try {
    const data = await cloudDb.resetDemoData();
    res.json({ reset: true, totalQuestions: data.questions.length, totalStudents: data.students.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
