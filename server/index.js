require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cloudDb = require('./config/cloudDb');

const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/students');
const questionRoutes = require('./routes/questions');
const leaderboardRoutes = require('./routes/leaderboard');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    app: 'MONSAKUN Kids API',
    cloud: cloudDb.getStatus()
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

app.listen(PORT, () => {
  console.log(`[API] MONSAKUN Kids berjalan di http://localhost:${PORT}`);
});
