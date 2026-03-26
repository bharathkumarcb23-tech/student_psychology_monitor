import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db/schema.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

// POST /api/habits
router.post('/', (req, res, next) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Validation Error', message: 'Title is required' });
    }
    const id = uuidv4();
    db.prepare(
      'INSERT INTO habits (id, user_id, title, streak, completed_dates) VALUES (?, ?, ?, 0, ?)'
    ).run(id, req.userId, String(title).trim(), '[]');
    const row = db.prepare('SELECT * FROM habits WHERE id = ?').get(id);
    res.status(201).json(row);
  } catch (err) {
    next(err);
  }
});

// GET /api/habits
router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare('SELECT * FROM habits WHERE user_id = ? ORDER BY created_at DESC').all(req.userId);
    const withParsed = rows.map((r) => ({ ...r, completed_dates: JSON.parse(r.completed_dates || '[]') }));
    res.json(withParsed);
  } catch (err) {
    next(err);
  }
});

// PUT /api/habits/:id (toggle today's completion, update streak)
router.put('/:id', (req, res, next) => {
  try {
    const existing = db.prepare('SELECT * FROM habits WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
    if (!existing) {
      return res.status(404).json({ error: 'Not Found', message: 'Habit not found' });
    }
    const today = new Date().toISOString().split('T')[0];
    let completed = [];
    try {
      completed = JSON.parse(existing.completed_dates || '[]');
    } catch {
      completed = [];
    }
    const alreadyDone = completed.includes(today);
    if (alreadyDone) {
      completed = completed.filter((d) => d !== today);
    } else {
      completed.push(today);
      completed.sort();
    }
    let streak = existing.streak || 0;
    if (alreadyDone) {
      streak = Math.max(0, streak - 1);
    } else {
      streak += 1;
    }
    db.prepare('UPDATE habits SET completed_dates = ?, streak = ? WHERE id = ? AND user_id = ?').run(
      JSON.stringify(completed),
      streak,
      req.params.id,
      req.userId
    );
    const row = db.prepare('SELECT * FROM habits WHERE id = ?').get(req.params.id);
    row.completed_dates = completed;
    res.json(row);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/habits/:id
router.delete('/:id', (req, res, next) => {
  try {
    const result = db.prepare('DELETE FROM habits WHERE id = ? AND user_id = ?').run(req.params.id, req.userId);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Not Found', message: 'Habit not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
