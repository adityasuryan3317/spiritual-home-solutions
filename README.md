# Spiritual Home Solutions — Full Stack Interior Platform

Bespoke Luxury Interior Architecture & Modular Furniture Platform synthesized with inspirations from Livspace, HomeLane, and Bonito Designs.

---

## 🏗️ Project Structure

```
.
├── backend/                  # Node.js + Express + TypeScript + MongoDB Atlas API
│   ├── src/
│   │   ├── controllers/      # Auth, Leads, Projects, Estimates, Catalog
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # REST endpoints
│   │   └── middleware/       # JWT auth, validation, error handling
│   ├── .env.example          # Backend environment variables template
│   └── package.json
│
├── frontend/                 # Next.js 14 (App Router) + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── app/              # App router pages, layout & design tokens
│   │   ├── components/       # Hero, Calculator, Solutions, Glimpse, Reviews, Modals
│   │   ├── lib/              # API bridge & luxury constants
│   │   └── types/            # TypeScript contracts
│   ├── .env.example          # Frontend environment variables template
│   └── package.json
│
├── instructions.md           # Master backend requirements & data schemas
├── PRD.md                    # Detailed Product Requirement Document
└── prd.txt                   # Client design notes & competitor references
```

---

## 🚀 Quick Start Guide for UI / Frontend Developers

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env     # configure MongoDB URI & JWT secret
npm run dev              # Runs server on http://localhost:5001
```

- **Health Check**: `http://localhost:5001/health`
- **API Base URL**: `http://localhost:5001/api/v1`
- **API Documentation**: See `backend/API_DOCUMENTATION.md` for all 44 endpoints.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev              # Runs Next.js app on http://localhost:3000
```

- **App URL**: `http://localhost:3000`

---

## 🎨 UI Features Included

- **Floating Glass Pill Navbar** with studio switcher and consultation triggers.
- **Cinematic Hero Carousel** with Livspace-inspired dual CTAs.
- **3-Step Interactive Cost Estimator** with dynamic property/room/tier multipliers.
- **5-Step Customer Methodology & 45-Day Handover Milestone Roadmap**.
- **End-to-End Solutions Showcase** with clickable category tabs.
- **"Get a Free Glimpse" Filterable Inspiration Gallery** with lightbox modals.
- **Verified Homeowner Testimonials & Editorial Luxury Brand Quotes**.
- **Certified Brand Partner Network** (Hettich, Häfele, Blum, Saint-Gobain, etc.).
- **Expandable FAQ Accordion & Floating Consultation Pill**.
