# ⚡ VoltLab — Virtual Electrical Engineering Lab

A modern, futuristic virtual lab platform for electrical engineering students to perform experiments, practice quizzes, and download study materials.

---

## 🗂 Folder Structure

```
voltlab/
├── index.html              ← Full frontend (single-file SPA)
├── package.json            ← Backend dependencies
├── .env.example            ← Environment variable template
├── README.md
└── backend/
    ├── server.js           ← Express app entry point
    ├── models/
    │   └── index.js        ← Mongoose models (User, ExperimentProgress, QuizResult)
    └── routes/
        ├── auth.js         ← POST /api/auth/register, login, GET /me
        ├── user.js         ← GET /api/user/profile, stats
        ├── experiments.js  ← GET /api/experiments, POST progress
        └── quiz.js         ← POST /api/quiz/submit, GET history
```

---

## 🚀 Quick Start

### Frontend Only (No backend needed)
Just open `index.html` in any browser — all features work without a server.

### Full Stack Setup

**1. Prerequisites**
- Node.js 18+
- MongoDB (local or Atlas)

**2. Install Dependencies**
```bash
cd voltlab
npm install
```

**3. Configure Environment**
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

**4. Start Backend**
```bash
npm start         # Production
npm run dev       # Development (with nodemon auto-restart)
```

**5. Access**
Open `http://localhost:5000` in your browser.

---

## 🧩 Pages & Features

| Page | Features |
|------|----------|
| 🏠 Home | Animated circuit background, hero, features, testimonials, stats |
| 🧪 Virtual Lab | 5 experiments with live sliders, Chart.js graphs, circuit SVGs |
| 📥 Downloads | 12 PDFs, filterable by subject category |
| 🎮 Quiz | 3 quiz categories (30 questions), timer, instant score, viva prep |
| 👤 Dashboard | Login/Signup (JWT), progress tracking, quiz scores |
| 📞 About | Team info, tech stack, contact form |

---

## ⚙️ Tech Stack

**Frontend**
- Vanilla HTML5, CSS3, JavaScript (ES6+)
- Chart.js 4.4 — V-I graphs, impedance curves, transformer efficiency
- CSS Custom Properties — design system tokens
- Canvas API — animated circuit background
- Google Fonts: Orbitron + Space Mono + Exo 2

**Backend**
- Node.js 18 + Express 4
- MongoDB + Mongoose 8
- JSON Web Tokens (jsonwebtoken)
- bcryptjs — password hashing

---

## 🔐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login, returns JWT |
| GET | /api/auth/me | Get current user (requires Bearer token) |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/user/profile | User profile |
| GET | /api/user/stats | Progress & quiz stats |

### Experiments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/experiments | List all experiments |
| POST | /api/experiments/:id/progress | Save simulation progress |

### Quiz
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/quiz/submit | Submit quiz score |
| GET | /api/quiz/history | Past quiz results |
| GET | /api/quiz/leaderboard | Top students |

---

## 🧪 Experiments Included

1. **Ohm's Law** — V/I sliders, live resistance & power output, V-I characteristic graph
2. **Kirchhoff's Laws** — KCL/KVL verification, voltage bar chart
3. **RLC Circuit** — Impedance, resonance frequency, phase angle, Z-f curve
4. **Transformer Tests** — Turns ratio, efficiency, voltage regulation vs load chart
5. **Logic Gates** — AND/OR/NOT/NAND/NOR/XOR, SVG gate diagrams, live truth tables

---

## 📦 Production Deployment

### MongoDB Atlas
1. Create free cluster at mongodb.com/atlas
2. Whitelist your server IP
3. Update `MONGO_URI` in `.env`

<!-- ### Deploy to Railway / Render / Heroku
```bash
# Set environment variables in dashboard:
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_production_secret
NODE_ENV=production
``` -->

### Deploy to VPS (nginx + pm2)
```bash
npm install -g pm2
pm2 start backend/server.js --name voltlab
pm2 save
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--electric` | `#00b4ff` — primary accent |
| `--neon` | `#00ffcc` — success / output |
| `--plasma` | `#7b2fff` — advanced / special |
| `--bg-void` | `#030609` — deepest background |
| Font Display | Orbitron (headers, labels) |
| Font Mono | Space Mono (values, code) |
| Font Body | Exo 2 (body text) |

---

Built with ⚡ by the VoltLab Team
