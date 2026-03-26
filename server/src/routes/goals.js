import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db/schema.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

// POST /api/goals
router.post('/', (req, res, next) => {
  try {
    const { title, description, progress, streak, status } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Validation Error', message: 'Title is required' });
    }
    const id = uuidv4();
    const now = new Date().toISOString();
    db.prepare(
      'INSERT INTO goals (id, user_id, title, description, progress, streak, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(
      id,
      req.userId,
      String(title).trim(),
      description ? String(description).trim() : null,
      Number(progress) || 0,
      Number(streak) || 0,
      status === 'completed' || status === 'paused' ? status : 'active',
      now,
      now
    );
    const row = db.prepare('SELECT * FROM goals WHERE id = ?').get(id);
    res.status(201).json(row);
  } catch (err) {
    next(err);
  }
});

// GET /api/goals
router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare('SELECT * FROM goals WHERE user_id = ? ORDER BY created_at DESC').all(req.userId);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// PUT /api/goals/:id
router.put('/:id', (req, res, next) => {
  try {
    const existing = db.prepare('SELECT * FROM goals WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
    if (!existing) {
      return res.status(404).json({ error: 'Not Found', message: 'Goal not found' });
    }
    const { title, description, progress, streak, status } = req.body;
    const now = new Date().toISOString();
    const updates = {
      title: title !== undefined ? String(title).trim() : existing.title,
      description: description !== undefined ? (description ? String(description).trim() : null) : existing.description,
      progress: progress !== undefined ? Number(progress) : existing.progress,
      streak: streak !== undefined ? Number(streak) : existing.streak,
      status: status !== undefined ? (['active', 'completed', 'paused'].includes(status) ? status : existing.status) : existing.status,
    };
    db.prepare(
      'UPDATE goals SET title = ?, description = ?, progress = ?, streak = ?, status = ?, updated_at = ? WHERE id = ? AND user_id = ?'
    ).run(updates.title, updates.description, updates.progress, updates.streak, updates.status, now, req.params.id, req.userId);
    const row = db.prepare('SELECT * FROM goals WHERE id = ?').get(req.params.id);
    res.json(row);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/goals/:id
router.delete('/:id', (req, res, next) => {
  try {
    const result = db.prepare('DELETE FROM goals WHERE id = ? AND user_id = ?').run(req.params.id, req.userId);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Not Found', message: 'Goal not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
