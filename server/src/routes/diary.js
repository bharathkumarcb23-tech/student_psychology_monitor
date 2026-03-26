import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db/schema.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

// POST /api/diary
router.post('/', (req, res, next) => {
  try {
    const { title, content, moodTag } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Validation Error', message: 'Title and content are required' });
    }
    const id = uuidv4();
    const now = new Date().toISOString();
    db.prepare(
      'INSERT INTO diary (id, user_id, title, content, mood_tag, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(id, req.userId, String(title).trim(), String(content).trim(), moodTag ? String(moodTag).trim() : null, now, now);
    const row = db.prepare('SELECT * FROM diary WHERE id = ?').get(id);
    res.status(201).json(row);
  } catch (err) {
    next(err);
  }
});

// GET /api/diary
router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare('SELECT * FROM diary WHERE user_id = ? ORDER BY created_at DESC').all(req.userId);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// GET /api/diary/:id
router.get('/:id', (req, res, next) => {
  try {
    const row = db.prepare('SELECT * FROM diary WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
    if (!row) {
      return res.status(404).json({ error: 'Not Found', message: 'Diary entry not found' });
    }
    res.json(row);
  } catch (err) {
    next(err);
  }
});

// PUT /api/diary/:id
router.put('/:id', (req, res, next) => {
  try {
    const { title, content, moodTag } = req.body;
    const existing = db.prepare('SELECT * FROM diary WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
    if (!existing) {
      return res.status(404).json({ error: 'Not Found', message: 'Diary entry not found' });
    }
    const now = new Date().toISOString();
    const newTitle = title !== undefined ? String(title).trim() : existing.title;
    const newContent = content !== undefined ? String(content).trim() : existing.content;
    const newMoodTag = moodTag !== undefined ? (moodTag ? String(moodTag).trim() : null) : existing.mood_tag;
    db.prepare(
      'UPDATE diary SET title = ?, content = ?, mood_tag = ?, updated_at = ? WHERE id = ? AND user_id = ?'
    ).run(newTitle, newContent, newMoodTag, now, req.params.id, req.userId);
    const row = db.prepare('SELECT * FROM diary WHERE id = ?').get(req.params.id);
    res.json(row);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/diary/:id
router.delete('/:id', (req, res, next) => {
  try {
    const result = db.prepare('DELETE FROM diary WHERE id = ? AND user_id = ?').run(req.params.id, req.userId);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Not Found', message: 'Diary entry not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
