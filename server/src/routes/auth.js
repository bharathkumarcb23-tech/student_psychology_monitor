import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db/schema.js';
import { authMiddleware, JWT_SECRET } from '../middleware/auth.js';

const router = Router();
const SALT_ROUNDS = 10;

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Validation Error', message: 'Name, email, and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Validation Error', message: 'Password must be at least 6 characters' });
    }
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return res.status(400).json({ error: 'Validation Error', message: 'Email already registered' });
    }
    const id = uuidv4();
    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    db.prepare('INSERT INTO users (id, name, email, password) VALUES (?, ?, ?, ?)').run(id, name.trim(), email.trim().toLowerCase(), hashed);
    const token = jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: '7d' });
    const user = db.prepare('SELECT id, name, email, psychological_profile, created_at FROM users WHERE id = ?').get(id);
    res.status(201).json({ token, user: { ...user, created_at: user.created_at } });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Validation Error', message: 'Email and password are required' });
    }
    const user = db.prepare('SELECT id, name, email, password, psychological_profile, created_at FROM users WHERE email = ?').get(email.trim().toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized', message: 'Invalid email or password' });
    }
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'Unauthorized', message: 'Invalid email or password' });
    }
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    const { password: _, ...safeUser } = user;
    res.json({ token, user: safeUser });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/profile (protected)
router.get('/profile', authMiddleware, (req, res, next) => {
  try {
    const user = db.prepare('SELECT id, name, email, psychological_profile, created_at FROM users WHERE id = ?').get(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'Not Found', message: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
});
// POST /api/auth/firebase  — exchange Firebase ID token for local JWT
router.post('/firebase', async (req, res, next) => {
  try {
    const { idToken, name, email } = req.body;
    if (!idToken) {
      return res.status(400).json({ error: 'Validation Error', message: 'idToken is required' });
    }

    // Decode Firebase JWT payload (base64url) — no Admin SDK needed for basic info
    let payload;
    try {
      const parts = idToken.split('.');
      if (parts.length !== 3) throw new Error('Invalid JWT');
      // base64url decode
      const padded = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const decoded = Buffer.from(padded, 'base64').toString('utf8');
      payload = JSON.parse(decoded);
    } catch {
      return res.status(401).json({ error: 'Unauthorized', message: 'Could not decode Firebase token' });
    }

    // Firebase tokens have: email, name, sub (uid), exp
    const tokenEmail = payload.email || email;
    if (!tokenEmail) {
      return res.status(400).json({ error: 'Validation Error', message: 'No email in token' });
    }

    // Check token expiry
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      return res.status(401).json({ error: 'Unauthorized', message: 'Firebase token has expired' });
    }

    const normalizedEmail = tokenEmail.trim().toLowerCase();
    const displayName = (payload.name || name || normalizedEmail.split('@')[0]).trim();

    let user = db.prepare('SELECT id, name, email, psychological_profile, created_at FROM users WHERE email = ?').get(normalizedEmail);

    if (!user) {
      // Auto-create account for Google users (no usable password)
      const id = uuidv4();
      const dummyHash = await bcrypt.hash(uuidv4(), 10);
      db.prepare('INSERT INTO users (id, name, email, password) VALUES (?, ?, ?, ?)').run(id, displayName, normalizedEmail, dummyHash);
      user = db.prepare('SELECT id, name, email, psychological_profile, created_at FROM users WHERE id = ?').get(id);
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  } catch (err) {
    next(err);
  }
});


export default router;
