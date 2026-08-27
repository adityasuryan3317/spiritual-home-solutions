# Spiritual Home Solutions — Backend API Documentation

> **Version:** 1.0.0 · **Base URL (dev):** `http://localhost:5001` · **Prefix:** `/api/v1`  
> **Runtime:** Node.js + Express + TypeScript · **Database:** MongoDB (Mongoose)  
> **Auth strategy:** JWT (short-lived access token + httpOnly refresh cookie, rotation on every refresh)

---

## Table of Contents

1. [Getting Started](#1-getting-started)
2. [Architecture Overview](#2-architecture-overview)
3. [Authentication & Authorization](#3-authentication--authorization)
4. [Global Request Rules](#4-global-request-rules)
5. [Rate Limiting](#5-rate-limiting)
6. [Universal Response Envelope](#6-universal-response-envelope)
7. [Global Error Codes](#7-global-error-codes)
8. [Data Models / Schemas](#8-data-models--schemas)
9. [API Reference](#9-api-reference)
   - [Health](#91-health-endpoints)
   - [Auth](#92-auth-endpoints)
   - [Users](#93-user-endpoints)
   - [Leads — Public](#94-leads--public-conversion-endpoints)
   - [Leads — Admin](#95-leads--admin-pipeline-endpoints)
   - [Projects — Public](#96-projects--public-case-studies-endpoints)
   - [Projects — Admin](#97-projects--admin-management-endpoints)
10. [Pricing Engine](#10-pricing-engine)
11. [Security Architecture](#11-security-architecture)
12. [Environment Variables Reference](#12-environment-variables-reference)
13. [Development Setup](#13-development-setup)
14. [Changelog](#14-changelog)

---

## 1. Getting Started

### Quickstart — Make your first API call (< 2 min)

```bash
# 1. Check server is alive
curl http://localhost:5001/health

# 2. Login and grab the access token
curl -c cookies.txt -s -X POST http://localhost:5001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@spiritualhomesolutions.com","password":"AdminSecurePassword123!"}' \
  | jq '.data.accessToken'

# 3. Call a protected endpoint using the token
curl -H "Authorization: Bearer <TOKEN_HERE>" \
  "http://localhost:5001/api/v1/leads?page=1&limit=5"
```

### Environments

| Environment | Base URL                          |
|-------------|-----------------------------------|
| Development | `http://localhost:5001`           |
| Production  | Set `BASE_URL` in your deployment |

---

## 2. Architecture Overview

```
Client
  │
  ├── Public routes (no auth)
  │     ├── GET  /health, /ready
  │     ├── POST /api/v1/auth/login
  │     ├── POST /api/v1/leads/calculate
  │     ├── POST /api/v1/leads/consultation
  │     ├── POST /api/v1/leads/studio-visit
  │     ├── GET  /api/v1/projects
  │     └── GET  /api/v1/projects/:id
  │
  └── Protected routes (requireAuth → roleGuard)
        ├── POST /api/v1/auth/logout
        ├── POST /api/v1/auth/refresh   (cookie-only, no Bearer)
        ├── GET  /api/v1/users/me
        ├── GET  /api/v1/leads          [admin, superadmin]
        ├── PATCH /api/v1/leads/:id     [admin, superadmin]
        ├── DELETE /api/v1/leads/:id    [admin, superadmin]
        ├── GET  /api/v1/leads/export   [admin, superadmin]
        ├── POST /api/v1/projects       [admin, superadmin]
        ├── PATCH /api/v1/projects/:id  [admin, superadmin]
        └── DELETE /api/v1/projects/:id [admin, superadmin]

Middleware stack (in order):
  helmet → cors → json/urlencoded → cookieParser
  → noSqlSanitize → morgan → rateLimit
  → routes → 404 handler → errorHandler
```

### Module Structure

```
src/
├── app.ts                  # Express app, middleware, route mounting
├── server.ts               # HTTP server entry point, DB connect
├── config/
│   └── env.ts              # Validated env vars via Zod
├── middleware/
│   ├── errorHandler.ts     # Central error handler
│   ├── requireAuth.ts      # JWT verification + user hydration
│   ├── roleGuard.ts        # Role-based access control
│   ├── sanitize.ts         # NoSQL injection prevention
│   └── validate.ts         # Zod request validation
├── modules/
│   ├── auth/               # Login, refresh, logout
│   ├── leads/              # Lead capture + pipeline management
│   ├── projects/           # Case studies CRUD
│   └── users/              # User profile
└── utils/
    ├── jwt.ts              # Sign/verify access & refresh tokens
    └── logger.ts           # Structured logger
```

---

## 3. Authentication & Authorization

### Token Flow

```
[Login] ──► accessToken (15 min, in response body)
       └──► refreshToken (7 days, httpOnly cookie: "refreshToken")

[Protected Request]
  Authorization: Bearer <accessToken>

[Token Expired → Refresh]
  POST /api/v1/auth/refresh
  Cookie: refreshToken=<value>     ← sent automatically by browser
  ◄── New accessToken + rotated refreshToken cookie

[Logout]
  POST /api/v1/auth/logout
  Authorization: Bearer <accessToken>
  ◄── Clears cookie + nullifies DB refreshToken
```

### User Roles

| Role | Permissions |
|------|-------------|
| `admin` | Read/write leads, read/write projects, own profile |
| `superadmin` | All admin permissions (same in current version) |

### Account Lock Policy

- **5 consecutive failed logins** → account locked for **15 minutes**
- Lock resets automatically after the lock window expires
- Successful login resets the attempt counter immediately

### Sending the Access Token

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 4. Global Request Rules

| Rule | Detail |
|------|--------|
| Content-Type | `application/json` for all POST/PATCH requests |
| Body size limit | `10 KB` maximum |
| ID format | MongoDB ObjectId — 24-character hex string |
| Soft-delete | Records are never hard-deleted; `isDeleted: true` is set instead |
| Timestamps | All responses use ISO 8601 UTC (e.g., `2026-08-21T09:00:00.000Z`) |
| NoSQL injection | All `$` and `.` characters stripped from request inputs |

---

## 5. Rate Limiting

| Scope | Window | Max Requests | Applies To |
|-------|--------|--------------|------------|
| Global | 1 minute | 100 | All `/api/*` routes |
| Auth | 1 minute | 10 | `/api/v1/auth/*` |

**Headers returned on every response:**

```
RateLimit-Limit: 100
RateLimit-Remaining: 87
RateLimit-Reset: 1724233260
```

**Rate limit exceeded response (`429`):**

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests, please try again later."
  }
}
```

---

## 6. Universal Response Envelope

Every response (success or error) uses this consistent shape:

### Success

```json
{
  "success": true,
  "data": { ... }
}
```

### Success with Pagination

```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "total": 45,
    "page": 2,
    "limit": 20,
    "totalPages": 3
  }
}
```

### Error

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable description"
  }
}
```

### Validation Error (with field-level details)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed on input data",
    "fields": {
      "email": ["Invalid email address"],
      "phone": ["Valid 10-digit phone number is required"]
    }
  }
}
```

---

## 7. Global Error Codes

These codes can appear on **any** endpoint.

| HTTP | Code | Trigger |
|------|------|---------|
| 400 | `VALIDATION_ERROR` | Zod schema validation failed; always includes `fields` map |
| 400 | `INVALID_ID` | Mongoose CastError — malformed ObjectId in URL param |
| 401 | `UNAUTHORIZED` | Missing / malformed `Authorization` header |
| 401 | `TOKEN_EXPIRED` | Access token TTL exceeded |
| 401 | `TOKEN_INVALID` | Signature mismatch or corrupt JWT |
| 401 | `REFRESH_TOKEN_REQUIRED` | `POST /auth/refresh` called without cookie |
| 401 | `REFRESH_TOKEN_INVALID` | Refresh token expired, revoked, or signature mismatch |
| 401 | `TOKEN_REUSE_DETECTED` | Refresh token replayed — session terminated immediately |
| 403 | `ACCOUNT_LOCKED` | 5+ failed logins, account locked for 15 min |
| 403 | `FORBIDDEN` | Valid token but insufficient role |
| 404 | `NOT_FOUND` | Resource does not exist or is soft-deleted |
| 404 | `ROUTE_NOT_FOUND` | Endpoint path does not exist |
| 409 | `CONFLICT` | Duplicate unique field (e.g., duplicate email) |
| 429 | `RATE_LIMIT_EXCEEDED` | Too many requests in the time window |
| 500 | `INTERNAL_ERROR` | Unhandled server exception (message hidden in production) |

---

## 8. Data Models / Schemas

### 8.1 User

```ts
{
  _id:           ObjectId
  name:          string           // required
  email:         string           // required, unique, lowercase
  role:          "admin" | "superadmin"
  loginAttempts: number           // tracks failed logins
  lockUntil:     Date | null      // populated after 5 failures
  isDeleted:     boolean          // soft-delete flag
  createdAt:     Date
  updatedAt:     Date
}
// password, refreshToken — excluded from all API responses (select: false)
```

### 8.2 Lead

```ts
{
  _id:               ObjectId
  name:              string                           // required
  phone:             string                           // required, indexed
  email?:            string
  city:              string                           // required, indexed
  propertyType:      string                           // e.g. "3 BHK"
  luxuryTier:        "Essentials" | "Luxury" | "Ultra Luxury"
  selectedAreas:     string[]
  estimatedPriceMin: number                           // in INR
  estimatedPriceMax: number                           // in INR
  status:            "New" | "Contacted" | "In Consultation" | "Converted" | "Closed"
  source:            "Calculator" | "Consultation Modal" | "Studio Visit" | "Category Page"
  preferredDate?:    Date
  preferredTimeSlot?: string
  studioLocation?:   string
  notes?:            string
  isDeleted:         boolean
  deletedAt?:        Date
  createdAt:         Date
  updatedAt:         Date
}
```

### 8.3 Project

```ts
{
  _id:              ObjectId
  title:            string                            // required
  city:             string                            // required, indexed
  bhkType:          string                            // e.g. "3 BHK"
  budgetRange:      string                            // e.g. "₹15L - ₹25L"
  category:         "modular-kitchen" | "wardrobes" | "space-savers"
                  | "office-school" | "vanity-bathrooms"
                  | "doors-windows-living" | "full-home"
  beforeImageUrl:   string                            // required
  afterImageUrl:    string                            // required
  galleryImages:    string[]
  clientName:       string                            // required
  testimonialText:  string                            // required
  rating:           number                            // 1–5, default 5
  featured:         boolean                           // default false
  isDeleted:        boolean
  createdAt:        Date
  updatedAt:        Date
}
```

---

## 9. API Reference

---

### 9.1 Health Endpoints

These run **before** rate limiting and require no authentication.

---

#### `GET /health`

Returns server uptime. Use this for load-balancer liveness checks.

**Response `200 OK`**

```json
{
  "status": "ok",
  "uptime": 12345.678,
  "timestamp": "2026-08-21T09:00:00.000Z"
}
```

---

#### `GET /ready`

Returns database connection status. Use for readiness probes.

**Response `200 OK` — DB connected**

```json
{
  "status": "ready",
  "database": "connected",
  "timestamp": "2026-08-21T09:00:00.000Z"
}
```

**Response `503 Service Unavailable` — DB not connected**

```json
{
  "status": "unready",
  "database": "disconnected",
  "timestamp": "2026-08-21T09:00:00.000Z"
}
```

---

### 9.2 Auth Endpoints

Rate limit: **10 requests / minute** per IP on all `/api/v1/auth/*` routes.

---

#### `POST /api/v1/auth/login`

Authenticates a user and issues JWT tokens.

**Request body**

```json
{
  "email": "admin@spiritualhomesolutions.com",   // required
  "password": "AdminSecurePassword123!"          // required
}
```

**Response `200 OK` — Success**

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "66c1234567890abcdef12345",
      "name": "Spiritual Home Solutions Admin",
      "email": "admin@spiritualhomesolutions.com",
      "role": "admin"
    }
  }
}
```

> ⚠️ A `Set-Cookie: refreshToken=...; HttpOnly; Secure; SameSite=Strict` header
> is also set. The browser sends this cookie automatically on future refresh calls.

**Error Scenarios**

| Scenario | HTTP | Code | Message |
|----------|------|------|---------|
| Email not found or soft-deleted | 401 | `INVALID_CREDENTIALS` | Invalid email or password |
| Wrong password (< 5 attempts) | 401 | `INVALID_CREDENTIALS` | Invalid email or password |
| Wrong password (5th attempt) | 403 | `ACCOUNT_LOCKED` | Account is locked. Try again in 15 minutes |
| Account already locked | 403 | `ACCOUNT_LOCKED` | Account is locked. Try again in N minutes |
| Missing email field | 400 | `VALIDATION_ERROR` | fields.email: "Valid email address is required" |
| Missing password field | 400 | `VALIDATION_ERROR` | fields.password: "Password is required" |
| Rate limit exceeded | 429 | `RATE_LIMIT_EXCEEDED` | Too many login attempts. Please wait 1 minute before retrying. |

---

#### `POST /api/v1/auth/refresh`

Issues a new access token using the httpOnly refresh cookie.
No `Authorization` header needed — uses cookie only.

**Request** — No body. Browser sends `refreshToken` cookie automatically.

**Response `200 OK` — Success**

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "66c1234567890abcdef12345",
      "name": "Spiritual Home Solutions Admin",
      "email": "admin@spiritualhomesolutions.com",
      "role": "admin"
    }
  }
}
```

> ✅ The refresh token is **rotated** on every call — the old cookie is replaced with a new one.

**Error Scenarios**

| Scenario | HTTP | Code | Message |
|----------|------|------|---------|
| No cookie present | 401 | `REFRESH_TOKEN_REQUIRED` | Refresh token cookie not provided |
| Token expired | 401 | `REFRESH_TOKEN_INVALID` | Invalid or expired refresh token |
| Token signature mismatch | 401 | `REFRESH_TOKEN_INVALID` | Invalid or expired refresh token |
| Token reuse detected | 401 | `TOKEN_REUSE_DETECTED` | Token reuse detected. Session terminated. |
| User deleted/not found | 401 | `REFRESH_TOKEN_INVALID` | Refresh token revoked or session not found |

> 🔒 **Token reuse detection:** If the same refresh token is submitted twice,
> the server immediately invalidates the session (sets `refreshToken = null`)
> and returns `TOKEN_REUSE_DETECTED`. This protects against token theft.

---

#### `POST /api/v1/auth/logout`

Clears the refresh cookie and invalidates the server-side session.

**Request headers**

```
Authorization: Bearer <accessToken>
```

**Response `200 OK`**

```json
{
  "success": true,
  "data": {
    "message": "Logged out successfully"
  }
}
```

**Error Scenarios**

| Scenario | HTTP | Code | Message |
|----------|------|------|---------|
| Missing / malformed Authorization header | 401 | `UNAUTHORIZED` | Access token is missing or malformed |
| Expired access token | 401 | `TOKEN_EXPIRED` | Access token has expired |
| Invalid access token | 401 | `TOKEN_INVALID` | Invalid access token |
| Account deactivated | 401 | `UNAUTHORIZED` | User account not found or deactivated |

---

### 9.3 User Endpoints

---

#### `GET /api/v1/users/me`

Returns the authenticated user's profile.

**Request headers**

```
Authorization: Bearer <accessToken>
```

**Response `200 OK`**

```json
{
  "success": true,
  "data": {
    "_id": "66c1234567890abcdef12345",
    "name": "Spiritual Home Solutions Admin",
    "email": "admin@spiritualhomesolutions.com",
    "role": "admin",
    "createdAt": "2026-08-20T14:00:00.000Z"
  }
}
```

**Error Scenarios**

| Scenario | HTTP | Code | Message |
|----------|------|------|---------|
| No token | 401 | `UNAUTHORIZED` | Access token is missing or malformed |
| Expired token | 401 | `TOKEN_EXPIRED` | Access token has expired |
| Account locked | 403 | `ACCOUNT_LOCKED` | Account is temporarily locked |

---

### 9.4 Leads — Public (Conversion Endpoints)

No authentication required. These are called by the customer-facing website.

---

#### `POST /api/v1/leads/calculate`

Captures a cost-estimate enquiry and returns a price range.
Creates a lead with `source: "Calculator"`.

**Request body**

```json
{
  "name": "Rahul Sharma",               // required, min 2 chars
  "phone": "9876543210",                // required, 10–15 digit
  "email": "rahul@example.com",         // optional
  "city": "Mumbai",                     // required, min 2 chars
  "propertyType": "3 BHK",             // required — see enum below
  "luxuryTier": "Luxury",              // required — see enum below
  "selectedAreas": ["Kitchen", "Master Bedroom"],  // required, min 1 item
  "preferredContactTime": "Morning (9am - 12pm)"   // optional
}
```

**`propertyType` enum:** `1 BHK | 2 BHK | 3 BHK | 4+ BHK | Villa | Commercial / Office | Custom`  
**`luxuryTier` enum:** `Essentials | Luxury | Ultra Luxury`

**Response `201 Created`**

```json
{
  "success": true,
  "data": {
    "leadId": "66c9876543210abcdef98765",
    "estimatedPriceMin": 608000,
    "estimatedPriceMax": 714000,
    "formattedEstimate": "₹6.1L - ₹7.1L",
    "luxuryTier": "Luxury",
    "propertyType": "3 BHK",
    "selectedAreas": ["Kitchen", "Master Bedroom"]
  }
}
```

**Error Scenarios**

| Scenario | HTTP | Code | Fields affected |
|----------|------|------|-----------------|
| Missing `name` | 400 | `VALIDATION_ERROR` | `name` |
| `phone` not 10–15 digits | 400 | `VALIDATION_ERROR` | `phone` |
| Invalid `propertyType` | 400 | `VALIDATION_ERROR` | `propertyType` |
| Invalid `luxuryTier` | 400 | `VALIDATION_ERROR` | `luxuryTier` |
| `selectedAreas` is empty | 400 | `VALIDATION_ERROR` | `selectedAreas` |

---

#### `POST /api/v1/leads/consultation`

Books a free design consultation.
Creates a lead with `source: "Consultation Modal"`.

**Request body**

```json
{
  "name": "Priya Mehta",                // required, min 2 chars
  "phone": "9123456789",               // required
  "email": "priya@example.com",        // optional
  "city": "Pune",                      // required
  "propertyType": "2 BHK",            // optional, default "2 BHK"
  "luxuryTier": "Essentials",         // optional, default "Luxury"
  "preferredDate": "2026-09-05",       // optional, ISO date string
  "preferredTimeSlot": "Afternoon (2pm - 5pm)", // optional
  "notes": "Looking for modular kitchen." // optional, max 1000 chars
}
```

**Response `201 Created`**

```json
{
  "success": true,
  "data": {
    "leadId": "66c9876543210abcdef12345",
    "message": "Free consultation booked successfully. Our interior designer will contact you shortly.",
    "name": "Priya Mehta",
    "city": "Pune",
    "estimatedPriceMin": 280000,
    "estimatedPriceMax": 322000
  }
}
```

**Error Scenarios**

| Scenario | HTTP | Code |
|----------|------|------|
| Missing `name` or `phone` or `city` | 400 | `VALIDATION_ERROR` |
| `notes` exceeds 1000 characters | 400 | `VALIDATION_ERROR` |

---

#### `POST /api/v1/leads/studio-visit`

Books a showroom visit at a specific studio location.
Creates a lead with `source: "Studio Visit"`.

**Request body**

```json
{
  "name": "Amit Joshi",                 // required, min 2 chars
  "phone": "9988776655",               // required
  "email": "amit@example.com",         // optional
  "city": "Bangalore",                 // required
  "studioLocation": "Koramangala Studio", // required, min 2 chars
  "preferredDate": "2026-09-10",        // required
  "preferredTimeSlot": "Morning (10am - 1pm)", // required
  "notes": "Interested in wardrobes."  // optional, max 1000 chars
}
```

**Response `201 Created`**

```json
{
  "success": true,
  "data": {
    "leadId": "66c9876543210abcdef54321",
    "message": "Studio visit booked successfully. We look forward to meeting you at our experience center.",
    "name": "Amit Joshi",
    "studioLocation": "Koramangala Studio",
    "preferredDate": "2026-09-10T00:00:00.000Z",
    "preferredTimeSlot": "Morning (10am - 1pm)"
  }
}
```

**Error Scenarios**

| Scenario | HTTP | Code | Field |
|----------|------|------|-------|
| Missing `studioLocation` | 400 | `VALIDATION_ERROR` | `studioLocation` |
| Missing `preferredDate` | 400 | `VALIDATION_ERROR` | `preferredDate` |
| Missing `preferredTimeSlot` | 400 | `VALIDATION_ERROR` | `preferredTimeSlot` |

---

### 9.5 Leads — Admin (Pipeline Endpoints)

All endpoints require `Authorization: Bearer <token>` + role `admin` or `superadmin`.

---

#### `GET /api/v1/leads`

Returns a paginated, filterable list of all non-deleted leads.
Sorted by `createdAt` descending (newest first).

**Query parameters**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `page` | number | `1` | Page number (min: 1) |
| `limit` | number | `20` | Items per page (min: 1, max: 100) |
| `status` | string | — | Filter: `New \| Contacted \| In Consultation \| Converted \| Closed` |
| `city` | string | — | Partial, case-insensitive city search |
| `source` | string | — | Filter: `Calculator \| Consultation Modal \| Studio Visit \| Category Page` |
| `luxuryTier` | string | — | Filter: `Essentials \| Luxury \| Ultra Luxury` |
| `search` | string | — | Free-text search across name, phone, email, city |

**Example request**

```
GET /api/v1/leads?page=1&limit=20&status=New&city=Mumbai
```

**Response `200 OK`**

```json
{
  "success": true,
  "data": [
    {
      "_id": "66c9876543210abcdef98765",
      "name": "Rahul Sharma",
      "phone": "9876543210",
      "email": "rahul@example.com",
      "city": "Mumbai",
      "propertyType": "3 BHK",
      "luxuryTier": "Luxury",
      "selectedAreas": ["Kitchen", "Master Bedroom"],
      "estimatedPriceMin": 608000,
      "estimatedPriceMax": 714000,
      "status": "New",
      "source": "Calculator",
      "notes": "Preferred contact time: Morning (9am - 12pm)",
      "isDeleted": false,
      "createdAt": "2026-08-21T09:30:00.000Z",
      "updatedAt": "2026-08-21T09:30:00.000Z"
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 20,
    "totalPages": 1
  }
}
```

**Error Scenarios**

| Scenario | HTTP | Code |
|----------|------|------|
| No token | 401 | `UNAUTHORIZED` |
| Not admin role | 403 | `FORBIDDEN` |
| Invalid `status` value | 400 | `VALIDATION_ERROR` |

---

#### `PATCH /api/v1/leads/:id`

Updates a lead's pipeline status and/or notes.

**URL parameter:** `:id` — 24-char MongoDB ObjectId

**Request body** (all fields optional — send only what you want to change)

```json
{
  "status": "Contacted",
  "notes": "Called the customer. Interested in 3BHK package."
}
```

**`status` enum:** `New | Contacted | In Consultation | Converted | Closed`

**Response `200 OK`**

```json
{
  "success": true,
  "data": {
    "_id": "66c9876543210abcdef98765",
    "name": "Rahul Sharma",
    "status": "Contacted",
    "notes": "Called the customer. Interested in 3BHK package.",
    "updatedAt": "2026-08-21T12:00:00.000Z"
  }
}
```

**Error Scenarios**

| Scenario | HTTP | Code | Message |
|----------|------|------|---------|
| `:id` not a valid ObjectId | 400 | `VALIDATION_ERROR` | fields.id: "Invalid MongoDB ID format" |
| Lead not found / soft-deleted | 404 | `NOT_FOUND` | Lead not found |
| Invalid `status` value | 400 | `VALIDATION_ERROR` | fields.status: "..." |
| `notes` > 2000 characters | 400 | `VALIDATION_ERROR` | fields.notes: "..." |
| No token | 401 | `UNAUTHORIZED` | — |
| Not admin | 403 | `FORBIDDEN` | — |

---

#### `DELETE /api/v1/leads/:id`

Soft-deletes a lead (sets `isDeleted: true`, `deletedAt: now`).
The record is retained in the database for audit purposes.

**URL parameter:** `:id` — 24-char MongoDB ObjectId

**Response `200 OK`**

```json
{
  "success": true,
  "data": {
    "message": "Lead soft-deleted successfully"
  }
}
```

**Error Scenarios**

| Scenario | HTTP | Code |
|----------|------|------|
| Invalid `:id` format | 400 | `VALIDATION_ERROR` |
| Lead not found / already deleted | 404 | `NOT_FOUND` |
| No token | 401 | `UNAUTHORIZED` |
| Not admin | 403 | `FORBIDDEN` |

---

#### `GET /api/v1/leads/export`

Downloads all non-deleted leads as a UTF-8 CSV file (Excel-compatible, with BOM).

**Request headers**

```
Authorization: Bearer <accessToken>
```

**Response `200 OK`**

```
Content-Type: text/csv; charset=utf-8
Content-Disposition: attachment; filename="leads_export_2026-08-21.csv"
```

CSV columns: `Lead ID, Created At, Name, Phone, Email, City, Property Type, Luxury Tier, Selected Areas, Estimate Min (INR), Estimate Max (INR), Status, Source, Studio Location, Preferred Date, Preferred Time Slot, Notes`

**Error Scenarios**

| Scenario | HTTP | Code |
|----------|------|------|
| No token | 401 | `UNAUTHORIZED` |
| Not admin | 403 | `FORBIDDEN` |
| DB error | 500 | `INTERNAL_ERROR` |

---

### 9.6 Projects — Public (Case Studies Endpoints)

No authentication required.

---

#### `GET /api/v1/projects`

Returns a paginated, filterable list of non-deleted case study projects.
Sorted: **featured first**, then by `createdAt` descending.

**Query parameters**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `page` | number | `1` | Page number (min: 1) |
| `limit` | number | `20` | Items per page (min: 1, max: 100) |
| `category` | string | — | One of the 7 category slugs (see below) |
| `city` | string | — | Case-insensitive partial match |
| `bhkType` | string | — | Exact match, e.g. `"3 BHK"` |
| `budgetRange` | string | — | Exact match, e.g. `"₹15L - ₹25L"` |
| `featured` | boolean | — | `true` or `false` |
| `search` | string | — | Searches across `title`, `city`, `clientName` |

**`category` values:** `modular-kitchen | wardrobes | space-savers | office-school | vanity-bathrooms | doors-windows-living | full-home`

**Response `200 OK`**

```json
{
  "success": true,
  "data": [
    {
      "_id": "66c1234567890abcdef12345",
      "title": "Modern 3BHK Full Home — Banjara Hills",
      "city": "Hyderabad",
      "bhkType": "3 BHK",
      "budgetRange": "₹15L - ₹25L",
      "category": "full-home",
      "beforeImageUrl": "https://...",
      "afterImageUrl": "https://...",
      "galleryImages": ["https://..."],
      "clientName": "Ravi & Sunita Kapoor",
      "testimonialText": "The team transformed our home beautifully!",
      "rating": 5,
      "featured": true,
      "createdAt": "2026-08-21T10:00:00.000Z",
      "updatedAt": "2026-08-21T10:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 20,
    "totalPages": 1
  }
}
```

---

#### `GET /api/v1/projects/:id`

Returns a single project by its MongoDB ObjectId.

**URL parameter:** `:id` — 24-char MongoDB ObjectId

**Response `200 OK`** — same shape as a single item from the list above.

**Error Scenarios**

| Scenario | HTTP | Code |
|----------|------|------|
| Invalid `:id` format | 400 | `INVALID_ID` |
| Project not found / soft-deleted | 404 | `NOT_FOUND` |

---

### 9.7 Projects — Admin (Management Endpoints)

All endpoints require `Authorization: Bearer <token>` + role `admin` or `superadmin`.

---

#### `POST /api/v1/projects`

Creates a new case study project.

**Request body**

```json
{
  "title": "Modern 3BHK Full Home — Banjara Hills",  // required, min 3 chars
  "city": "Hyderabad",                                // required, min 2 chars
  "bhkType": "3 BHK",                                // required
  "budgetRange": "₹15L - ₹25L",                     // required
  "category": "full-home",                           // optional, default "full-home"
  "beforeImageUrl": "https://cdn.example.com/b.jpg", // required
  "afterImageUrl": "https://cdn.example.com/a.jpg",  // required
  "galleryImages": ["https://cdn.example.com/g1.jpg"], // optional, default []
  "clientName": "Ravi & Sunita Kapoor",             // required, min 2 chars
  "testimonialText": "Loved every detail!",          // required, min 5 chars
  "rating": 5,                                       // optional, 1–5, default 5
  "featured": true                                   // optional, default false
}
```

**Response `201 Created`** — full project document

**Error Scenarios**

| Scenario | HTTP | Code | Field |
|----------|------|------|-------|
| Missing `title` | 400 | `VALIDATION_ERROR` | `title` |
| Missing `beforeImageUrl` | 400 | `VALIDATION_ERROR` | `beforeImageUrl` |
| Missing `afterImageUrl` | 400 | `VALIDATION_ERROR` | `afterImageUrl` |
| Invalid `category` slug | 400 | `VALIDATION_ERROR` | `category` |
| `rating` not in 1–5 | 400 | `VALIDATION_ERROR` | `rating` |
| No token | 401 | `UNAUTHORIZED` | — |
| Not admin | 403 | `FORBIDDEN` | — |

---

#### `PATCH /api/v1/projects/:id`

Partially updates an existing project. Send only the fields you want to change.

**Request body** — all fields optional

```json
{
  "featured": true,
  "rating": 5,
  "testimonialText": "Updated review.",
  "city": "Delhi",
  "category": "wardrobes"
}
```

**Response `200 OK`** — full updated project document

**Error Scenarios**

| Scenario | HTTP | Code |
|----------|------|------|
| Invalid `:id` format | 400 | `VALIDATION_ERROR` |
| Project not found / soft-deleted | 404 | `NOT_FOUND` |
| No token | 401 | `UNAUTHORIZED` |
| Not admin | 403 | `FORBIDDEN` |

---

#### `DELETE /api/v1/projects/:id`

Soft-deletes a project (sets `isDeleted: true`). Record is retained.

**Response `200 OK`**

```json
{
  "success": true,
  "data": {
    "message": "Project soft-deleted successfully"
  }
}
```

**Error Scenarios**

| Scenario | HTTP | Code |
|----------|------|------|
| Invalid `:id` format | 400 | `VALIDATION_ERROR` |
| Project not found / already deleted | 404 | `NOT_FOUND` |
| No token | 401 | `UNAUTHORIZED` |
| Not admin | 403 | `FORBIDDEN` |

---

## 10. Pricing Engine

The price estimate calculator (`POST /api/v1/leads/calculate`) uses this formula:

```
estimatedPrice = (BASE_COST[propertyType] + SUM(AREA_COSTS[selectedAreas])) × TIER_MULTIPLIER
```

### Base Property Costs (INR)

| Property Type | Base Cost |
|---------------|-----------|
| 1 BHK | ₹1,80,000 |
| 2 BHK | ₹2,80,000 |
| 3 BHK | ₹3,80,000 |
| 4+ BHK | ₹5,00,000 |
| Villa | ₹7,50,000 |
| Commercial / Office | ₹3,00,000 |
| Custom | ₹2,00,000 |

### Area Add-On Costs (INR)

| Area | Add-On |
|------|--------|
| Kitchen / Modular Kitchen | ₹90,000 |
| Master Bedroom | ₹80,000 |
| Bedroom | ₹60,000 |
| Living Room | ₹70,000 |
| Bathroom & Vanity | ₹35,000 |
| Dining | ₹40,000 |
| Space Savers / Study | ₹45,000 |
| Pooja Unit | ₹25,000 |
| Foyer | ₹20,000 |
| Other | ₹50,000 (fallback) |

### Luxury Tier Multipliers

| Tier | Min Multiplier | Max Multiplier |
|------|---------------|---------------|
| Essentials | 1.00× | 1.15× |
| Luxury | 1.45× | 1.70× |
| Ultra Luxury | 2.10× | 2.50× |

### Example Calculation

```
3 BHK + Kitchen + Master Bedroom + Luxury tier:
  Base = ₹3,80,000
  Areas = ₹90,000 + ₹80,000 = ₹1,70,000
  Subtotal = ₹5,50,000
  Min = ₹5,50,000 × 1.45 = ₹7,97,500 → rounded ₹7,98,000
  Max = ₹5,50,000 × 1.70 = ₹9,35,000
  Display: "₹8.0L - ₹9.4L"
```

---

## 11. Security Architecture

| Feature | Implementation |
|---------|----------------|
| Helmet | HTTP security headers (CSP, HSTS, X-Frame-Options, etc.) |
| CORS | Explicit allowlist; credentials allowed only for listed origins |
| NoSQL injection | Custom sanitizer strips `$` and `.` from all inputs |
| Rate limiting | express-rate-limit (global 100/min, auth 10/min) |
| Password hashing | bcryptjs, salt rounds: 10 |
| JWT access token | HS256, expires in 15 minutes |
| JWT refresh token | HS256, expires in 7 days, stored as bcrypt hash in DB |
| Token rotation | New refresh token issued on every `/auth/refresh` call |
| Token reuse detection | Replay detected → session immediately terminated |
| Account lockout | 5 failed logins → 15-minute lockout |
| Soft deletes | No PII is hard-deleted; `isDeleted` flag used instead |
| Body size limit | 10 KB maximum payload |

---

## 12. Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NODE_ENV` | ✅ | — | `development` or `production` |
| `PORT` | ✅ | — | HTTP port (e.g. `5001`) |
| `MONGODB_URI` | ✅ | — | Full MongoDB connection string |
| `JWT_ACCESS_SECRET` | ✅ | — | Secret for signing access tokens |
| `JWT_REFRESH_SECRET` | ✅ | — | Secret for signing refresh tokens |
| `JWT_ACCESS_EXPIRES_IN` | ✅ | `15m` | Access token TTL (e.g. `15m`) |
| `JWT_REFRESH_EXPIRES_IN` | ✅ | `7d` | Refresh token TTL (e.g. `7d`) |
| `CLIENT_URL` | ✅ | — | Primary frontend origin for CORS |
| `CORS_ORIGINS` | ✅ | — | Comma-separated allowed origins |
| `ADMIN_DEFAULT_EMAIL` | Seed only | — | Used by DB seed script |
| `ADMIN_DEFAULT_PASSWORD` | Seed only | — | Used by DB seed script |
| `ADMIN_DEFAULT_NAME` | Seed only | — | Used by DB seed script |

---

## 13. Development Setup

```bash
# 1. Install dependencies
cd "furniture client/backend"
npm install

# 2. Copy env file
cp .env.example .env
# → Fill in MONGODB_URI, JWT secrets

# 3. Seed the admin user
npm run seed         # or: npx ts-node src/scripts/seed.ts

# 4. Start in development (hot-reload)
npm run dev

# 5. Build for production
npm run build        # compiles to /dist

# 6. Run production build
npm start
```

### Key npm scripts

| Script | Command |
|--------|---------|
| `npm run dev` | `tsx watch` with hot reload |
| `npm run build` | `tsc` — outputs to `/dist` |
| `npm start` | `node dist/server.js` |
| `npm run test:e2e` | Full E2E API scenario tests + direct MongoDB verification |
| `npm run seed:admin` | Seeds the default admin user |

---

### v1.1.0 — 2026-08-21 (Hardening & Edge-Case Stress Testing)

- **Security & Replay Protection:** Implemented SHA-256 pre-hashing prior to bcrypt hashing for refresh tokens, eliminating the 72-byte truncation boundary and guaranteeing cryptographically strict token rotation and replay breach detection (`TOKEN_REUSE_DETECTED`).
- **Query & ReDoS Hardening:** Added `escapeRegex` utility across lead and project dynamic search filters (`?search=` and `?city=`), preventing regex crashing from special metacharacters (`(`, `[`, `*`, `+`, `?`, `^`, `$`).
- **Pagination Boundary Clamping:** Clamped `page` to minimum `1` and `limit` to `[1, 100]` across lead and project query builders.
- **Mongoose 9.x Alignment:** Replaced deprecated `{ new: true }` with `{ returnDocument: 'after' }` on all `findOneAndUpdate` operations.
- **Automated E2E Stress Testing:** Added `npm run test:e2e` suite with 117 automated assertions including live MongoDB state validation.

### v1.0.0 — 2026-08-20 (Initial Release)

- **Auth module:** Login, token refresh with rotation, logout, account lockout
- **Leads module:** Public capture (calculate, consultation, studio-visit) + Admin pipeline CRUD + CSV export
- **Projects module:** Public case studies browse + Admin CRUD with soft-delete
- **Users module:** Authenticated profile endpoint
- **Security:** Helmet, CORS allowlist, NoSQL sanitization, rate limiting, JWT rotation
- **Pricing engine:** Property + area + tier multiplier calculation

---

*Last updated: 2026-08-21 | Maintained by Spiritual Home Solutions Engineering*
