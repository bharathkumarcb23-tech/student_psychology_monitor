import { db } from './schema.js';
import { stressQuestions } from '../data/stressQuestions.js';

export function seedStressQuestions() {
  const existing = db.prepare('SELECT id FROM stress_questions LIMIT 1').get();
  if (existing) return;

  const insert = db.prepare(
    'INSERT OR REPLACE INTO stress_questions (id, scenario_text, trigger_category, options) VALUES (?, ?, ?, ?)'
  );
  for (const q of stressQuestions) {
    insert.run(q.id, q.scenario_text, q.trigger_category, JSON.stringify(q.options));
  }
  console.log('[DB] Seeded stress questions');
}
