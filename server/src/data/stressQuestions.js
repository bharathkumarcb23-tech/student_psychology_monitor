// Scenario-based stress questions for college students. Each option has { label, weight }.
// Weights contribute to stress score (higher = more stress). trigger_category for insights.

export const STRESS_LEVELS = {
  LOW: { min: 0, max: 10, label: 'Low Stress' },
  MODERATE: { min: 11, max: 20, label: 'Moderate Stress' },
  HIGH: { min: 21, max: 30, label: 'High Stress' },
  VERY_HIGH: { min: 31, max: 100, label: 'Very High Stress' },
};

export const RECOMMENDATIONS = {
  low: [
    'Maintain your current study routine.',
    'Take regular short breaks.',
    'Keep up your healthy habits.',
  ],
  moderate: [
    'Break tasks into smaller goals.',
    'Try breathing exercises.',
    'Schedule short breaks between study sessions.',
    'Reach out to your support network.',
  ],
  high: [
    'Take a short mental break.',
    'Talk to a friend or mentor.',
    'Prioritize sleep and rest.',
    'Consider time-management techniques.',
  ],
  veryHigh: [
    'Consider seeking guidance from a counselor or trusted person.',
    'Take a step back from non-essential tasks.',
    'Focus on one thing at a time.',
    'Reach out to campus support services.',
  ],
};

/** Personalized feedback message by stress level (shown after assessment). */
export const PERSONALIZED_FEEDBACK = {
  low: {
    student: 'Your responses show good emotional balance. Continue maintaining healthy study habits.',
    employee: 'Your responses show good emotional balance. Continue maintaining healthy work habits.',
  },
  moderate: {
    student: 'You may benefit from improving time management and taking short mental breaks.',
    employee: 'You may benefit from improving time management and taking short mental breaks.',
  },
  high: {
    student: 'You might be experiencing pressure. Try relaxation techniques and talk with someone you trust.',
    employee: 'You might be experiencing pressure. Try relaxation techniques and talk with someone you trust.',
  },
  veryHigh: {
    student: 'Consider taking time for recovery and seeking support from friends, mentors, or counselors.',
    employee: 'Consider taking time for recovery and seeking support from friends, mentors, or counselors.',
  },
};

export function getPersonalizedFeedback(level, userType = 'student') {
  const key = level in PERSONALIZED_FEEDBACK ? level : 'moderate';
  const messages = PERSONALIZED_FEEDBACK[key];
  return messages[userType === 'employee' ? 'employee' : 'student'];
}

export const PROFILE_TYPES = {
  balanced: { name: 'The Balanced Thinker', traits: ['Calm', 'Strategic', 'Reflective'] },
  driven: { name: 'The Driven Achiever', traits: ['Focused', 'Ambitious', 'Determined'] },
  reflective: { name: 'The Reflective Learner', traits: ['Thoughtful', 'Introspective', 'Adaptive'] },
  calm: { name: 'The Calm Strategist', traits: ['Composed', 'Organized', 'Resilient'] },
  adaptive: { name: 'The Adaptive Planner', traits: ['Flexible', 'Resourceful', 'Practical'] },
};

export const TRIGGER_CATEGORIES = [
  'Academic Deadlines',
  'Exam Anxiety',
  'Time Management',
  'Career Uncertainty',
  'Work Pressure',
  'Social Comparison',
  'Lab & Presentations',
  'Campus Workload',
];

export const USER_TYPES = ['student', 'employee'];

/** Student question bank: exam pressure, lab/presentation, assignments, placement, campus events, social comparison, time management. */
export const stressQuestionsStudent = [
  {
    id: 'q1',
    scenario_text: 'You have a semester exam tomorrow but still have several chapters left to study. How do you usually react?',
    trigger_category: 'Exam Anxiety',
    options: [
      { label: 'I panic and try to finish everything quickly.', weight: 4 },
      { label: 'I calmly focus on important topics.', weight: 2 },
      { label: 'I feel overwhelmed and struggle to concentrate.', weight: 5 },
      { label: 'I take a short break and restart with a plan.', weight: 1 },
    ],
  },
  {
    id: 'q2',
    scenario_text: 'Your lab presentation is in two days and your slides are incomplete. How do you feel?',
    trigger_category: 'Lab & Presentations',
    options: [
      { label: 'Very anxious; I cannot sleep well.', weight: 5 },
      { label: 'Stressed but I make a to-do list and start working.', weight: 3 },
      { label: 'I stay calm and work through it step by step.', weight: 1 },
      { label: 'I avoid thinking about it until the last moment.', weight: 4 },
    ],
  },
  {
    id: 'q3',
    scenario_text: 'Placement season has started and your friends are getting shortlisted. You haven\'t heard back yet. How do you react?',
    trigger_category: 'Career Uncertainty',
    options: [
      { label: 'I compare myself constantly and feel inadequate.', weight: 5 },
      { label: 'I feel nervous but keep preparing and applying.', weight: 3 },
      { label: 'I stay focused on my own progress and avoid comparison.', weight: 1 },
      { label: 'I feel hopeless and lose motivation to prepare.', weight: 4 },
    ],
  },
  {
    id: 'q4',
    scenario_text: 'Three assignments are due this week and you also have a club event to organize. How do you handle it?',
    trigger_category: 'Academic Deadlines',
    options: [
      { label: 'I work late every night and skip meals.', weight: 5 },
      { label: 'I prioritize and delegate what I can.', weight: 2 },
      { label: 'I feel paralyzed and delay starting.', weight: 4 },
      { label: 'I communicate with professors and extend deadlines where possible.', weight: 2 },
    ],
  },
  {
    id: 'q5',
    scenario_text: 'You have a part-time job and your manager has strict expectations. You have a test the next day. How do you cope?',
    trigger_category: 'Work Pressure',
    options: [
      { label: 'I sacrifice sleep to do both and feel exhausted.', weight: 5 },
      { label: 'I talk to my manager about flexible hours during exams.', weight: 2 },
      { label: 'I feel torn and cannot focus on either.', weight: 4 },
      { label: 'I plan my week in advance and stick to a schedule.', weight: 1 },
    ],
  },
  {
    id: 'q6',
    scenario_text: 'Your roommate scores higher in a subject you find difficult. How do you usually feel?',
    trigger_category: 'Social Comparison',
    options: [
      { label: 'I feel inferior and avoid discussing grades.', weight: 4 },
      { label: 'I feel motivated to improve and ask for tips.', weight: 2 },
      { label: 'I get anxious and lose confidence in my abilities.', weight: 5 },
      { label: 'I accept that everyone has different strengths.', weight: 1 },
    ],
  },
  {
    id: 'q7',
    scenario_text: 'You have too many tasks and not enough hours in the day. How do you typically respond?',
    trigger_category: 'Time Management',
    options: [
      { label: 'I get overwhelmed and procrastinate.', weight: 5 },
      { label: 'I use a planner and tackle the most urgent first.', weight: 2 },
      { label: 'I work randomly and hope to finish something.', weight: 4 },
      { label: 'I say no to non-essential commitments.', weight: 1 },
    ],
  },
  {
    id: 'q8',
    scenario_text: 'It\'s your first week at an internship and the HR team has strict rules and deadlines. How do you react?',
    trigger_category: 'Work Pressure',
    options: [
      { label: 'I feel very stressed about making a mistake.', weight: 4 },
      { label: 'I ask questions and take notes to learn quickly.', weight: 2 },
      { label: 'I feel intimidated and avoid asking for help.', weight: 5 },
      { label: 'I stay calm and focus on understanding expectations.', weight: 1 },
    ],
  },
  {
    id: 'q9',
    scenario_text: 'A major campus event you are part of is in three days and many things are still pending. How do you feel?',
    trigger_category: 'Campus Workload',
    options: [
      { label: 'Extremely stressed; I cannot think clearly.', weight: 5 },
      { label: 'Stressed but I coordinate with the team and divide work.', weight: 3 },
      { label: 'I stay organized and work through the checklist.', weight: 1 },
      { label: 'I wish I had said no to the responsibility.', weight: 4 },
    ],
  },
  {
    id: 'q10',
    scenario_text: 'You are unsure about your career path after graduation. How does that affect you?',
    trigger_category: 'Career Uncertainty',
    options: [
      { label: 'I feel lost and anxious most of the time.', weight: 5 },
      { label: 'I explore options and talk to mentors.', weight: 2 },
      { label: 'I avoid thinking about it and focus on grades only.', weight: 4 },
      { label: 'I am okay with uncertainty and keep learning.', weight: 1 },
    ],
  },
  {
    id: 'q11',
    scenario_text: 'Holiday exams are coming up and you had planned to go home. You now have to choose between family time and staying back to study. How do you cope?',
    trigger_category: 'Exam Anxiety',
    options: [
      { label: 'I cancel my trip and feel guilty and isolated.', weight: 5 },
      { label: 'I go home but cannot enjoy it because of exam worry.', weight: 4 },
      { label: 'I go home for a short break and study in a calm environment there.', weight: 2 },
      { label: 'I adjust my schedule: a few days home, then focused study before exams.', weight: 1 },
    ],
  },
  {
    id: 'q12',
    scenario_text: 'You have a lab viva tomorrow and you are not confident about one of the experiments. How do you usually respond?',
    trigger_category: 'Lab & Presentations',
    options: [
      { label: 'I stay up all night trying to memorize and end up exhausted.', weight: 5 },
      { label: 'I focus on the parts I know and accept that I might struggle on one.', weight: 3 },
      { label: 'I review with a lab partner and clarify doubts, then rest well.', weight: 1 },
      { label: 'I feel so anxious that I avoid opening the lab manual.', weight: 5 },
    ],
  },
  {
    id: 'q13',
    scenario_text: 'Placement preparation is intense: aptitude, coding, and interviews. Your peers seem ahead of you. How do you react?',
    trigger_category: 'Career Uncertainty',
    options: [
      { label: 'I feel left behind and freeze instead of practicing.', weight: 5 },
      { label: 'I compare myself daily and feel demotivated.', weight: 4 },
      { label: 'I stick to my own plan and improve at my pace.', weight: 2 },
      { label: 'I join study groups and share resources without comparing outcomes.', weight: 1 },
    ],
  },
  {
    id: 'q14',
    scenario_text: 'Your best friend is hosting a campus event on the same weekend you have a major submission. How do you handle it?',
    trigger_category: 'Campus Workload',
    options: [
      { label: 'I say yes to helping and end up sacrificing sleep and quality of work.', weight: 5 },
      { label: 'I feel torn and do both poorly.', weight: 4 },
      { label: 'I help for a limited time and protect the rest for the submission.', weight: 2 },
      { label: 'I explain my deadline and offer to help after the submission.', weight: 1 },
    ],
  },
  {
    id: 'q15',
    scenario_text: 'It is your first month at an internship. Your supervisor expects quick results and you are still learning. How do you feel?',
    trigger_category: 'Work Pressure',
    options: [
      { label: 'I am afraid to ask questions and try to figure everything out alone.', weight: 5 },
      { label: 'I feel constant pressure and it affects my sleep.', weight: 4 },
      { label: 'I ask for clarity on priorities and seek feedback regularly.', weight: 2 },
      { label: 'I accept the learning curve and communicate my progress honestly.', weight: 1 },
    ],
  },
  {
    id: 'q16',
    scenario_text: 'You have back-to-back deadlines: a project report, a quiz, and a club responsibility. How do you typically respond?',
    trigger_category: 'Time Management',
    options: [
      { label: 'I work on whatever feels urgent in the moment and miss some deadlines.', weight: 5 },
      { label: 'I list everything, estimate time, and tackle in order of impact.', weight: 2 },
      { label: 'I feel paralyzed and delay starting until the last day.', weight: 5 },
      { label: 'I drop or postpone the club task and communicate that clearly.', weight: 2 },
    ],
  },
  {
    id: 'q17',
    scenario_text: 'A professor gives critical feedback on your presentation in front of the class. How do you usually react?',
    trigger_category: 'Lab & Presentations',
    options: [
      { label: 'I take it personally and avoid speaking up in class after that.', weight: 5 },
      { label: 'I feel embarrassed and replay the moment for days.', weight: 4 },
      { label: 'I note the feedback and plan how to improve next time.', weight: 2 },
      { label: 'I see it as useful input and ask for specific improvement tips.', weight: 1 },
    ],
  },
  {
    id: 'q18',
    scenario_text: 'Your roommate is preparing for the same exam and studies for longer hours. You start doubting your own preparation. How do you cope?',
    trigger_category: 'Social Comparison',
    options: [
      { label: 'I try to match their hours and end up burnt out.', weight: 5 },
      { label: 'I feel inadequate and find it hard to concentrate.', weight: 4 },
      { label: 'I remind myself that everyone has different styles and stick to my plan.', weight: 2 },
      { label: 'I focus on understanding rather than hours and take adequate rest.', weight: 1 },
    ],
  },
];

/** Employee question bank: workload, deadlines, manager expectations, team collaboration, work-life balance, feedback, new tech. */
export const stressQuestionsEmployee = [
  {
    id: 'e1',
    scenario_text: 'Your manager assigns a task with a tight deadline while you are already handling other work. How do you usually react?',
    trigger_category: 'Workload Pressure',
    options: [
      { label: 'I panic and try to do everything at once.', weight: 5 },
      { label: 'I calmly prioritize and communicate what is realistic.', weight: 2 },
      { label: 'I feel overwhelmed and struggle to focus on any one task.', weight: 5 },
      { label: 'I take a short break, list priorities, and tackle the most critical first.', weight: 1 },
    ],
  },
  {
    id: 'e2',
    scenario_text: 'You have multiple project deadlines this week and a key meeting with a client. How do you respond?',
    trigger_category: 'Meeting Deadlines',
    options: [
      { label: 'I work late every night and sacrifice sleep.', weight: 5 },
      { label: 'I negotiate timelines where possible and focus on the highest impact work.', weight: 2 },
      { label: 'I feel paralyzed and delay starting.', weight: 4 },
      { label: 'I break each deliverable into steps and work through them systematically.', weight: 1 },
    ],
  },
  {
    id: 'e3',
    scenario_text: 'Your manager expects quick results on a new initiative, but you are still learning the context. How do you feel?',
    trigger_category: 'Manager Expectations',
    options: [
      { label: 'I am afraid to ask questions and try to figure everything out alone.', weight: 5 },
      { label: 'I ask for clarity on priorities and share a realistic timeline.', weight: 2 },
      { label: 'I feel constant pressure and it affects my sleep.', weight: 4 },
      { label: 'I communicate my progress and request feedback regularly.', weight: 1 },
    ],
  },
  {
    id: 'e4',
    scenario_text: 'A team member misses a deadline and your shared deliverable is at risk. How do you typically react?',
    trigger_category: 'Team Collaboration',
    options: [
      { label: 'I get frustrated and take on their work without discussing it.', weight: 4 },
      { label: 'I reach out to understand the situation and see how we can adjust.', weight: 2 },
      { label: 'I feel stressed and blame them internally.', weight: 5 },
      { label: 'I communicate with the team lead and propose a revised plan.', weight: 1 },
    ],
  },
  {
    id: 'e5',
    scenario_text: 'Work demands are spilling into your evenings and weekends. How do you cope?',
    trigger_category: 'Work-Life Balance',
    options: [
      { label: 'I keep saying yes and have no time for myself.', weight: 5 },
      { label: 'I set boundaries and protect time for rest and family.', weight: 1 },
      { label: 'I feel guilty whether I work or not.', weight: 4 },
      { label: 'I discuss workload with my manager and reprioritize.', weight: 2 },
    ],
  },
  {
    id: 'e6',
    scenario_text: 'You receive critical feedback on a presentation in front of colleagues. How do you usually respond?',
    trigger_category: 'Handling Criticism',
    options: [
      { label: 'I take it personally and avoid speaking up for a while.', weight: 5 },
      { label: 'I note the feedback and plan how to improve next time.', weight: 2 },
      { label: 'I feel embarrassed and replay the moment for days.', weight: 4 },
      { label: 'I see it as useful input and ask for specific improvement tips.', weight: 1 },
    ],
  },
  {
    id: 'e7',
    scenario_text: 'Your company introduces a new technology you must learn quickly. How do you feel?',
    trigger_category: 'Learning New Technologies',
    options: [
      { label: 'I feel overwhelmed and worry I will fall behind.', weight: 5 },
      { label: 'I allocate time to learn step by step and ask for resources.', weight: 2 },
      { label: 'I avoid it until the last moment.', weight: 4 },
      { label: 'I stay curious and use tutorials and peer support to get up to speed.', weight: 1 },
    ],
  },
  {
    id: 'e8',
    scenario_text: 'Your inbox is full and several people are waiting on your responses. How do you typically handle it?',
    trigger_category: 'Workload Pressure',
    options: [
      { label: 'I get overwhelmed and respond randomly.', weight: 5 },
      { label: 'I triage by urgency and respond to the most critical first.', weight: 2 },
      { label: 'I delay replying and feel more stressed.', weight: 4 },
      { label: 'I set a short block of time for email and stick to it.', weight: 1 },
    ],
  },
  {
    id: 'e9',
    scenario_text: 'You are asked to lead a project but have never led one before. How do you react?',
    trigger_category: 'Manager Expectations',
    options: [
      { label: 'I feel like an impostor and avoid making decisions.', weight: 5 },
      { label: 'I accept and seek guidance from someone experienced.', weight: 2 },
      { label: 'I stay up at night worrying about failing.', weight: 4 },
      { label: 'I break the project into phases and focus on the first step.', weight: 1 },
    ],
  },
  {
    id: 'e10',
    scenario_text: 'A senior colleague publicly corrects you in a meeting. How do you usually feel afterward?',
    trigger_category: 'Handling Criticism',
    options: [
      { label: 'I feel humiliated and avoid that colleague.', weight: 5 },
      { label: 'I feel briefly upset but later reflect on what I can learn.', weight: 3 },
      { label: 'I take it as constructive and ask for clarification afterward.', weight: 1 },
      { label: 'I dwell on it and find it hard to focus for the rest of the day.', weight: 4 },
    ],
  },
];

/** Returns the question bank for the given user type. */
export function getQuestionsByUserType(userType) {
  return userType === 'employee' ? stressQuestionsEmployee : stressQuestionsStudent;
}

/** Legacy export: default to student bank for backward compatibility. */
export const stressQuestions = stressQuestionsStudent;

const MIN_QUESTIONS = 5;
const MAX_QUESTIONS = 8;

/** Get stress level from raw score; when numQuestions given, uses average weight (1-5) for fair classification across 5-8 questions. */
export function getStressLevel(score, numQuestions = null) {
  if (numQuestions != null && numQuestions > 0) {
    const avgWeight = score / numQuestions;
    if (avgWeight < 2) return 'low';
    if (avgWeight < 3) return 'moderate';
    if (avgWeight < 4) return 'high';
    return 'veryHigh';
  }
  if (score <= 10) return 'low';
  if (score <= 20) return 'moderate';
  if (score <= 30) return 'high';
  return 'veryHigh';
}

function getProfileFromScoreAndPattern(score, answerWeights, numQuestions) {
  const avgWeight = answerWeights.length ? answerWeights.reduce((a, b) => a + b, 0) / answerWeights.length : 0;
  const level = getStressLevel(score, numQuestions);
  if (avgWeight <= 1.5) return 'calm';
  if (avgWeight >= 4) return 'driven';
  if (level === 'moderate' && avgWeight <= 2.5) return 'balanced';
  if (level === 'high') return 'reflective';
  return 'adaptive';
}

export function getQuestionCountRange() {
  return { min: MIN_QUESTIONS, max: MAX_QUESTIONS };
}

/** Returns a random count between MIN_QUESTIONS and MAX_QUESTIONS (inclusive). */
export function getRandomQuestionCount() {
  return MIN_QUESTIONS + Math.floor(Math.random() * (MAX_QUESTIONS - MIN_QUESTIONS + 1));
}

export function getRecommendations(level) {
  return RECOMMENDATIONS[level] || RECOMMENDATIONS.moderate;
}

export function getPsychologicalProfile(score, answerWeights, numQuestions = null) {
  const n = numQuestions ?? answerWeights.length;
  const key = getProfileFromScoreAndPattern(score, answerWeights, n);
  return PROFILE_TYPES[key] || PROFILE_TYPES.adaptive;
}
