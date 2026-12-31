<div align="center">

<img src="ease-learn-frontend/public/logo.png" alt="Ease-Learn Logo" width="72" />

# Ease-Learn

**Full-Stack Computer Science Learning Management System**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=0b1f3a)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%208-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-0066cc.svg)](LICENSE)

</div>

---

## Overview

**Ease-Learn** is a full-stack Computer Science & Applications learning platform engineered on the MERN stack. It delivers structured learning tracks, interactive lesson workspaces with inline knowledge checks, server-graded assessments, verifiable completion certificates, and a role-protected administration console.

## Key Capabilities

- **Curriculum & Discovery:** 16 CS tracks across Beginner, Intermediate, Advanced, and Professional tiers with server-backed search (`Ctrl K`), category/level filtering, sorting, and pagination.
- **Interactive Learning Workspace:** Structured lessons with code blocks and takeaways, instant-feedback inline knowledge checks, persistent completion tracking, and automatic progress calculation.
- **Server-Graded Assessments:** 5-question graded quizzes per course with answer-key protection on failed attempts and a 60-second retake cooldown.
- **Verifiable Credentials:** Automatic certificate issuance on course completion, printable landscape diploma view, unique credential IDs (`EL-YYYY-XXXXXXXX`), deterministic verification matrix emblem, and public lookup via `/verify/:code`.
- **Learner & Admin Portals:** Tabbed learner profile and dashboard, credential management, course/lesson/quiz CRUD with soft-archiving (preserving issued certificates), role management, certificate revocation, and newsletter administration.
- **Hardened Security Layer:** `httpOnly` JWT cookie authentication, `tokenVersion`-based session revocation on password change, SHA-256 hashed password reset tokens, bcrypt password hashing, Helmet headers, rate limiting, and strict URL sanitization.

## System Architecture

```mermaid
flowchart LR
  subgraph Client["Frontend (React 19 + Vite 6)"]
    UI["Public Site, Catalog & Verify"]
    Player["Learner Workspace, Profile & Diplomas"]
    AdminUI["Admin Console"]
    API["Fetch API Client (credentials: include)"]
    UI --> API
    Player --> API
    AdminUI --> API
  end

  subgraph Server["Backend API (Node.js 20+ / Express 5)"]
    SEC["Security Middleware<br/>Helmet · CORS · Rate Limit · Cookies"]
    AUTH["Auth & RBAC<br/>JWT Verification · tokenVersion"]
    ROUTES["REST Routes<br/>Auth · User · Courses · Certificates · Newsletter · Admin"]
    SEC --> AUTH --> ROUTES
  end

  subgraph DB["Database (MongoDB / Mongoose 8)"]
    U[("Users")]
    C[("Courses & Assessments")]
    E[("Enrollments & Progress")]
    CERT[("Certificates")]
    N[("Newsletter Subscribers")]
  end

  API -- "HTTPS / JSON" --> SEC
  ROUTES --> U
  ROUTES --> C
  ROUTES --> E
  ROUTES --> CERT
  ROUTES --> N
```

## Application Preview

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

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, React Router 7, Vite 6, Scoped CSS |
| Backend | Node.js 20+, Express 5, Mongoose 8, JWT, bcryptjs, Helmet, `express-rate-limit`, `cookie-parser`, CORS |
| Database | MongoDB (Atlas or local instance) |
| Testing | Vitest 3, React Testing Library, `jsdom`, Node.js built-in test runner (`node --test`) |

## Project Structure

```text
Ease-Learn/
├── backend/
│   ├── middleware/       # Authentication, RBAC, and centralized error handling
│   ├── models/           # Mongoose schemas (User, Course, Enrollment, Certificate, NewsletterSubscriber)
│   ├── routes/           # REST API route handlers
│   ├── seedData/         # Structured CS curriculum and assessment banks
│   ├── tests/            # Backend unit tests
│   ├── utils/            # Validation, URL sanitization, pagination, and progress helpers
│   ├── seed.js           # Idempotent database seeder preserving embedded IDs
│   ├── server.js         # API server bootstrap and middleware pipeline
│   └── .env.example
├── ease-learn-frontend/
│   ├── public/           # Static assets, web manifest, and robots.txt
│   ├── src/
│   │   ├── admin/        # Admin layout, course/assessment builder, and management views
│   │   ├── api/          # HTTP client with cookie auth and 401 session handling
│   │   ├── assets/       # Brand mark and visual assets
│   │   ├── components/   # Navbar, Footer, DiplomaCard, ErrorBoundary, CourseIcon
│   │   ├── context/      # Authentication state provider
│   │   └── pages/        # Public, learner, assessment, profile, and credential pages
│   ├── index.html
│   ├── vite.config.js
│   └── .env.example
├── docs/screenshots/     # Application preview assets
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- **Node.js** `>= 20.0.0`
- **npm** `>= 9.0.0`
- **MongoDB** (Atlas cluster or local MongoDB instance)

### 1. Backend Setup

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Generate a cryptographically strong signing secret for `JWT_SECRET`:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Configure `backend/.env`, seed the database, and start the API server:

```powershell
npm run seed
npm start
```

### 2. Frontend Setup

```powershell
cd ease-learn-frontend
npm install
npm run dev
```

The Vite development server runs on `http://localhost:3000` and proxies `/api` requests to `http://localhost:5000`.

## Configuration

### Backend (`backend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `PORT` | No | `5000` | API server listening port |
| `NODE_ENV` | No | `development` | Runtime mode (`production` enables `Secure` / `SameSite=None` cookies and `trust proxy`) |
| `MONGO_URI` | Yes | `mongodb://127.0.0.1:27017/ease-learn` | MongoDB connection string (`MONGODB_URI` also supported) |
| `DB_NAME` | No | `ease-learn` | Target database name |
| `JWT_SECRET` | Yes | — | Token signing key (minimum 32 characters; enforced on startup) |
| `CLIENT_ORIGIN` | No | `http://localhost:3000` | Comma-separated allowed CORS origins |
| `ADMIN_NAME` | Seed only | `Ease-Learn Admin` | Initial administrator display name |
| `ADMIN_EMAIL` | Seed only | — | Initial administrator email |
| `ADMIN_PASSWORD` | Seed only | — | Initial administrator password |

### Frontend (`ease-learn-frontend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_URL` | No | `/api` | Base URL for backend API requests in production builds |

## API Reference

| Domain | Method & Endpoint | Access |
|---|---|---|
| Health | `GET /api/health` | Public |
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/auth/me` | Public / Auth |
| User | `GET /api/user/dashboard`, `GET /api/user/profile`, `PUT /api/user/profile`, `PUT /api/user/password` | Authenticated |
| Courses | `GET /api/courses`, `GET /api/courses/:id`, `POST /api/courses/:id/enroll`, `GET /api/courses/:id/learn`, `POST /api/courses/:id/lessons/:lessonId/toggle`, `POST /api/courses/:id/quiz/submit` | Public / Enrolled |
| Certificates | `GET /api/certificates`, `GET /api/certificates/:id`, `GET /api/certificates/verify/:code` | Auth / Public |
| Newsletter | `POST /api/newsletter`, `GET /api/newsletter`, `DELETE /api/newsletter/:id` | Public / Admin |
| Admin | `GET /api/admin/dashboard`, `GET/POST/PUT/DELETE /api/admin/courses`, `PATCH /api/admin/courses/:id/restore`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/role`, `GET/DELETE /api/admin/certificates` | Admin |

## Testing & Build

```powershell
# Backend unit tests
cd backend
npm test

# Frontend tests & production build
cd ease-learn-frontend
npm test
npm run build
```

## Security Architecture

- **Session Management:** Signed JWTs delivered via `httpOnly` cookies (`SameSite=Lax` in dev, `SameSite=None; Secure` in production) with `tokenVersion` invalidation on password change or reset.
- **Credential Protection:** Passwords hashed with bcrypt; password reset tokens stored as SHA-256 hashes with 30-minute expiration.
- **Request & Input Hardening:** Helmet security headers, strict origin allowlisting, tiered rate limiters across auth/API/newsletter endpoints, bounded quiz index validation, and `http:`/`https:`-only URL sanitization.
- **Data Integrity:** Course deletion performs soft-archiving so issued certificates and public verification links remain valid; database seeding preserves existing embedded lesson and quiz identifiers.
- **Fail-Fast Startup:** API validates `JWT_SECRET` strength and establishes the MongoDB connection before accepting HTTP traffic.

## License

This project is licensed under the [MIT License](LICENSE).
