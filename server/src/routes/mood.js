import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db/schema.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

// POST /api/mood
router.post('/', (req, res, next) => {
  try {
    const { moodLevel, note, date } = req.body;
    if (!moodLevel) {
      return res.status(400).json({ error: 'Validation Error', message: 'moodLevel is required' });
    }
    const dateStr = date ? new Date(date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
    const id = uuidv4();
    db.prepare(
      'INSERT INTO mood (id, user_id, mood_level, note, date) VALUES (?, ?, ?, ?, ?)'
    ).run(id, req.userId, String(moodLevel), note ? String(note).trim() : null, dateStr);
    const row = db.prepare('SELECT * FROM mood WHERE id = ?').get(id);
    res.status(201).json(row);
  } catch (err) {
    next(err);
  }
});

// GET /api/mood
router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare('SELECT * FROM mood WHERE user_id = ? ORDER BY date DESC, created_at DESC').all(req.userId);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/mood/:id
router.delete('/:id', (req, res, next) => {
  try {
    const result = db.prepare('DELETE FROM mood WHERE id = ? AND user_id = ?').run(req.params.id, req.userId);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Not Found', message: 'Mood entry not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
