# Product Requirement Document (PRD) — REVISED
## Spiritual Home Solutions — Premium Furniture & Interior Lead Platform

> **Brand Name:** Spiritual Home Solutions  
> **Tagline:** Complete Modular Kitchen, Wardrobe & Interior Solutions  
> **Document Version:** 2.0 (Optimized Architecture & Conversion Funnel)  
> **Architecture Reference:** [FULLSTACK_PROJECT_BLUEPRINT.md](file:///home/hackunseen/Desktop/furniture%20client/FULLSTACK_PROJECT_BLUEPRINT.md)  
> **Benchmark Competitors:** Livspace, HomeLane, Design Cafe  

---

## 1. Executive Summary & Brand Identity

### 1.1 Overview
**Spiritual Home Solutions** is a high-converting full-service furniture display and interior design web application. It is engineered to showcase bespoke modular interiors, educate homeowners on material quality, and capture high-intent qualified leads through a multi-tier conversion engine.

### 1.2 Brand Identity & Visual System
Based on the official brand business card ([`WhatsApp Image 2026-08-13 at 18.35.41.jpeg`](file:///home/hackunseen/Desktop/furniture%20client/WhatsApp%20Image%202026-08-13%20at%2018.35.41.jpeg)):
- **Logo Design**: Dual rooflines featuring a vibrant green peak crest with window grid motifs.
- **Color Palette**:
  - **Dark Slate / Charcoal** (`#1F2937` / `#111827`): Dominant text, navigation bar, dark luxury cards.
  - **Spiritual Green / Eco-Olive** (`#7CB342` / `#659928`): Accent highlights, primary CTA buttons, trust badges.
  - **Warm Off-White / Cream** (`#F9FAFB` / `#FAF9F6`): Clean background surfaces and card containers.
  - **Teak Wood Accent** (`#9A3412` / `#C2410C`): Highlighting premium woodwork and luxury packages.
- **Core Offerings Listed on Brand Card**:
  1. Modular Kitchens (L-Shape, Island, Parallel, U-Shape)
  2. Custom Wardrobes (Sliding & Floor-to-Ceiling Hinged)
  3. Sofa Cum Bed & Space Savers
  4. School & Office Furniture
  5. Vanity & Bathroom Units (Waterproof BWP Plywood)
  6. Custom Doors & Windows (Teak Wood & UPVC)
  7. Luxury Sofas & Seating
  8. Dining Tables & Chairs

---

## 2. Tech Stack & Architectural Blueprint

Following strict security and software guidelines from [`FULLSTACK_PROJECT_BLUEPRINT.md`](file:///home/hackunseen/Desktop/furniture%20client/FULLSTACK_PROJECT_BLUEPRINT.md):

| Layer | Technology | Role & Specification |
| :--- | :--- | :--- |
| **Frontend Framework** | Next.js 14 / React 18 (App Router) | Server-rendered SEO pages + fast client-side navigation |
| **Styling & UI** | Tailwind CSS + Lucide Icons | Responsive utility-first design system & micro-interactions |
| **State & Forms** | TanStack Query + React Hook Form + Zod | Client state management, query caching, input validation |
| **Backend Runtime** | Node.js + Express 5 (TypeScript) | Modular REST API services |
| **Database & ODM** | MongoDB Atlas + Mongoose | Cloud NoSQL database with schema validation |
| **Security & Auth** | Helmet + CORS + Rate-Limit + JWT | Access JWT (15m) + HttpOnly Refresh Cookie (7d) |
| **Validation** | Zod (Client & Server) | Strict payload validation & runtime env check |

---

## 3. Revised Page & Navigation Hierarchy (Information Architecture)

```
Spiritual Home Solutions 🏠
│
├── 1. Home Page (High-Converting Sales Narrative)
│    ├── Hero Banner (Dual CTAs: "Book Consultation" & "Calculate Now")
│    ├── Trust Bar (2,000+ Homes | 4.9★ Rating | 45-Day Delivery)
│    ├── Solutions Grid (Category Entry Points)
│    ├── Embedded Price Estimator Widget
│    ├── 5-Step Process & Payment Milestones (HomeLane Style)
│    ├── Comparison Table (Us vs. Local Carpenters vs. Retail Brands)
│    ├── Real Projects & Before/After Showcase
│    ├── Material & Engineering Standards
│    ├── Brand Partners & FAQ Accordion
│    └── Sticky Lead Capture Bar
│
├── 2. Dedicated Design Category Landing Pages 🖼️
│    ├── /designs/modular-kitchen (L-Shape, Island, Acrylic/PU Finishes)
│    ├── /designs/wardrobes (Sliding, Walk-in, Glass Hinged)
│    ├── /designs/space-savers (Sofa Cum Bed, Wall Folding Desks)
│    ├── /designs/office-school (Executive Desks, Workstation Pods)
│    ├── /designs/vanity-bathrooms (BWP Marine Plywood Units)
│    └── /designs/doors-windows-living (Teak Doors, TV Units, Dining)
│
├── 3. Cost Estimator Page (/calculator) 🧮
│    └── Gamified 4-step wizard: Instant Price Band Output + PDF Breakdown Unlock Form
│
├── 4. Real Projects & Case Studies Page (/projects) 🏡
│    └── Filter by BHK layout, budget range, before/after sliders, and floor plans
│
├── 5. Experience Center / Studio Locator Page (/studios) 🏬
│    └── Studio locations, interactive map, photo gallery, and "Book Studio Visit" form
│
├── 6. Materials & Quality Standards Page (/quality) 🪵
│    └── BWP Plywood specs, 10-Year Anti-Borer Warranty, Hettich/Hafele hardware breakdown
│
└── 7. Client Admin Lead Dashboard (/admin/dashboard) 🔒
     └── Lead pipeline tracking, status management, city filters, CSV export
```

---

## 4. Detailed Feature Specifications

### F1. Homepage Sales Narrative Sequence
1. **Hero Section**: Full-bleed luxury interior banner with headline *"Transform Your Home into a Bespoke Masterpiece"*, brand tagline, and dual action CTAs: `Book Free Consultation` (Opens modal) and `Calculate Estimate` (Scrolls to wizard).
2. **Social Proof Ticker**: Badges for 2,000+ Homes Delivered | 4.9/5 Client Rating | 45-Day Delivery Guarantee | 5-Year Flat Warranty.
3. **Solutions Grid**: Interactive cards for all 8 core services leading to dedicated category landing pages.
4. **Embedded Price Estimator Widget**: Fast-start calculator right on the homepage.
5. **"How We Serve You" 5-Step Walkthrough & Milestone Bar**:
   - *5 Steps*: Meet Designer $\rightarrow$ Studio Walkthrough $\rightarrow$ Free 3D Plan $\rightarrow$ Design Freeze $\rightarrow$ Factory Execution.
   - *Payment Progress Bar*: Meet Designer $\rightarrow$ 10% Booking $\rightarrow$ 50% Site Measurement & Order Freeze $\rightarrow$ 40% Dispatch $\rightarrow$ Installation & Handover.
6. **Comparison Matrix ("Why Choose Us")**:

| Feature | Spiritual Home Solutions | Local Carpenters | Big Retail Brands |
| :--- | :---: | :---: | :---: |
| **Material Guarantee** | BWP Marine Plywood | Commercial Grade | Standard Particle Board |
| **Hardware** | Hettich / Hafele Soft-Close | Generic Local Hardware | Extra Charge for Premium |
| **Warranty** | 5-Year Flat + 10-Yr Anti-Borer | No Written Warranty | 1-2 Year Limited |
| **Timeline** | 45-Day Delivery Guarantee | Frequent Delays | 60-90 Days |
| **3D Visualization** | Free Personalized 3D Renders | Hand Sketches Only | Charged Separately |

7. **Completed Real Projects Showcase**: Filterable cards featuring Before/After sliders, actual budget spent, floor plan type, and verified client video/photo testimonials.
8. **Material & Engineering Transparency**: Detailed breakdown of BWP waterproof plywood, anti-borer treatment, and German hardware fittings.
9. **Brand Partner Marquee & Accordion FAQs**: Partner logos (Hettich, Hafele, Wipro, Philips, Ebco, Asian Paints, Aristo) + collapsible FAQ categories.
10. **Sticky Floating Lead Bar**: Bottom banner with one-click `Call Now` and `Book Free Consultation` triggers.

---

### F2. Dedicated Design Category Landing Pages
Each category (`/designs/modular-kitchen`, `/designs/wardrobes`, etc.) features:
- Hero banner tailored to the category.
- Filterable design gallery (e.g. *By Layout: L-Shape, U-Shape, Island* | *By Finish: Acrylic, PU, Veneer, Laminate*).
- Price per square foot guidelines & material comparison.
- Category-specific lead form: *"Get Custom Quote for your Kitchen/Wardrobe"*.

---

### F3. Gamified Price Estimator Engine (`/calculator`)
*Flow designed to eliminate bounce rate and maximize lead capture:*

```
Step 1: Select Luxury Level (Essentials / Luxury / Ultra Luxury)
   ↓
Step 2: Select Property Layout (1 BHK, 2 BHK, 3 BHK, 4+ BHK, Villa, Kitchen Only)
   ↓
Step 3: Choose Room Scope (Bedroom, Living Room, Bathroom & Vanity, Kitchen, Dining)
   ↓
✨ Step 4: INSTANT LIVE ESTIMATE DISPLAY (e.g. "Estimated Price Band: ₹3.8L - ₹4.5L")
   ↓
📩 Step 5: LEAD CAPTURE TRIGGER
   ("Unlock Itemized Room-by-Room PDF Estimate & Free 3D Consultation")
   [ Name | Phone Number | City Dropdown | Preferred Contact Time ]
```

---

### F4. Real Projects & Case Studies Page (`/projects`)
- Filterable by BHK type (*1 BHK*, *2 BHK*, *3 BHK*, *Villa*), budget range (*Under ₹5L*, *₹5L-₹10L*, *₹10L+*), and city.
- Interactive **Before & After Image Slider**.
- Project details: Location, Timeline, Materials Used, and Client Quote.

---

### F5. Experience Center / Studio Locator (`/studios`)
- Studio location cards with addresses, phone numbers, and operating hours.
- Interactive Google Maps integration.
- High-resolution interior studio photo gallery.
- `Book Studio Visit` CTA form with date & time picker.

---

### F6. Materials & Quality Standards Page (`/quality`)
- Deep dive into core raw materials:
  - **BWP Grade Plywood**: 100% Boiling Water Proof marine plywood.
  - **Anti-Borer & Termite Shield**: Chemical treatment guarantee with 10-year certificate.
  - **German Soft-Close Hardware**: Hettich Sensys hinges & Hafele Matrix drawer systems.
  - **Premium Finishes**: High-gloss German acrylic, anti-fingerprint PU, natural wood veneer.

---

### F7. Client Admin Lead Dashboard (`/admin/dashboard`)
- Protected admin route accessible via secure credentials.
- **Analytics Metrics**: Total Leads, Conversion Rate, Top Cities, Total Quote Pipeline Value.
- **Lead Pipeline Table**:
  - Name, Phone, Email, City.
  - Property Type & Luxury Tier.
  - Selected Rooms & Calculated Budget.
  - Lead Status (`New` $\rightarrow$ `Contacted` $\rightarrow$ `In Consultation` $\rightarrow$ `Converted` $\rightarrow$ `Closed`).
  - Action Buttons: Call Lead, Update Status, Add Internal Note.
- **CSV Export**: One-click export to `leads.csv`.

---

## 5. Database Schema & Data Models

### 5.1 Lead Model (`models/Lead.ts`)
```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface ILead extends Document {
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: string;
  luxuryTier: 'Essentials' | 'Luxury' | 'Ultra Luxury';
  selectedAreas: string[];
  estimatedPriceMin: number;
  estimatedPriceMax: number;
  status: 'New' | 'Contacted' | 'In Consultation' | 'Converted' | 'Closed';
  source: 'Calculator' | 'Consultation Modal' | 'Studio Visit' | 'Category Page';
  notes?: string;
  createdAt: Date;
}

const LeadSchema: Schema = new Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  email: { type: String, trim: true, lowercase: true },
  city: { type: String, required: true },
  propertyType: { type: String, required: true },
  luxuryTier: { type: String, enum: ['Essentials', 'Luxury', 'Ultra Luxury'], required: true },
  selectedAreas: [{ type: String }],
  estimatedPriceMin: { type: Number, required: true },
  estimatedPriceMax: { type: Number, required: true },
  status: { type: String, enum: ['New', 'Contacted', 'In Consultation', 'Converted', 'Closed'], default: 'New' },
  source: { type: String, required: true },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
```

### 5.2 Real Project Model (`models/Project.ts`)
```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  city: string;
  bhkType: string;
  budgetRange: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  galleryImages: string[];
  clientName: string;
  testimonialText: string;
  rating: number;
  featured: boolean;
  createdAt: Date;
}

const ProjectSchema: Schema = new Schema({
  title: { type: String, required: true },
  city: { type: String, required: true },
  bhkType: { type: String, required: true },
  budgetRange: { type: String, required: true },
  beforeImageUrl: { type: String, required: true },
  afterImageUrl: { type: String, required: true },
  galleryImages: [{ type: String }],
  clientName: { type: String, required: true },
  testimonialText: { type: String, required: true },
  rating: { type: Number, default: 5 },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
```

---

## 6. API Endpoints Specification

Following [`FULLSTACK_PROJECT_BLUEPRINT.md`](file:///home/hackunseen/Desktop/furniture%20client/FULLSTACK_PROJECT_BLUEPRINT.md) standard response shape:

- **Success**: `{ "success": true, "data": { ... } }`
- **Error**: `{ "success": false, "error": { "code": "ERROR_CODE", "message": "Human message", "fields": { ... } } }`

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/leads/calculate` | Public | Submit estimator details & record lead |
| `POST` | `/api/v1/leads/consultation` | Public | Submit quick consultation appointment |
| `POST` | `/api/v1/leads/studio-visit` | Public | Book physical studio visit |
| `GET` | `/api/v1/projects` | Public | Fetch real projects for case studies page |
| `GET` | `/api/v1/admin/leads` | Admin | Fetch leads list with filters & pagination |
| `PATCH` | `/api/v1/admin/leads/:id` | Admin | Update lead status or internal notes |
| `GET` | `/api/v1/admin/leads/export` | Admin | Download all captured leads as CSV |
| `POST` | `/api/v1/auth/login` | Public | Admin authentication & issue tokens |

---

## 7. Security & Deployment Checklist

- [x] All environment variables strictly validated with Zod at startup.
- [x] Helmet security headers & CORS origin whitelist configured.
- [x] Payload size limited to `10kb` to prevent payload flooding.
- [x] NoSQL injection defense enabled via `express-mongo-sanitize`.
- [x] Strict rate limiting on auth (`10 req/min`) and lead submission endpoints (`5 req/min`).
- [x] Access token kept in memory only; refresh token stored in `HttpOnly; Secure; SameSite=Strict` cookie.
- [x] Admin Lead Dashboard with CSV Export capability.
