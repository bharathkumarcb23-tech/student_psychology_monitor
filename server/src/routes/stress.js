import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db/schema.js';
import { authMiddleware } from '../middleware/auth.js';
import {
  getQuestionsByUserType,
  getStressLevel,
  getRecommendations,
  getPsychologicalProfile,
  getPersonalizedFeedback,
} from '../data/stressQuestions.js';

const router = Router();

const VALID_USER_TYPES = ['student', 'employee'];
const QUESTIONS_PER_ASSESSMENT = 5;

// GET /api/stress/questions?userType=student|employee
// Returns exactly 5 random questions for that type.
// - Uses only questions never before asked to this user (for this userType) until the bank is exhausted.
// - When fewer than 5 unused questions remain, "resets" by selecting from the full bank so the user can get 5 new questions.
// - No repeat within the same assessment; no repeat from previous assessments until all questions have been used.
router.get('/questions', authMiddleware, (req, res, next) => {
  try {
    const userType = (req.query.userType || req.query.user_type || 'student').toLowerCase();
    if (!VALID_USER_TYPES.includes(userType)) {
      return res.status(400).json({ error: 'Validation Error', message: 'userType must be student or employee' });
    }
    const allQuestions = getQuestionsByUserType(userType);
    if (allQuestions.length < QUESTIONS_PER_ASSESSMENT) {
      const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, QUESTIONS_PER_ASSESSMENT).map((q) => ({
        id: q.id,
        scenario_text: q.scenario_text,
        trigger_category: q.trigger_category,
        options: q.options.map((o) => ({ label: o.label, weight: o.weight })),
      }));
      return res.json(selected);
    }

    const previous = db.prepare(
      'SELECT questions_asked FROM stress_assessments WHERE user_id = ? AND user_type = ? ORDER BY created_at DESC'
    ).all(req.userId, userType);
    const usedIds = new Set();
    previous.forEach((row) => {
      try {
        const ids = JSON.parse(row.questions_asked || '[]');
        ids.forEach((id) => usedIds.add(id));
      } catch (_) {}
    });

    const neverUsed = allQuestions.filter((q) => !usedIds.has(q.id));
    const pool =
      neverUsed.length >= QUESTIONS_PER_ASSESSMENT
        ? neverUsed
        : allQuestions;
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, QUESTIONS_PER_ASSESSMENT).map((q) => ({
      id: q.id,
      scenario_text: q.scenario_text,
      trigger_category: q.trigger_category,
      options: q.options.map((o) => ({ label: o.label, weight: o.weight })),
    }));
    res.json(selected);
  } catch (err) {
    next(err);
  }
});

// POST /api/stress/submit
router.post('/submit', authMiddleware, (req, res, next) => {
  try {
    const { questionIds, answers, userType: bodyUserType } = req.body;
    const userType = (bodyUserType || 'student').toLowerCase();
    if (!VALID_USER_TYPES.includes(userType)) {
      return res.status(400).json({ error: 'Validation Error', message: 'userType must be student or employee' });
    }
    if (!Array.isArray(questionIds) || !Array.isArray(answers) || questionIds.length !== answers.length) {
      return res.status(400).json({ error: 'Validation Error', message: 'questionIds and answers arrays of same length required' });
    }
    const allQuestions = getQuestionsByUserType(userType);
    const idToQuestion = Object.fromEntries(allQuestions.map((q) => [q.id, q]));
    let stressScore = 0;
    const answerWeights = [];
    const triggers = [];
    const numQuestions = questionIds.length;
    questionIds.forEach((id, i) => {
      const q = idToQuestion[id];
      if (!q) return;
      const weight = q.options[answers[i]]?.weight ?? q.options[0]?.weight ?? 0;
      stressScore += weight;
      answerWeights.push(weight);
      triggers.push(q.trigger_category);
    });
    const stressLevel = getStressLevel(stressScore, numQuestions);
    const profile = getPsychologicalProfile(stressScore, answerWeights, numQuestions);
    const triggerCounts = {};
    triggers.forEach((t) => { triggerCounts[t] = (triggerCounts[t] || 0) + 1; });
    const topTrigger = Object.entries(triggerCounts).sort((a, b) => b[1] - a[1])[0];
    const stressTriggerInsight = topTrigger
      ? `Your responses suggest "${topTrigger[0]}" is a key area of stress. Reflecting on this can help you choose targeted coping strategies.`
      : null;
    const stressTriggers = JSON.stringify(triggerCounts);
    const psychologicalProfile = JSON.stringify(profile);
    const id = uuidv4();
    db.prepare(
      `INSERT INTO stress_assessments (id, user_id, user_type, questions_asked, answers, stress_score, stress_level, stress_triggers, psychological_profile)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      req.userId,
      userType,
      JSON.stringify(questionIds),
      JSON.stringify(answers),
      stressScore,
      stressLevel,
      stressTriggers,
      psychologicalProfile
    );
    const userRow = db.prepare('SELECT id FROM users WHERE id = ?').get(req.userId);
    if (userRow) {
      db.prepare('UPDATE users SET psychological_profile = ? WHERE id = ?').run(psychologicalProfile, req.userId);
    }
    const recommendations = getRecommendations(stressLevel);
    const personalizedFeedback = getPersonalizedFeedback(stressLevel, userType);
    res.status(201).json({
      id,
      userType,
      stressScore,
      stressLevel,
      stressTriggers: triggerCounts,
      psychologicalProfile: profile,
      recommendations,
      stressTriggerInsight,
      personalizedFeedback,
      numQuestions,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/stress/history
router.get('/history', authMiddleware, (req, res, next) => {
  try {
    const rows = db.prepare(
      'SELECT id, user_type, stress_score, stress_level, stress_triggers, psychological_profile, created_at FROM stress_assessments WHERE user_id = ? ORDER BY created_at DESC'
    ).all(req.userId);
    const out = rows.map((r) => ({
      ...r,
      stress_triggers: typeof r.stress_triggers === 'string' ? JSON.parse(r.stress_triggers || '{}') : r.stress_triggers,
      psychological_profile: typeof r.psychological_profile === 'string' ? JSON.parse(r.psychological_profile || '{}') : r.psychological_profile,
    }));
    res.json(out);
  } catch (err) {
    next(err);
  }
});
// POST /api/stress/:id/feedback
router.post('/:id/feedback', authMiddleware, (req, res, next) => {
  try {
    const { feedback } = req.body;
    const { id } = req.params;
    if (!feedback) {
      return res.status(400).json({ error: 'Validation Error', message: 'feedback is required' });
    }
    const result = db.prepare('UPDATE stress_assessments SET feedback = ? WHERE id = ? AND user_id = ?').run(feedback, id, req.userId);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Not Found', message: 'Assessment not found or not owned by user' });
    }
    
    // Basic analysis logic
    const lowerFeedback = feedback.toLowerCase();
    let analysis = 'Thank you for your feedback! It has been recorded.';
    if (lowerFeedback.includes('too long') || lowerFeedback.includes('hard')) {
      analysis = 'Thank you for letting us know! We will consider making future questions shorter or easier to understand.';
    } else if (lowerFeedback.includes('helpful') || lowerFeedback.includes('good') || lowerFeedback.includes('great')) {
      analysis = 'We are glad you found this assessment helpful! Thank you for the positive feedback.';
    } else if (lowerFeedback.includes('inaccurate') || lowerFeedback.includes('wrong')) {
      analysis = 'We are sorry the results felt inaccurate. We use this feedback to fine-tune our scoring model.';
    }

    res.json({ success: true, analysis });
  } catch (err) {
    next(err);
  }
});

export default router;
