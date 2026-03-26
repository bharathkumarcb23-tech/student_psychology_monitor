import { Router } from 'express';
import { db } from '../db/schema.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

// GET /api/dashboard
router.get('/', (req, res, next) => {
  try {
    const userId = req.userId;
    const moodEntries = db.prepare('SELECT * FROM mood WHERE user_id = ? ORDER BY date DESC LIMIT 30').all(userId);
    const diaryEntries = db.prepare('SELECT * FROM diary WHERE user_id = ? ORDER BY created_at DESC LIMIT 20').all(userId);
    const allGoals = db.prepare('SELECT * FROM goals WHERE user_id = ?').all(userId);
    const activeGoals = allGoals.filter((g) => g.status === 'active');
    const habits = db.prepare('SELECT * FROM habits WHERE user_id = ?').all(userId);
    const habitStreak = habits.reduce((sum, h) => sum + (h.streak || 0), 0);
    const stressRows = db.prepare(
      'SELECT stress_score, stress_level, stress_triggers, created_at FROM stress_assessments WHERE user_id = ? ORDER BY created_at DESC LIMIT 1'
    ).get(userId);
    const stressScore = stressRows ? stressRows.stress_score : null;
    const stressLevel = stressRows ? stressRows.stress_level : null;
    const moodTrend = computeMoodTrend(moodEntries);
    const stressTriggerInsight = stressRows && stressRows.stress_triggers
      ? getTopStressTrigger(stressRows.stress_triggers)
      : null;

    res.json({
      moodEntries,
      diaryEntries,
      goals: allGoals,
      activeGoals,
      habits,
      habitStreak,
      stressScore,
      stressLevel,
      moodTrend,
      stressTriggerInsight,
    });
  } catch (err) {
    next(err);
  }
});

function computeMoodTrend(moodEntries) {
  if (moodEntries.length < 2) return null;
  const levels = { great: 5, good: 4, okay: 3, bad: 2, terrible: 1 };
  const thisWeek = moodEntries.slice(0, 7).map((e) => levels[e.mood_level] ?? 3);
  const lastWeek = moodEntries.slice(7, 14).map((e) => levels[e.mood_level] ?? 3);
  if (lastWeek.length === 0) return null;
  const avgThis = thisWeek.reduce((a, b) => a + b, 0) / thisWeek.length;
  const avgLast = lastWeek.reduce((a, b) => a + b, 0) / lastWeek.length;
  const diff = avgThis - avgLast;
  if (diff > 0.2) return 'improved';
  if (diff < -0.2) return 'declined';
  return 'stable';
}

function getTopStressTrigger(stressTriggers) {
  try {
    const obj = typeof stressTriggers === 'string' ? JSON.parse(stressTriggers) : stressTriggers;
    const entries = Object.entries(obj);
    if (entries.length === 0) return null;
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0][0];
  } catch {
    return null;
  }
}

export default router;
