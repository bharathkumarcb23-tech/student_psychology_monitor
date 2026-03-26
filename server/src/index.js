import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDb } from './db/schema.js';
import { seedStressQuestions } from './db/seedStressQuestions.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/auth.js';
import diaryRoutes from './routes/diary.js';
import moodRoutes from './routes/mood.js';
import goalsRoutes from './routes/goals.js';
import stressRoutes from './routes/stress.js';
import dashboardRoutes from './routes/dashboard.js';
import habitsRoutes from './routes/habits.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

initDb();
seedStressQuestions();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/diary', diaryRoutes);
app.use('/api/mood', moodRoutes);
app.use('/api/goals', goalsRoutes);
app.use('/api/stress', stressRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/habits', habitsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`MindGrowth API running at http://localhost:${PORT}`);
});
