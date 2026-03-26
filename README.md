# MindGrowth – Student Wellness Platform

A full-stack **Student Psychological Growth Monitor** for college students: mood tracking, scenario-based stress assessment, diary reflections, goals & habits, and personalized insights.

## Features

- **Diary** – Reflective writing with prompts, title, content, mood tags (CRUD)
- **Dashboard** – Mood check-ins, diary count, active goals, habit streak, stress level, mental energy meter, mood trend and stress trigger insights
- **Smart Stress Assessment** – Scenario-based college-life questions; no question repetition; stress score (0–10 Low, 11–20 Moderate, 21–30 High, 31+ Very High); recommendations and psychological profile
- **Mood Check-in** – Log mood and optional notes (POST, GET, DELETE)
- **Goals & Habits** – Goals (CRUD) and habits with streak (POST, GET, PUT toggle, DELETE)
- **Auth** – JWT register/login, protected API routes, bcrypt passwords
- **State** – React Context for auth, dashboard, stress, mood, diary

## Project structure

- **`server/`** – Express API (Node.js), SQLite (better-sqlite3), JWT, bcrypt
- **`pixel-perfect-designs/`** – React (Vite) + TypeScript frontend

## Quick start

### 1. Backend

```bash
cd server
npm install
npm run dev
```

API: `http://localhost:3001`. DB file: `server/data/mindgrowth.db`.

### 2. Frontend

```bash
cd pixel-perfect-designs
npm install
npm run dev
```

App: `http://localhost:5173`. Set `VITE_API_URL=http://localhost:3001/api` in `.env` if the API runs elsewhere.

### 3. Use the app

- Use the app **without** signing in: data is stored in the browser (localStorage).
- **Register** or **Sign in** to use the API: diary, mood, goals, habits, and stress assessments are stored in the backend and shared across devices.

## API overview

| Method | Route | Description |
|--------|--------|-------------|
| POST   | `/api/auth/register` | Register (name, email, password) |
| POST   | `/api/auth/login`    | Login (email, password) |
| GET    | `/api/auth/profile`  | Current user (JWT) |
| GET    | `/api/dashboard`     | Dashboard data (JWT) |
| POST/GET/GET/PUT/DELETE | `/api/diary` | Diary CRUD (JWT) |
| POST/GET/DELETE | `/api/mood` | Mood entries (JWT) |
| POST/GET/PUT/DELETE | `/api/goals` | Goals (JWT) |
| POST/GET/PUT/DELETE | `/api/habits` | Habits (JWT); PUT toggles today |
| GET    | `/api/stress/questions` | 5 scenario questions, no repeat (JWT) |
| POST   | `/api/stress/submit` | Submit assessment (JWT) |
| GET    | `/api/stress/history` | Past assessments (JWT) |

## Security & errors

- Passwords hashed with bcrypt; JWT for sessions.
- Auth middleware on protected routes; 401/404/500 and validation errors returned consistently.
- Basic request logging on the server.

---

*MindGrowth is for self-reflection and education only. It is not a clinical or diagnostic tool.*
