<div align="center">

<img src="ease-learn-frontend/public/logo.png" alt="Ease-Learn Logo" width="76" />

# Ease-Learn

**Full-Stack MERN Computer Science Learning Management System**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=0b1f3a)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%208-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Vitest](https://img.shields.io/badge/Testing-Vitest%20%2B%20Node%20Test-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-0066cc.svg)](LICENSE)

<!-- 2. Repository Links -->
[Repository](https://github.com/shreyar29/Ease-Learn) · [Report Issue](https://github.com/shreyar29/Ease-Learn/issues) · [Pull Requests](https://github.com/shreyar29/Ease-Learn/pulls) · [License](LICENSE)

</div>

---

## Overview

**Ease-Learn** is a full-stack Computer Science & Applications learning management system built on the MERN stack. It provides structured technical learning tracks, an interactive lesson workspace with inline knowledge checks, server-graded assessments, verifiable diploma-grade completion certificates, and a role-protected administration console.

## Project Highlights

| Metric / Capability | Detail |
|---|---|
| Structured CS Curriculum | 16 courses across Beginner, Intermediate, Advanced, and Professional levels |
| Lesson Depth | 80 formatted lessons with headings, callouts, lists, and code blocks |
| Formative Assessments | 80 inline lesson knowledge checks with instant feedback |
| Summative Assessments | 80 server-graded quiz questions (5 per course) with retry cooldown |
| Credential Verification | Unique credential IDs (`EL-YYYY-XXXXXXXX`) with public lookup via `/verify/:code` |
| Modern Tooling | React 19 + Vite 6 + Vitest 3 frontend with Express 5 + Mongoose 8 backend |

## Key Features

- **Course Discovery & Live Search:** Browse 16 CS tracks with server-backed search (`Ctrl K`), category and difficulty filtering, sorting, and pagination.
- **Interactive Learning Workspace:** Read structured technical lessons, test understanding with inline knowledge checks, track persistent completion state, and resume from the last active lesson.
- **Server-Graded Assessments:** Complete 5-question quizzes per course with answer-key protection on failed attempts and a 60-second retake cooldown (`HTTP 429`).
- **Verifiable Credentials:** Automatically unlock diploma-grade completion certificates at 100% progress, print or save as landscape PDF, copy credential IDs or verification URLs, and verify publicly.
- **Learner Dashboard & Profile:** Monitor enrolled courses, completion metrics, quiz averages, account details, password strength, and earned credentials from a tabbed workspace.
- **Administration Console:** Manage courses, lessons, knowledge checks, and quizzes via partial-update APIs; soft-archive and restore courses without breaking issued certificates; manage user roles, revoke certificates, and administer newsletter subscribers.

## Application Screenshots

### Landing Page
![Landing Page](docs/screenshots/hero.png)

| Featured Learning Tracks | Course Catalog |
| :---: | :---: |
| ![Featured Learning Tracks](docs/screenshots/tracks.png) | ![Course Catalog](docs/screenshots/catalog.png) |

| Learner Authentication | Interactive Lesson Player |
| :---: | :---: |
| ![Learner Authentication](docs/screenshots/auth.png) | ![Interactive Lesson Player](docs/screenshots/player.png) |

| Graded Course Assessment | Learner Profile |
| :---: | :---: |
| ![Graded Course Assessment](docs/screenshots/quiz.png) | ![Learner Profile](docs/screenshots/profile.png) |

| Credentials Gallery | Verifiable Diploma Certificate |
| :---: | :---: |
| ![Credentials Gallery](docs/screenshots/certificates-gallery.png) | ![Verifiable Diploma Certificate](docs/screenshots/certificate-diploma.png) |

## System Architecture

```mermaid
flowchart LR
  subgraph Client["Frontend SPA (React 19 + Vite 6)"]
    Public["Landing, Catalog & Public Verify"]
    Learner["Player, Assessment, Profile & Diplomas"]
    AdminUI["Admin Console"]
    Http["Fetch API Client (credentials: include)"]
    Public --> Http
    Learner --> Http
    AdminUI --> Http
  end

  subgraph Server["REST API (Node.js 20+ / Express 5)"]
    Sec["Security Pipeline<br/>Helmet · CORS · Rate Limit · Cookies"]
    Auth["Auth & RBAC<br/>JWT · tokenVersion · Role Guard"]
    Routes["Route Modules<br/>Auth · User · Courses · Certificates · Newsletter · Admin"]
    Sec --> Auth --> Routes
  end

  subgraph DB["Persistence (MongoDB / Mongoose 8)"]
    Users[("Users")]
    Courses[("Courses & Quizzes")]
    Enrollments[("Enrollments & Progress")]
    Certificates[("Certificates")]
    Newsletter[("Newsletter Subscribers")]
  end

  Http -- "HTTPS / JSON" --> Sec
  Routes --> Users
  Routes --> Courses
  Routes --> Enrollments
  Routes --> Certificates
  Routes --> Newsletter
```

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, React Router 7, Vite 6, Scoped CSS |
| Backend | Node.js 20+, Express 5, Mongoose 8, JWT, bcryptjs, Helmet, `express-rate-limit`, `cookie-parser`, CORS, dotenv |
| Database | MongoDB (Atlas or local instance) |
| Testing | Vitest 3, React Testing Library, `jsdom`, Node.js built-in test runner (`node --test`) |

## Project Structure

```text
Ease-Learn/
├── backend/
│   ├── middleware/       # Authentication, RBAC, and centralized error handling
│   ├── models/           # User, Course, Enrollment, Certificate, NewsletterSubscriber
│   ├── routes/           # REST API endpoints by domain
│   ├── seedData/         # Curriculum, knowledge checks, and quiz banks
│   ├── tests/            # Backend unit tests
│   ├── utils/            # Validation, URL sanitization, pagination, and progress logic
│   ├── seed.js           # Idempotent seeder preserving embedded IDs
│   ├── server.js         # API server bootstrap and middleware pipeline
│   ├── package.json
│   └── .env.example
├── ease-learn-frontend/
│   ├── public/           # Static assets, manifest, and robots.txt
│   ├── src/
│   │   ├── admin/        # Admin layout, course/assessment builder, and management views
│   │   ├── api/          # HTTP client with cookie credentials and 401 session event
│   │   ├── assets/       # Brand mark and illustrations
│   │   ├── components/   # Navbar, Footer, DiplomaCard, ErrorBoundary, CourseIcon
│   │   ├── context/      # AuthContext session provider
│   │   └── pages/        # Public, learner, assessment, profile, and credential pages
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
├── docs/screenshots/     # Application preview screenshots
├── .gitignore
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- **Node.js** `>= 20.0.0`
- **npm** `>= 9.0.0`
- **MongoDB** (Atlas cluster or local MongoDB on port `27017`)

### 1. Clone the Repository

```powershell
git clone https://github.com/shreyar29/Ease-Learn.git
cd Ease-Learn
```

### 2. Configure & Start Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Generate a strong `JWT_SECRET` (minimum 32 characters):

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Update `backend/.env`, seed the database, and start the server:

```powershell
npm run seed
npm start
```

### 3. Configure & Start Frontend

```powershell
cd ../ease-learn-frontend
npm install
npm run dev
```

The application is served at `http://localhost:3000` with `/api` proxied to `http://localhost:5000`.

## Environment Configuration

### Backend (`backend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `PORT` | No | `5000` | HTTP port for the Express API |
| `NODE_ENV` | No | `development` | Runtime mode (`production` enables `Secure` / `SameSite=None` cookies and `trust proxy`) |
| `MONGO_URI` | Yes | `mongodb://127.0.0.1:27017/ease-learn` | MongoDB connection string (`MONGODB_URI` also supported) |
| `DB_NAME` | No | `ease-learn` | Target MongoDB database name |
| `JWT_SECRET` | Yes | — | Token signing secret (minimum 32 characters; enforced at startup) |
| `CLIENT_ORIGIN` | No | `http://localhost:3000` | Comma-separated allowed CORS origins |
| `ADMIN_NAME` | Seed only | `Ease-Learn Admin` | Display name for the seeded admin account |
| `ADMIN_EMAIL` | Seed only | — | Email for the seeded admin account |
| `ADMIN_PASSWORD` | Seed only | — | Password for the seeded admin account |

### Frontend (`ease-learn-frontend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_URL` | No | `/api` | Deployed backend API base URL (uses Vite proxy `/api` in development) |

## API Documentation

| Domain | Endpoints | Access |
|---|---|---|
| Health | `GET /api/health` | Public |
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/auth/me` | Public / Auth |
| User | `GET /api/user/dashboard`, `GET /api/user/profile`, `PUT /api/user/profile`, `PUT /api/user/password` | Authenticated |
| Courses | `GET /api/courses` (paginated), `GET /api/courses/:id`, `POST /api/courses/:id/enroll`, `GET /api/courses/:id/learn`, `POST /api/courses/:id/lessons/:lessonId/toggle`, `POST /api/courses/:id/quiz/submit` | Public / Enrolled |
| Certificates | `GET /api/certificates`, `GET /api/certificates/:id`, `GET /api/certificates/verify/:code` | Auth / Public |
| Newsletter | `POST /api/newsletter`, `GET /api/newsletter` (paginated), `DELETE /api/newsletter/:id` | Public / Admin |
| Admin | `GET /api/admin/dashboard`, `GET/POST/PUT/DELETE /api/admin/courses`, `PATCH /api/admin/courses/:id/restore`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/role`, `GET/DELETE /api/admin/certificates` | Admin |

## Testing

```powershell
# Backend unit tests (validators, URL sanitizer, pagination, progress calc, schema projections)
cd backend
npm test

# Frontend component & integration tests (Vitest + Testing Library)
cd ease-learn-frontend
npm test

# Production build verification
npm run build
```

## Security Architecture

- **Cookie-Based JWT Sessions:** Tokens are issued inside `httpOnly` cookies (`SameSite=Lax` in development, `SameSite=None; Secure` in production) alongside Bearer header compatibility.
- **Session Revocation:** Every token encodes a `tokenVersion` claim; password updates and password resets increment it to invalidate all prior sessions.
- **Password Recovery:** Reset tokens are SHA-256 hashed before persistence with a 30-minute expiration window. Responses avoid email enumeration.
- **HTTP & Input Hardening:** Helmet security headers, strict CORS origin allowlisting, tiered rate limiters across auth/API/newsletter routes, bounded quiz option validation, and `http:`/`https:`-only URL sanitization.
- **Data Integrity & Fail-Fast Startup:** Course deletion performs soft-archiving to preserve issued certificates and public verification URLs; the server verifies `JWT_SECRET` strength and connects to MongoDB before listening.

## Deployment

### Backend (Render / Railway / Fly.io)
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Configure `NODE_ENV=production`, `MONGO_URI`, `DB_NAME`, `JWT_SECRET`, and exact HTTPS `CLIENT_ORIGIN`.

### Frontend (Vercel / Netlify)
- Root directory: `ease-learn-frontend`
- Build command: `npm run build`
- Output directory: `build`
- Configure `VITE_API_URL` pointing to your deployed API base URL (e.g., `https://api.example.com/api`).

## Contributing

Contributions are welcome:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/your-feature`).
3. Commit your changes with clear conventional commit messages.
4. Ensure backend and frontend tests pass (`npm test` in both directories).
5. Open a pull request.

## License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

**Developed by [Shreya R](https://github.com/shreyar29)**

</div>
