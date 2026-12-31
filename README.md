# Ease-Learn

A full-stack **Computer Science & Applications** learning platform built with **React 19 + Vite 6**, **Express 5**, and **MongoDB** (Atlas or local).

## Requirements

- **Node.js** `>= 20.0.0` (required for Express 5, Vite 6, `node --test`, and `node --watch`)
- **npm** `>= 9`
- **MongoDB** — either a free **MongoDB Atlas** cluster or local MongoDB running on port `27017`

*(All JavaScript dependencies are managed via `package.json` and `package-lock.json` inside `backend/` and `ease-learn-frontend/`.)*

## Screenshots

### Hero Landing Page
![Ease-Learn Hero Landing Page](docs/screenshots/hero.png)

| Featured Learning Tracks | Full CS Course Catalog |
| :---: | :---: |
| ![Featured Learning Tracks](docs/screenshots/tracks.png) | ![All CS Courses Catalog](docs/screenshots/catalog.png) |

| Split-Screen Auth & Owl Mascot | Interactive Course Player |
| :---: | :---: |
| ![Ease-Learn Auth Page](docs/screenshots/auth.png) | ![Interactive Course Player](docs/screenshots/player.png) |

| 5-Question Graded Quiz | Tabbed Learner Profile |
| :---: | :---: |
| ![5-Question Graded Quiz](docs/screenshots/quiz.png) | ![Executive Learner Profile](docs/screenshots/profile.png) |

| Certificates Gallery | Executive Diploma Certificate |
| :---: | :---: |
| ![Certificates Gallery](docs/screenshots/certificates-gallery.png) | ![Diploma Certificate](docs/screenshots/certificate-diploma.png) |

## Features

- **Public Marketing Site:** Hero landing page with custom Ease-Learn logo and brain mascot, interactive workspace preview, live CS tracks, Why Ease-Learn bento grid, How It Works timeline, newsletter signup, and 2025 footer.
- **Live Navigation & Search:** Shared glass navbar with Tracks mega-menu, `Ctrl K` live course search, scroll progress indicator, and responsive mobile drawer.
- **Hardened Auth & Account Recovery:** bcrypt password hashing, `httpOnly` JWT cookie auth (plus Bearer compatibility), `tokenVersion` session revocation on password change, forgot/reset password flow (30-min SHA-256 hashed tokens), role-verified Admin Portal login, Helmet security headers, and rate limiting.
- **16 CS Courses (Beginner → Professional):** Search, filter by category & difficulty level, sort, inspect detailed syllabi, and enroll free.
- **Interactive Course Player, Knowledge Checks & 5-Question Quizzes (`/learn/:courseId`):** 80 detailed lessons with headings, lists, dark-navy code blocks, inline code, takeaways, **1 instant-feedback inline Knowledge Check per lesson**, and **5 server-graded quiz questions per course** (with answer-key protection & 60s retake cooldown on failed attempts).
- **Executive Certificates & Public Verification:** Diploma-grade gold/navy certificates with double borders, corner ornaments, watermark, academic seal, deterministic verification matrix emblem, landscape print-to-PDF CSS, one-click `Copy ID` / `Copy Verification URL`, gallery (`/certificates`), and public verification (`/verify/:code`).
- **Tabbed Learner Profile & Dashboard (`/profile`, `/dashboard`):** KPIs, recent completions, credential archive, bio counter, password strength meter, and optional recipient name sync on existing certificates.
- **Full Admin Console (`/admin`):** Live KPI overview, Course/Lesson/Knowledge-Check/Quiz CRUD with partial updates, soft-archive/restore (preserving issued certificates), Users & role toggles, Certificate verification/revocation, and Newsletter subscribers management.

## Tech Stack

- **Frontend:** React 19, React Router 7, Vite 6, Vitest 3, Testing Library, scoped CSS design system
- **Backend:** Node.js 20+, Express 5, Mongoose 8, bcryptjs, jsonwebtoken, cookie-parser, helmet, express-rate-limit, cors, dotenv, `node:test`
- **Database:** MongoDB Atlas (or local MongoDB)

## Project Structure

```text
Ease-Learn/
├── backend/
│   ├── middleware/       # JWT cookie/bearer auth, RBAC, error handling
│   ├── models/           # User, Course, Enrollment, Certificate, NewsletterSubscriber
│   ├── routes/           # auth, user, courses, certificates, newsletter, admin
│   ├── seedData/         # 16 CS courses + 80 lessons + 80 checks + 80 quiz Qs
│   ├── tests/            # Backend unit tests (node --test)
│   ├── utils/            # Validators, URL sanitizer, pagination, progress calc
│   ├── seed.js           # Idempotent seeder preserving lesson & quiz _id values
│   ├── server.js         # Hardened Express API entry point
│   └── .env.example      # Backend environment template
├── ease-learn-frontend/
│   ├── public/           # logo.png, manifest.json, robots.txt
│   ├── src/
│   │   ├── admin/        # Admin layout, course/lesson/check/quiz form & pages
│   │   ├── api/          # Fetch client (cookie credentials, 401 session event)
│   │   ├── assets/       # Logo and transparent mascot PNGs
│   │   ├── components/   # Navbar, Footer, DiplomaCard, ErrorBoundary, CourseIcon
│   │   ├── context/      # AuthContext (cookie session + global 401 listener)
│   │   └── pages/        # Landing, Auth, ForgotPassword, Dashboard, Courses, Player, Profile, Certificates, Verify, 404
│   ├── index.html        # Vite root HTML
│   ├── vite.config.js    # Vite dev proxy + Vitest jsdom config
│   └── .env.example      # Frontend environment template
├── docs/
│   └── screenshots/      # Portfolio README screenshots
├── .gitignore
├── LICENSE
└── README.md
```

## Local Setup

### 1. Backend
```powershell
cd backend
npm install
Copy-Item .env.example .env
# Edit backend/.env with your MongoDB URI and a strong JWT_SECRET (>= 32 chars)
npm run seed   # Syncs 16 CS courses (80 lessons, 80 checks, 80 quiz Qs) with stable IDs
npm start      # Connects to MongoDB first, then listens on http://localhost:5000
```

Generate a strong `JWT_SECRET`:
```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 2. Frontend
```powershell
cd ease-learn-frontend
npm install
npm run dev    # Runs http://localhost:3000 (proxies /api to http://localhost:5000)
```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `PORT` | No | `5000` | HTTP port for the Express API |
| `NODE_ENV` | No | `development` | Set to `production` when deployed (enables `Secure` + `SameSite=None` cookies and `trust proxy`) |
| `MONGO_URI` | Yes | `mongodb://127.0.0.1:27017/ease-learn` | MongoDB Atlas or local connection URI (`MONGODB_URI` is also accepted) |
| `DB_NAME` | No | `ease-learn` | Target MongoDB database name |
| `JWT_SECRET` | Yes | — | Signing secret, **minimum 32 characters** (server exits on startup if missing/weak) |
| `CLIENT_ORIGIN` | No | `http://localhost:3000` | Comma-separated allowed frontend origin(s) for CORS |
| `ADMIN_NAME` | Seed only | `Ease-Learn Admin` | Display name for the seeded admin account |
| `ADMIN_EMAIL` | Seed only | — | Email for the initial seeded admin account |
| `ADMIN_PASSWORD` | Seed only | — | Password for the initial seeded admin account |

### Frontend (`ease-learn-frontend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_URL` | No | `/api` | Deployed backend API URL (e.g. `https://api.example.com/api`). In local dev, Vite proxies `/api` to `http://localhost:5000`. |

## Available Scripts & Tests

| Location | Command | Purpose |
|---|---|---|
| `backend/` | `npm start` | Start API server (`node server.js`) |
| `backend/` | `npm run dev` | Start API with watch reload (`node --watch server.js`) |
| `backend/` | `npm run seed` | Idempotently sync 16 CS courses (+ optional admin) with stable IDs |
| `backend/` | `npm test` | Run backend unit tests (`node --test`) |
| `ease-learn-frontend/` | `npm run dev` / `start` | Start Vite dev server on port `3000` |
| `ease-learn-frontend/` | `npm run build` | Build production bundle into `build/` |
| `ease-learn-frontend/` | `npm run preview` | Preview production build locally on port `3000` |
| `ease-learn-frontend/` | `npm test` | Run Vitest suite (`vitest run`) |

## Key API Endpoints

| Group | Endpoints |
|---|---|
| Health | `GET /api/health` |
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/auth/me` |
| User | `GET /api/user/dashboard`, `GET /api/user/profile`, `PUT /api/user/profile`, `PUT /api/user/password` |
| Courses | `GET /api/courses` (paginated), `GET /api/courses/:id`, `POST /api/courses/:id/enroll`, `GET /api/courses/:id/learn`, `POST /api/courses/:id/lessons/:lessonId/toggle`, `POST /api/courses/:id/quiz/submit` |
| Certificates | `GET /api/certificates`, `GET /api/certificates/:id`, `GET /api/certificates/verify/:code` |
| Newsletter | `POST /api/newsletter`, `GET /api/newsletter` (admin, paginated), `DELETE /api/newsletter/:id` (admin) |
| Admin | `GET /api/admin/dashboard`, `GET/POST/PUT/DELETE /api/admin/courses`, `PATCH /api/admin/courses/:id/restore`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/role`, `GET/DELETE /api/admin/certificates` |

## Security & Production Deployment Checklist

- Set `NODE_ENV=production`, a unique 48-byte hex `JWT_SECRET`, and exact HTTPS `CLIENT_ORIGIN` on the backend host.
- Set `VITE_API_URL` on the frontend host before running `npm run build`.
- Never commit `.env` files (already ignored by root `.gitignore`).
- In local dev without SMTP configured, forgot-password reset URLs print to the backend server console only (never returned in HTTP responses). Wire an email provider (e.g., Resend, SendGrid, SES) before enabling self-service password resets in production.
- Soft-archiving courses preserves issued certificates and public `/verify/:code` links.
- Note: When ready for a major upgrade, plan a Mongoose `8 → 9` update to resolve the remaining transitive `mongodb` driver audit advisory reported in `backend/`.

## License

This project is licensed under the MIT License.

© 2025 Ease-Learn.
