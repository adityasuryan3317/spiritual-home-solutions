# Spiritual Home Solutions — Backend REST API 🏠

Production-grade Express 5 + TypeScript + MongoDB backend powering the **Spiritual Home Solutions** luxury furniture & modular interiors lead conversion platform.

---

## 🛠️ Tech Stack & Verified Dependencies

Built strictly adhering to the production guidelines in `instructions.md`:

- **Runtime:** Node.js (Active LTS)
- **Framework:** Express `^5.2.1`
- **Language:** TypeScript `^5.7.3` (Strict mode enabled)
- **Database & ODM:** MongoDB Atlas + Mongoose `^9.9.3`
- **Validation:** Zod `^3.24.2` (Runtime environment & Request payloads)
- **Security & Headers:** Helmet `^8.3.0` + CORS `^2.8.6`
- **Authentication:** JWT (`jsonwebtoken ^9.0.3`) + `bcryptjs ^3.0.3`
  - Access Token: 15-minute lifespan (`Authorization: Bearer <token>`)
  - Refresh Token: 7-day lifespan (`HttpOnly; Secure; SameSite=Strict` cookie with automatic rotation & breach detection)
- **Rate Limiting:** `express-rate-limit ^8.6.2` (Global + Strict Auth limiting)
- **Injection Defense:** `express-mongo-sanitize ^2.2.0`
- **Logging:** Winston `^3.19.0` with sensitive data redaction + Morgan `^1.11.0`

---

## 📂 Modular Architecture

```
backend/
├── src/
│   ├── server.ts                       # Entry point: DB connect → listen → graceful shutdown
│   ├── app.ts                          # Express middleware chain & route mounting
│   ├── config/
│   │   ├── env.ts                      # Zod-validated environment config (fails fast on startup)
│   │   └── db.ts                       # Mongoose connection manager
│   ├── middleware/
│   │   ├── requireAuth.ts              # Bearer JWT verification & session attachment
│   │   ├── validate.ts                 # Zod validation middleware factory
│   │   ├── roleGuard.ts                # Role-based access control
│   │   └── errorHandler.ts             # Central error handler with standard JSON responses
│   ├── modules/
│   │   ├── auth/                       # Login, refresh rotation, logout
│   │   ├── users/                      # User profile & session management
│   │   ├── leads/                      # Price estimator, consultations, studio visits, CSV export
│   │   └── projects/                   # Real showcase case studies & CRUD
│   ├── utils/
│   │   ├── jwt.ts                      # Sign & verify access/refresh tokens
│   │   ├── tokenCompare.ts             # crypto.timingSafeEqual comparison
│   │   ├── ownershipCheck.ts           # IDOR prevention helper
│   │   └── logger.ts                   # Winston structured logger
│   └── types/
│       └── express.d.ts                # Express Request typing augmentation
├── scripts/
│   └── seedAdmin.ts                    # Admin user & sample project showcase seeder
├── postman/
│   ├── collection.json                 # Complete Postman test collection
│   └── environment.json                # Postman environment template
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and adjust database/secret settings:
```bash
cp .env.example .env
```

### 3. Seed Initial Admin & Case Studies
```bash
npm run seed:admin
```
Default Admin credentials seeded:
- **Email:** `admin@spiritualhomesolutions.com`
- **Password:** `AdminSecurePassword123!`

### 4. Run Development Server
```bash
npm run dev
```

### 5. Typecheck & Build
```bash
npm run typecheck
npm run build
npm start
```

---

## 📡 API Endpoints Master Reference

### Health & Readiness
- `GET /health` — Liveness status (Public, unthrottled)
- `GET /ready` — Readiness check verifying MongoDB connectivity

### Authentication (`/api/v1/auth`)
- `POST /api/v1/auth/login` — Authenticate admin, issues Access JWT & sets HttpOnly Refresh cookie
- `POST /api/v1/auth/refresh` — Rotates refresh token & issues fresh Access JWT
- `POST /api/v1/auth/logout` — Invalidate active session & clear cookie (Auth required)

### User Profile (`/api/v1/users`)
- `GET /api/v1/users/me` — Retrieve current authenticated admin profile (Auth required)

### Leads & Conversion Funnel (`/api/v1/leads`)
- `POST /api/v1/leads/calculate` — Live price estimator calculation & lead capture
- `POST /api/v1/leads/consultation` — Book a free home interior consultation appointment
- `POST /api/v1/leads/studio-visit` — Book an experience center / studio visit
- `GET /api/v1/leads` — View paginated, filterable lead pipeline (Admin required)
- `PATCH /api/v1/leads/:id` — Update lead status & internal notes (Admin required)
- `DELETE /api/v1/leads/:id` — Soft-delete lead record (Admin required)
- `GET /api/v1/leads/export` — Download all leads as RFC 4180 UTF-8 CSV (Admin required)

### Project Case Studies (`/api/v1/projects`)
- `GET /api/v1/projects` — Filterable public case studies gallery (BHK, category, budget, city)
- `GET /api/v1/projects/:id` — Get single project details (Public)
- `POST /api/v1/projects` — Create new case study showcase (Admin required)
- `PATCH /api/v1/projects/:id` — Update case study details (Admin required)
- `DELETE /api/v1/projects/:id` — Soft-delete case study (Admin required)

---

## 🔒 Security Measures Implemented

1. **Strict Zod Environment Validation**: The app refuses to start if secrets or variables are missing or malformed.
2. **Refresh Token Rotation & Breach Detection**: Every refresh generates a new token and revokes the old one. If an old token is reused, all sessions for that user are immediately terminated.
3. **Timing-Safe Equality Checks**: `crypto.timingSafeEqual` is used for token comparisons to defeat timing attacks.
4. **Brute Force Account Lockout**: Accounts are automatically locked for 15 minutes after 5 consecutive failed login attempts.
5. **NoSQL Injection Defense**: `express-mongo-sanitize` strips `$` and `.` from payloads.
6. **Payload Guard**: JSON body size is limited to 10kb to avoid memory starvation.
7. **Soft-Delete Architecture**: Critical records use `isDeleted` and `deletedAt` filters.
