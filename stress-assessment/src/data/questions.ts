export type StressPath = "College" | "Work Pressure" | "Business Pressure"

export interface Question {
  id: string;
  text: string;
  options: {
    label: string;
    score: number;
  }[];
}

export interface RoadmapActivity {
  title: string;
  description: string;
}

export const pathQuestions: Record<StressPath, Question[]> = {
  "College": [
    {
      id: "c1",
      text: "How often do you feel overwhelmed by assignments and upcoming exams?",
      options: [
        { label: "Rarely", score: 1 },
        { label: "Sometimes", score: 2 },
        { label: "Frequently", score: 3 },
        { label: "Almost always", score: 4 },
      ]
    },
    {
      id: "c2",
      text: "Do you find it difficult to balance social life with your academics?",
      options: [
        { label: "Not at all", score: 1 },
        { label: "A little difficult", score: 2 },
        { label: "Very difficult", score: 3 },
        { label: "Impossible", score: 4 },
      ]
    },
    {
      id: "c3",
      text: "How much sleep do you get on average during the semester?",
      options: [
        { label: "7-8 hours", score: 1 },
        { label: "5-6 hours", score: 2 },
        { label: "Less than 5 hours", score: 3 },
        { label: "Very inconsistent", score: 4 },
      ]
    },
    {
      id: "c4",
      text: "Do you experience physical symptoms like headaches or stomach aches before deadlines?",
      options: [
        { label: "Never", score: 1 },
        { label: "Rarely", score: 2 },
        { label: "Sometimes", score: 3 },
        { label: "Frequently", score: 4 },
      ]
    },
    {
      id: "c5",
      text: "How confident are you about your future career prospects after graduation?",
      options: [
        { label: "Very confident", score: 1 },
        { label: "Somewhat confident", score: 2 },
        { label: "Anxious", score: 3 },
        { label: "Extremely worried", score: 4 },
      ]
    }
  ],
  "Work Pressure": [
    {
      id: "w1",
      text: "How often do you work beyond your standard hours to meet expectations?",
      options: [
        { label: "Rarely", score: 1 },
        { label: "Sometimes", score: 2 },
        { label: "Frequently", score: 3 },
        { label: "Every day", score: 4 },
      ]
    },
    {
      id: "w2",
      text: "Do you feel you have clear boundaries between work and personal life?",
      options: [
        { label: "Yes, very clear", score: 1 },
        { label: "Somewhat clear", score: 2 },
        { label: "Blurry", score: 3 },
        { label: "No boundaries at all", score: 4 },
      ]
    },
    {
      id: "w3",
      text: "How supportive is your direct manager or team regarding workload?",
      options: [
        { label: "Very supportive", score: 1 },
        { label: "Adequate", score: 2 },
        { label: "Unsupportive", score: 3 },
        { label: "Toxic", score: 4 },
      ]
    },
    {
      id: "w4",
      text: "Do you experience 'Sunday Scaries' (anxiety about returning to work on Monday)?",
      options: [
        { label: "Never", score: 1 },
        { label: "Rarely", score: 2 },
        { label: "Sometimes", score: 3 },
        { label: "Every week", score: 4 },
      ]
    },
    {
      id: "w5",
      text: "How often do you check work emails or messages during your time off?",
      options: [
        { label: "Never", score: 1 },
        { label: "Occasionally", score: 2 },
        { label: "Frequently", score: 3 },
        { label: "Constantly", score: 4 },
      ]
    }
  ],
  "Business Pressure": [
    {
      id: "b1",
      text: "How much of your business's day-to-day operations relies solely on you?",
      options: [
        { label: "Very little (Delegated)", score: 1 },
        { label: "Some parts", score: 2 },
        { label: "Most parts", score: 3 },
        { label: "Everything", score: 4 },
      ]
    },
    {
      id: "b2",
      text: "How often do financial concerns and cash flow keep you awake at night?",
      options: [
        { label: "Rarely", score: 1 },
        { label: "Sometimes", score: 2 },
        { label: "Frequently", score: 3 },
        { label: "Almost always", score: 4 },
      ]
    },
    {
      id: "b3",
      text: "Do you feel you have a support system or peers to discuss business challenges with?",
      options: [
        { label: "Yes, strong network", score: 1 },
        { label: "A few peers", score: 2 },
        { label: "Very limited", score: 3 },
        { label: "Completely isolated", score: 4 },
      ]
    },
    {
      id: "b4",
      text: "How often do you take a completely disconnected vacation?",
      options: [
        { label: "1-2 times a year", score: 1 },
        { label: "Occasionally", score: 2 },
        { label: "Rarely", score: 3 },
        { label: "Never", score: 4 },
      ]
    },
    {
      id: "b5",
      text: "Do you feel the constant need to innovate or fear losing market share?",
      options: [
        { label: "Excited, not fearful", score: 1 },
        { label: "Mildly concerned", score: 2 },
        { label: "Constantly worried", score: 3 },
        { label: "Overwhelmed", score: 4 },
      ]
    }
  ]
}

export const reliefRoadmaps: Record<StressPath, RoadmapActivity[]> = {
  "College": [
    { title: "Pomodoro Study Breaks", description: "Implement 25-minute focus sessions followed by 5-minute physical breaks to avoid burnout and retain information better." },
    { title: "Sleep Hygiene Optimization", description: "Set a strict cut-off time for studying. Avoid screens 1 hour before bed to regulate your sleep cycle." },
    { title: "Academic Prioritization Matrix", description: "Use the Eisenhower Matrix to categorize assignments by urgency and importance, focusing only on high-impact tasks first." }
  ],
  "Work Pressure": [
    { title: "Hard Stop Boundaries", description: "Set an alarm for the end of your workday. Close your laptop and mute notifications immediately when it goes off." },
    { title: "The 'No' Script", description: "Practice respectful decline phrases like 'I am focused on [Project X] right now, can we revisit this next week?' to manage incoming requests." },
    { title: "Micro-Transitions", description: "Create a 10-minute transition ritual between work and home life. Listen to a specific podcast or take a short walk to switch contexts mentally." }
  ],
  "Business Pressure": [
    { title: "Delegation Audit", description: "Write down everything you do for one week. Identify 3 routine tasks you can immediately outsource, automate, or delegate to a team member." },
    { title: "Financial Buffering Exercise", description: "Schedule a monthly review focusing solely on building a cash runway to detached emotional reactivity from financial fluctuations." },
    { title: "Founder Peer Groups", description: "Dedicate 1 hour a week to connecting with other business owners. Shared experiences significantly reduce the feeling of isolation." }
  ]
}
