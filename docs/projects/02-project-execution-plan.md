# PROJECT EXECUTION PLAN
## Invoice Generator App
### Freelancer Invoice Management Platform

---

| Attribute | Value |
|-----------|-------|
| Document ID | DOC-INV-GEN-PEP-001 |
| Version | 1.0 |
| Status | Draft |
| Author | Product Owner / Development Team |
| Created | February 2026 |
| Last Updated | February 2026 |
| Reviewed By | TBD |
| Approved By | Product Owner |

---

## Changelog

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | February 2026 | Product Owner | Initial version |

---

## TABLE OF CONTENTENTS

1. [Executive Summary](#1-executive-summary)
2. [Project Overview](#2-project-overview)
3. [Project Organization](#3-project-organization)
4. [Scope Management](#4-scope-management)
5. [Work Breakdown Structure](#5-work-breakdown-structure)
6. [Module & Feature Schedule](#6-module--feature-schedule)
7. [Sprint Planning Detail](#7-sprint-planning-detail)
8. [Timeline & Milestones](#8-timeline--milestones)
9. [Resource Plan](#9-resource-plan)
10. [Communication Plan](#10-communication-plan)
11. [Risk Management](#11-risk-management)
12. [Quality Assurance Plan](#12-quality-assurance-plan)
13. [Deliverables Matrix](#13-deliverables-matrix)
14. [Pricing & Monetization Strategy](#14-pricing--monetization-strategy)

---

## 1. EXECUTIVE SUMMARY

### 1.1 Project Snapshot

| Attribute | Value |
|-----------|-------|
| Project Name | Invoice Generator App |
| Project Code | INV-GEN-2026 |
| Start Date | February 2026 (M1) |
| End Date | May 2026 (M4) |
| Duration | 4 months (16 weeks) |
| Methodology | Agile Scrum |
| Sprint Duration | 2 weeks |
| Total Sprints | 8 sprints |
| Budget | $0/month (Free tier infrastructure) |

### 1.2 Key Milestones Summary

| Milestone | Target Date | Description |
|-----------|-------------|-------------|
| M1: Project Kickoff | Week 1 | Requirements finalized, team ready |
| M2: Design Complete | Week 3 | UI/UX and Architecture approved |
| M3: MVP Ready | Week 8 | Core modules functional (Auth, Invoice, PDF) |
| M4: Feature Complete | Week 12 | All features developed and tested |
| M5: Beta Testing | Week 14 | Real user testing with freelancers |
| M6: Public Launch | Week 16 | Product available for sale |

### 1.3 Phase Overview

```
┌────────────────────────────────────────────────────────────────────────┐
│                        PROJECT TIMELINE                                 │
├────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  M1──────M2──────M3──────M4──────M5──────M6                            │
│  │       │       │       │       │       │                             │
│  │PHASE 0│    PHASE 1    │     PHASE 2      │  PHASE 3  │              │
│  │ Setup │   Design      │   Development    │  Testing  │  Launch      │
│  │       │               │                  │           │              │
│  ├───────┼───────────────┼──────────────────┼───────────┼──────────────┤
│  │2 weeks│   2 weeks     │    8 weeks       │ 2 weeks   │  2 weeks     │
│  │       │               │                  │           │              │
│  │       │               │   S1-S2  S3-S4   │           │              │
│  │       │               │   ████   ██████  │           │              │
│  └─────────────────────────────────────────────────────────────────────┘
```

---

## 2. PROJECT OVERVIEW

### 2.1 Project Description

The Invoice Generator App is a cloud-based web application designed to help freelancers and small business owners create professional invoices, track payments, and store payment proof (bank transfer screenshots) with multi-device access. The solution addresses the pain point of manual invoice creation (30-45 minutes) by reducing it to 3-5 minutes with automated templates, calculations, and cloud sync.

The product will be sold as a **one-time purchase license** ($49-$99) rather than a subscription model, targeting freelancers who need an affordable, professional invoicing solution without recurring fees.

### 2.2 Project Objectives

**Referensi: BRD Section 2.2 - Business Objectives**

| ID | Objective | Specific | Measurable | Target |
|----|-----------|----------|------------|--------|
| BO-01 | Launch MVP | Release functional invoice generator | MVP deployed to production | Week 8 |
| BO-02 | User Acquisition | Onboard paying customers | 100 paying users | Within 3 months of launch |
| BO-03 | Revenue Generation | Generate sales from product | $5,000 USD revenue | Within 6 months of launch |
| BO-04 | Customer Satisfaction | Achieve positive user feedback | NPS score > 50 | Post-launch survey |

### 2.3 Success Criteria

| Criteria | Target | Measurement Method |
|----------|--------|-------------------|
| Timeline | Go-live Week 16 | Project schedule tracking |
| Budget | $0/month infrastructure | Vercel + Supabase free tier |
| Scope | 100% Must Have (27 features) | Requirements traceability |
| Quality | < 5 critical bugs at launch | Defect tracking |
| **Security** | **0 critical vulnerabilities** | **Security audit, penetration test** |
| Adoption | 100 paying users in 3 months | License activations |

### 2.4 Methodology

**Agile Scrum** with adaptations for product development:

- **Sprint Duration:** 2 weeks
- **Sprint Ceremonies:**
  - Sprint Planning (Monday Week 1)
  - Daily Standup (15 min, async via chat)
  - Sprint Review (Friday Week 2)
  - Sprint Retro (Friday Week 2)
- **Artifacts:**
  - Product Backlog (prioritized features)
  - Sprint Backlog (committed stories)
  - Increment (working software)
- **Definition of Done:**
  - Code complete and reviewed
  - Unit tests passing (>80% coverage)
  - No critical/high bugs
  - Documentation updated
  - Deployed to staging

### 2.5 Technology Stack

**Latest Stable Versions (as of February 2026):**

| Component | Technology | Version | Purpose |
|-----------|-----------|---------|---------|
| **Framework** | Next.js | 15.x (App Router) | React framework, SSR, routing |
| **Language** | TypeScript | 5.x | Type-safe JavaScript |
| **Styling** | Tailwind CSS | 4.x | Utility-first CSS framework |
| **UI Components** | shadcn/ui | 2026 (Latest) | Beautiful, accessible component library |
| **Charts** | Recharts | 2.x | Revenue analytics, metrics visualization |
| **Backend** | Supabase | Latest (2026) | Auth, Database, Storage |
| **Database** | PostgreSQL | 15.x (via Supabase) | Relational database |
| **PDF Generation** | @react-pdf/renderer | 4.x | Client-side PDF generation |
| **State Management** | Zustand | 5.x | Lightweight state management |
| **Forms** | React Hook Form | 8.x | Form handling |
| **Validation** | Zod | 3.x | Schema validation |
| **Hosting** | Vercel | Latest | Serverless deployment |
| **Analytics** | Plausible / Google Analytics | Latest | Usage analytics |
| **Payments** | Gumroad / Lemon Squeezy | Latest | License key & payments |

**Key Features by Technology:**

#### Next.js 15 (App Router)
- ✅ React Server Components (RSC)
- ✅ Server Actions for mutations
- ✅ Streaming & Suspense
- ✅ Built-in image optimization
- ✅ App Router with nested layouts
- ✅ Middleware for auth checks

#### Tailwind CSS v4
- ✅ CSS variables native support
- ✅ Improved performance (smaller bundle)
- ✅ New color palette
- ✅ Better dark mode support
- ✅ Container queries
- ✅ P3 color gamut support

#### shadcn/ui Components (2026 Version)

**What is shadcn/ui (2026)?**
- Not a traditional npm package, but a **collection of re-usable components**
- Components are **copied into your project** (not installed as dependency)
- Built on **Radix UI primitives** for accessibility
- Styled with **Tailwind CSS v4**
- **Fully customizable** - you own the code
- **New in 2026:** Visual Project Builder (`npx shadcn create`)

**Pre-built Components to Use:**
- ✅ **Cards** - Dashboard metric cards, invoice cards
- ✅ **Tables** - Invoice lists, transaction history
- ✅ **Charts** - Bar, line, pie charts (via Recharts integration)
- ✅ **Forms** - Input, select, checkbox, radio (with React Hook Form)
- ✅ **Buttons** - Primary, secondary, outline, ghost variants
- ✅ **Dialogs** - Modals for confirmations, forms
- ✅ **Dropdowns** - Action menus, user menu
- ✅ **Navigation** - Sidebar, navbar, breadcrumbs
- ✅ **Data Display** - Badge, avatar, tooltip, skeleton
- ✅ **Date Pickers** - Date range filters for analytics (react-day-picker)
- ✅ **Tabs** - Dashboard sections, settings pages
- ✅ **Alerts** - Success, error, warning notifications
- ✅ **Progress** - Loading states, upload progress
- ✅ **Separators** - Visual dividers

**Why shadcn/ui (2026):**
- ✅ Beautiful, modern design out of the box
- ✅ Fully accessible (WCAG 2.1 AA compliant)
- ✅ Customizable via Tailwind CSS (full control)
- ✅ No runtime dependencies (copy-paste components)
- ✅ Built on Radix UI primitives (battle-tested)
- ✅ Active community (1000+ contributors)
- ✅ **2026 Feature:** Visual Project Builder for rapid setup
- ✅ **2026 Feature:** Component Styles presets (Shadcnblocks)

**Installation (2026):**
```bash
# Initialize shadcn/ui in your Next.js project
npx shadcn@latest init

# Add components as needed
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add table
npx shadcn@latest add chart
```

**Component Location:**
```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── table.tsx
│   │   ├── chart.tsx
│   │   └── ...
│   ├── dashboard/       # Custom dashboard components
│   ├── invoices/        # Invoice-specific components
│   └── layout/          # Layout components (sidebar, navbar)
```

#### Supabase (2026)
- ✅ PostgreSQL 15 with Row Level Security
- ✅ Auth with MFA/2FA support
- ✅ Storage with virus scanning
- ✅ Real-time subscriptions
- ✅ Edge Functions (Deno)
- ✅ Vector embeddings (AI features ready)
- ✅ Free tier: 500MB DB, 1GB storage, 50K MAU

#### TypeScript 5
- ✅ Strict type checking
- ✅ Better type inference
- ✅ Decorator support
- ✅ Improved IDE autocomplete

#### Recharts
- ✅ Declarative chart components
- ✅ Responsive charts
- ✅ Customizable tooltips and legends
- ✅ Animation support
- ✅ Perfect for dashboard analytics

---

## 3. PROJECT ORGANIZATION

### 3.1 Organization Structure

```
                    ┌─────────────────────┐
                    │   PRODUCT OWNER     │
                    │   (CEO/Freelancer)  │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │   TECH LEAD         │
                    │   (Senior Dev)      │
                    └──────────┬──────────┘
                               │
          ┌────────────────────┼────────────────────┐
          │                    │                    │
┌─────────▼─────────┐ ┌───────▼────────┐ ┌────────▼────────┐
│  DEVELOPMENT TEAM │ │   QA / TEST    │ │  DESIGN / UX    │
│                   │ │                │ │                 │
│ - Frontend Dev    │ │ - QA Engineer  │ │ - UI/UX Designer│
│ - Backend Dev     │ │ - Beta Testers │ │ - Brand Designer│
│ - Full-stack Dev  │ │                │ │                 │
└───────────────────┘ └────────────────┘ └─────────────────┘
```

### 3.2 Team Composition

#### Core Team (Product Owner Side)

| Role | Name | Allocation | Responsibilities |
|------|------|------------|------------------|
| Product Owner | CEO/Freelancer | 50% | Vision, requirements, UAT, go-to-market |
| Tech Lead | Senior Developer | 100% | Architecture, code review, technical decisions |
| Project Coordinator | TBD | 25% | Sprint tracking, documentation, stakeholder comms |

#### Development Team (Expected)

| Role | Count | Allocation | Responsibilities |
|------|-------|------------|------------------|
| Full-stack Developer | 2 | 100% | Frontend + Backend development |
| UI/UX Designer | 1 | 50% (M1-M2), 25% after | Design system, UI components, usability |
| QA Engineer | 1 | 50% (M3-M4), 100% (M5) | Test planning, automation, execution |

### 3.3 RACI Matrix

| Deliverable | Product Owner | Tech Lead | Dev Team | QA | Designer |
|-------------|---------------|-----------|----------|----|----------|
| Product Vision | A/R | C | I | I | C |
| Requirements (BRD) | A/R | C | C | C | C |
| Architecture Design | A | R | C | C | C |
| UI/UX Design | A | C | C | C | R |
| Sprint Planning | A | R | R | C | C |
| Development | A | R | R | C | I |
| Code Review | I | A/R | R | I | I |
| Testing | I | C | C | A/R | I |
| UAT | A/R | C | C | R | C |
| Launch Decision | A | R | C | C | C |

*R=Responsible, A=Accountable, C=Consulted, I=Informed*

---

## 4. SCOPE MANAGEMENT

### 4.1 In Scope

**Referensi: BRD Section 6 - Functional Requirements**

| Module | Scope | Priority |
|--------|-------|----------|
| Authentication | Email/Password login, session management, logout | Must Have |
| Invoice Management | Create, edit, delete, templates, auto-calculation | Must Have |
| Client Management | Add, edit, search, auto-fill in invoices | Must Have |
| Payment Proof Upload | File upload, preview, association with invoices | Must Have |
| Transaction History | List, filter, search, export invoices | Must Have |
| PDF Generation | Professional templates, download, print | Must Have |
| Custom Branding | Logo upload, color customization | Nice to Have (Pro) |
| Recurring Invoices | Auto-generate monthly invoices | Future Phase |
| Team Access | Multiple users per account | Future Phase |

### 4.2 Out of Scope

| Item | Reason | Future Phase? |
|------|--------|---------------|
| Client Portal | Clients don't need access, only freelancers | Yes (Phase 2) |
| Payment Gateway Integration | Focus on manual bank transfer proof first | Yes (Phase 2) |
| Mobile App (Native) | Responsive web app is sufficient for MVP | Maybe (Phase 3) |
| OCR for Receipts | Too complex for MVP, manual upload works | Yes (Phase 2) |
| Multi-language | English first, then localize | Yes (Phase 2) |
| API for Third Parties | Not needed for core value prop | Maybe (Phase 3) |

### 4.3 Change Control Process

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Change    │────▶│   Impact    │────▶│   Review    │────▶│  Decision   │
│   Request   │     │  Analysis   │     │   by PO     │     │ & Backlog   │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
     │                    │                   │                    │
     │                    │                   │                    │
     ▼                    ▼                   ▼                    ▼
 Anyone on Team      Tech Lead +        Product Owner        Backlog Updated
 Submits Ticket      Dev Assess         Approves/Rejects     + Sprint Plan
```

**Change Control Threshold:**
- Effort > 3 story points → Product Owner approval required
- Impacts launch date → Steering review (if applicable)
- New feature request → Added to backlog, prioritized next sprint planning

---

## 5. WORK BREAKDOWN STRUCTURE

### 5.1 WBS Hierarchy

```
1. Invoice Generator App
├── 1.1 Phase 0: Setup & Discovery (Week 1-2)
│   ├── 1.1.1 Project Kickoff
│   ├── 1.1.2 Supabase Setup
│   ├── 1.1.3 Development Environment Setup
│   ├── 1.1.4 Requirement Validation
│   └── 1.1.5 Competitive Research
│
├── 1.2 Phase 1: Design (Week 3-4)
│   ├── 1.2.1 Architecture Design
│   ├── 1.2.2 Database Schema Design
│   ├── 1.2.3 UI/UX Design System
│   ├── 1.2.4 Component Library Design
│   └── 1.2.5 Design Sign-off
│
├── 1.3 Phase 2: Core Development (Week 5-14)
│   ├── 1.3.1 Sprint 1-2: Authentication + Database Setup
│   ├── 1.3.2 Sprint 3-4: Dashboard & Analytics
│   ├── 1.3.3 Sprint 5-6: Invoice Management (Core)
│   ├── 1.3.4 Sprint 7-8: Client Management + Payment Proof
│   ├── 1.3.5 Sprint 9-10: PDF Generation + Transaction History
│
├── 1.4 Phase 3: Testing & Polish (Week 15-16)
│   ├── 1.4.1 System Integration Testing
│   ├── 1.4.2 Performance Testing
│   ├── 1.4.3 Security Testing
│   ├── 1.4.4 User Acceptance Testing (Beta)
│   └── 1.4.5 Bug Fixes & Polish
│
└── 1.5 Phase 4: Launch & Marketing (Week 15-16)
    ├── 1.5.1 Production Deployment
    ├── 1.5.2 Landing Page + Documentation
    ├── 1.5.3 Marketing Materials
    ├── 1.5.4 Launch Announcement
    └── 1.5.5 Post-Launch Support
```

### 5.2 Effort Estimation Summary

| Phase | Duration | Effort (Man-days) |
|-------|----------|-------------------|
| Phase 0: Setup | 2 weeks | 10 |
| Phase 1: Design | 2 weeks | 10 |
| Phase 2: Core Development | 10 weeks | 100 |
| Phase 3: Testing | 2 weeks | 20 |
| Phase 4: Launch | 2 weeks | 15 |
| **Total** | **18 weeks** | **155 man-days** |

---

## 6. MODULE & FEATURE SCHEDULE

### 6.1 Module Development Sequence

| Sprint | Module | Features | Dependencies | Deliverables |
|--------|--------|----------|--------------|--------------|
| S1-S2 | Authentication | Signup, login, session, logout | None | Working auth system |
| S3-S4 | Dashboard & Analytics | Revenue metrics, charts, analytics | Auth | Dashboard with insights |
| S5-S6 | Invoice Mgmt | Create, edit, calculate, save | Dashboard | Invoice CRUD |
| S7-S8 | Client Mgmt + Upload | Client DB, file upload | Invoice | Full invoice flow |
| S9-S10 | PDF + History | PDF gen, transaction list | All above | MVP complete |
| S11-S12 | Polish + Beta | Bug fixes, UX improvements | MVP | Beta-ready product |
| S13-S14 | Launch Prep | Landing page, docs, marketing | Beta | Launch-ready |

### 6.2 Feature Priority Matrix

| Feature | Business Value | Technical Complexity | Dependencies | Priority | Sprint |
|---------|---------------|---------------------|--------------|----------|--------|
| Email/Password Auth | High | Low | None | P0 | S1 |
| Create Invoice Form | High | Medium | Auth | P0 | S3 |
| Auto-calculation (DP, Total) | High | Low | Create Invoice | P0 | S3 |
| Upload Payment Proof | High | Medium | Auth, Storage | P0 | S5 |
| Generate PDF | High | High | Invoice, Upload | P0 | S7 |
| Transaction History | High | Low | Invoice | P0 | S7 |
| Invoice Templates (3) | Medium | Medium | PDF | P1 | S7 |
| Client Database | Medium | Low | Invoice | P1 | S5 |
| Custom Branding | Low | Medium | PDF | P2 | S9 |
| Export Data (JSON/CSV) | Low | Low | History | P2 | S9 |

---

## 7. SPRINT PLANNING DETAIL

### 7.1 Sprint 1-2: Foundation & Authentication

**Objective:** Setup development environment, Supabase project, and implement authentication system with security-first approach.

| Story ID | Story Title | Story Points | Assignee | Status |
|----------|-------------|--------------|----------|--------|
| US-AUTH-01 | Email/Password Signup | 5 | Backend Dev | Planned |
| US-AUTH-02 | Email/Password Login | 5 | Backend Dev | Planned |
| US-AUTH-03 | Session Management | 3 | Frontend Dev | Planned |
| US-AUTH-04 | Logout Functionality | 2 | Frontend Dev | Planned |
| US-SEC-01 | Rate Limiting Implementation | 5 | Backend Dev | Planned |
| US-SEC-02 | Security Headers (CSP, HSTS) | 3 | Frontend Dev | Planned |
| US-SETUP-01 | Supabase Project Setup | 3 | Tech Lead | Planned |
| US-SETUP-02 | Database Schema with RLS | 8 | Backend Dev | Planned |
| US-SETUP-03 | Development Environment Setup | 3 | All Devs | Planned |
| US-UI-01 | shadcn/ui Setup & Configuration | 5 | Frontend Dev | Planned |
| US-UI-02 | Basic Layout Components (Sidebar, Navbar) | 5 | Frontend Dev | Planned |
| **Total** | | **42** | | |

**Sprint Deliverables:**
- [ ] Supabase project configured
- [ ] Database tables created (users, clients, invoices, transactions, receipts)
- [ ] **Row Level Security policies implemented and tested**
- [ ] Email/password authentication working
- [ ] Email/password login working
- [ ] User session management working
- [ ] Logout functionality working
- [ ] **shadcn/ui installed and configured**
- [ ] **Basic layout components (sidebar, navbar, header)**
- [ ] **Rate limiting on auth endpoints (10 attempts/hour/IP)**
- [ ] **Security headers configured (CSP, HSTS, X-Frame-Options)**
- [ ] **Audit logging setup for all auth events**

**Security Acceptance Criteria:**
- [ ] RLS policies prevent cross-user data access
- [ ] Passwords meet complexity requirements (8+ chars, mixed case, numbers)
- [ ] JWT tokens stored in HTTP-only cookies
- [ ] Failed login attempts logged and rate-limited
- [ ] All API endpoints require authentication

**Risks/Dependencies:**
- Supabase setup must be completed first
- Email confirmation configuration in Supabase Dashboard
- **Security audit of RLS policies required before production**

---

### 7.2 Sprint 3-4: Dashboard & Analytics

**Objective:** Build comprehensive dashboard with revenue metrics, charts, and business insights.

| Story ID | Story Title | Story Points | Assignee | Status |
|----------|-------------|--------------|----------|--------|
| US-DASH-01 | Revenue Overview Cards | 5 | Frontend Dev | Planned |
| US-DASH-02 | Monthly Revenue Chart (Line/Bar) | 8 | Frontend Dev | Planned |
| US-DASH-03 | Payment Status Chart (Pie/Donut) | 5 | Frontend Dev | Planned |
| US-DASH-04 | Recent Invoices List | 5 | Frontend Dev | Planned |
| US-DASH-05 | Date Range Filter | 5 | Frontend Dev | Planned |
| US-DASH-06 | Dashboard API Endpoints | 8 | Backend Dev | Planned |
| US-DASH-07 | Revenue Aggregation Queries | 5 | Backend Dev | Planned |
| US-UI-03 | shadcn/ui Cards & Tables Integration | 5 | Frontend Dev | Planned |
| US-UI-04 | Chart Components with Recharts | 8 | Frontend Dev | Planned |
| **Total** | | **54** | | |

**Sprint Deliverables:**
- [ ] Revenue overview cards (Total, Paid, Pending, Overdue)
- [ ] Monthly revenue trend chart (line or bar chart)
- [ ] Payment status distribution chart (pie/donut)
- [ ] Recent invoices table (last 5-10)
- [ ] Date range filter (this month, quarter, year, custom)
- [ ] Backend API for dashboard metrics
- [ ] Database queries for revenue aggregation
- [ ] shadcn/ui cards, tables, badges integrated
- [ ] Recharts library integrated with sample charts
- [ ] Responsive dashboard layout

**Dashboard Metrics to Implement:**
- [ ] Total Revenue (SUM all invoices)
- [ ] Paid Revenue (SUM paid invoices)
- [ ] Pending Revenue (SUM pending invoices)
- [ ] Overdue Amount (SUM overdue invoices)
- [ ] Total Invoices Count
- [ ] Paid Invoices Count
- [ ] Average Invoice Value
- [ ] Monthly Growth Percentage

**Security Acceptance Criteria:**
- [ ] Dashboard only shows user's own data (RLS enforced)
- [ ] API endpoints require authentication
- [ ] Date range parameters validated
- [ ] No SQL injection via filter parameters

**Risks/Dependencies:**
- Authentication must be complete
- shadcn/ui components must be configured
- **Recharts learning curve for complex visualizations**

---

### 7.3 Sprint 5-6: Invoice Management Core

**Objective:** Implement core invoice creation, editing, and management features.

| Story ID | Story Title | Story Points | Assignee | Status |
|----------|-------------|--------------|----------|--------|
| US-INV-01 | Create Invoice Form | 8 | Frontend Dev | Planned |
| US-INV-02 | Auto-calculation (Subtotal, Tax, Total) | 5 | Frontend Dev | Planned |
| US-INV-03 | DP Percentage Calculation | 3 | Frontend Dev | Planned |
| US-INV-04 | Save Invoice to Database | 5 | Backend Dev | Planned |
| US-INV-05 | Edit Invoice (Draft only) | 5 | Full-stack | Planned |
| US-INV-06 | Invoice List View | 5 | Frontend Dev | Planned |
| US-INV-07 | Invoice Status Management | 3 | Backend Dev | Planned |
| US-INV-08 | Auto-increment Invoice Numbers | 3 | Backend Dev | Planned |
| **Total** | | **37** | | |

**Sprint Deliverables:**
- [ ] Invoice creation form with all fields
- [ ] Real-time calculation (subtotal, tax, total, DP, balance)
- [ ] Invoice save to database
- [ ] Invoice list view with filtering
- [ ] Invoice edit functionality
- [ ] Invoice status tracking (draft, pending, paid, overdue)
- [ ] Auto-generated invoice numbers (INV-2026-001)

**Risks/Dependencies:**
- Authentication must be complete
- Database schema must support invoice items (JSONB)

---

### 7.3 Sprint 5-6: Invoice Management Core

**Objective:** Implement core invoice creation, editing, and management features.

| Story ID | Story Title | Story Points | Assignee | Status |
|----------|-------------|--------------|----------|--------|
| US-INV-01 | Create Invoice Form | 8 | Frontend Dev | Planned |
| US-INV-02 | Auto-calculation (Subtotal, Tax, Total) | 5 | Frontend Dev | Planned |
| US-INV-03 | DP Percentage Calculation | 3 | Frontend Dev | Planned |
| US-INV-04 | Save Invoice to Database | 5 | Backend Dev | Planned |
| US-INV-05 | Edit Invoice (Draft only) | 5 | Full-stack | Planned |
| US-INV-06 | Invoice List View | 5 | Frontend Dev | Planned |
| US-INV-07 | Invoice Status Management | 3 | Backend Dev | Planned |
| US-INV-08 | Auto-increment Invoice Numbers | 3 | Backend Dev | Planned |
| **Total** | | **37** | | |

**Sprint Deliverables:**
- [ ] Invoice creation form with all fields
- [ ] Real-time calculation (subtotal, tax, total, DP, balance)
- [ ] Invoice save to database
- [ ] Invoice list view with filtering
- [ ] Invoice edit functionality
- [ ] Invoice status tracking (draft, pending, paid, overdue)
- [ ] Auto-generated invoice numbers (INV-2026-001)

**Risks/Dependencies:**
- Authentication must be complete
- Database schema must support invoice items (JSONB)

---

### 7.4 Sprint 7-8: Client Management + Payment Proof Upload

**Objective:** Implement client database and file upload functionality with security validation.

| Story ID | Story Title | Story Points | Assignee | Status |
|----------|-------------|--------------|----------|--------|
| US-CLI-01 | Add Client | 5 | Frontend Dev | Planned |
| US-CLI-02 | Client List View | 3 | Frontend Dev | Planned |
| US-CLI-03 | Edit Client | 3 | Frontend Dev | Planned |
| US-CLI-04 | Client Auto-fill in Invoice | 5 | Frontend Dev | Planned |
| US-PAY-01 | File Upload (Drag & Drop) | 8 | Frontend Dev | Planned |
| US-PAY-02 | File Storage in Supabase | 5 | Backend Dev | Planned |
| US-PAY-03 | File Preview | 5 | Frontend Dev | Planned |
| US-PAY-04 | Link Receipt to Invoice | 5 | Backend Dev | Planned |
| US-SEC-03 | File Type Validation (MIME) | 5 | Backend Dev | Planned |
| US-SEC-04 | File Upload Rate Limiting | 3 | Backend Dev | Planned |
| **Total** | | **47** | | |

**Sprint Deliverables:**
- [ ] Client CRUD operations
- [ ] Client search and selection
- [ ] Auto-fill client info in invoice form
- [ ] File upload component (drag & drop)
- [ ] File storage in Supabase Storage
- [ ] File preview functionality
- [ ] Receipt linked to invoice/transaction
- [ ] **File type validation (MIME type check)**
- [ ] **File size limit enforcement (max 5MB)**
- [ ] **Upload rate limiting (max 10 uploads/hour)**
- [ ] **Virus scanning integration (ClamAV/Cloudflare)**
- [ ] **UUID-based filename generation (no original filenames)**

**Security Acceptance Criteria:**
- [ ] Only authenticated users can upload files
- [ ] Users can only access their own files (RLS + folder isolation)
- [ ] File types restricted to JPG, PNG, PDF only
- [ ] File headers validated (not just extension)
- [ ] Signed URLs with expiration (1 hour) for file access
- [ ] Upload attempts logged for audit trail

**Risks/Dependencies:**
- Invoice management must be complete
- Supabase Storage bucket configuration required
- **Virus scanning service setup (ClamAV or Cloudflare)**

---

### 7.4 Sprint 7-8: PDF Generation + Transaction History

**Objective:** Implement PDF generation and complete transaction history with security controls.

| Story ID | Story Title | Story Points | Assignee | Status |
|----------|-------------|--------------|----------|--------|
| US-PDF-01 | PDF Template Design | 8 | Frontend Dev | Planned |
| US-PDF-02 | PDF Generation with @react-pdf/renderer | 8 | Frontend Dev | Planned |
| US-PDF-03 | Include Payment Proof Reference in PDF | 5 | Frontend Dev | Planned |
| US-PDF-04 | Download/Print PDF | 3 | Frontend Dev | Planned |
| US-HIST-01 | Transaction History List | 5 | Frontend Dev | Planned |
| US-HIST-02 | Filter by Status | 5 | Frontend Dev | Planned |
| US-HIST-03 | Search Invoices | 5 | Frontend Dev | Planned |
| US-HIST-04 | Export Data (JSON) | 5 | Backend Dev | Planned |
| US-SEC-05 | Input Sanitization for PDF | 5 | Frontend Dev | Planned |
| US-SEC-06 | Export Authentication Check | 3 | Backend Dev | Planned |
| **Total** | | **52** | | |

**Sprint Deliverables:**
- [ ] Professional PDF template
- [ ] PDF generation from invoice data
- [ ] Payment proof reference in PDF
- [ ] PDF download and print functionality
- [ ] Transaction history table view
- [ ] Filter by status (all, pending, paid, overdue)
- [ ] Search by invoice number or client name
- [ ] Export invoices to JSON
- [ ] **Input sanitization to prevent XSS in PDF**
- [ ] **Authentication check on data export**
- [ ] **Rate limiting on export (max 5 exports/hour)**
- [ ] **PDF watermark with user info (anti-fraud)**

**Security Acceptance Criteria:**
- [ ] All user inputs sanitized before PDF generation
- [ ] PDF generation doesn't execute JavaScript (XSS prevention)
- [ ] Export limited to user's own data only (RLS enforced)
- [ ] Export actions logged in audit trail
- [ ] PDF includes security metadata (timestamp, invoice hash)

**Risks/Dependencies:**
- All previous modules must be complete
- @react-pdf/renderer learning curve
- **XSS vulnerability in PDF generation must be tested**

---

### 7.5 Sprint 9-10: Polish + Beta Testing

**Objective:** Bug fixes, UX improvements, security hardening, and beta testing with real users.

| Story ID | Story Title | Story Points | Assignee | Status |
|----------|-------------|--------------|----------|--------|
| US-UX-01 | Responsive Design Improvements | 5 | Frontend Dev | Planned |
| US-UX-02 | Loading States & Error Handling | 5 | Frontend Dev | Planned |
| US-PERF-01 | Performance Optimization | 5 | Backend Dev | Planned |
| US-BUG-01 | Bug Fixes from Beta Testing | 13 | All Devs | Planned |
| US-FEAT-01 | Custom Branding (Logo, Colors) | 8 | Frontend Dev | Planned |
| US-FEAT-02 | Multiple Invoice Templates | 8 | Frontend Dev | Planned |
| US-SEC-07 | Multi-Factor Authentication (2FA) | 8 | Backend Dev | Planned |
| US-SEC-08 | Session Management UI | 5 | Frontend Dev | Planned |
| US-SEC-09 | Security Audit & Penetration Test | 13 | Security Team | Planned |
| **Total** | | **70** | | |

**Sprint Deliverables:**
- [ ] Mobile-responsive design
- [ ] Loading states for all async operations
- [ ] Error handling and user feedback
- [ ] Performance optimizations (page load < 2s)
- [ ] Bug fixes from beta testing feedback
- [ ] Custom branding (logo upload, color picker)
- [ ] 3 invoice templates
- [ ] **MFA/2FA setup (TOTP-based)**
- [ ] **Session management UI (view active sessions, revoke)**
- [ ] **Security audit completed (0 critical findings)**
- [ ] **Penetration test report**

**Security Acceptance Criteria:**
- [ ] OWASP Top 10 vulnerabilities tested and mitigated
- [ ] RLS policies penetration tested
- [ ] File upload bypass attempts blocked
- [ ] Authentication bypass attempts blocked
- [ ] XSS injection attempts blocked
- [ ] SQL injection attempts blocked
- [ ] Rate limiting effective against brute force
- [ ] Audit logs capture all security events

**Risks/Dependencies:**
- Security audit may reveal critical issues requiring rework
- Beta testers may find UX issues
- **Penetration test must be completed before launch**

---

### 7.6 Sprint 11-12: Launch Preparation

**Objective:** Prepare for public launch with marketing materials and documentation.

| Story ID | Story Title | Story Points | Assignee | Status |
|----------|-------------|--------------|----------|--------|
| US-LAUNCH-01 | Landing Page | 8 | Frontend Dev | Planned |
| US-LAUNCH-02 | Documentation / User Guide | 5 | Tech Writer | Planned |
| US-LAUNCH-03 | Pricing Page + License System | 8 | Backend Dev | Planned |
| US-LAUNCH-04 | Marketing Materials | 5 | Designer | Planned |
| US-LAUNCH-05 | Production Deployment | 5 | DevOps | Planned |
| US-LAUNCH-06 | Analytics Setup | 3 | Backend Dev | Planned |
| **Total** | | **34** | | |

**Sprint Deliverables:**
- [ ] Landing page with features and pricing
- [ ] User documentation and FAQs
- [ ] License key system for one-time purchase
- [ ] Marketing materials (screenshots, demo video)
- [ ] Production deployment on Vercel
- [ ] Analytics tracking (Google Analytics / Plausible)

---

## 8. TIMELINE & MILESTONES

### 8.1 Project Timeline (Gantt Representation)

```
                    Feb         Mar         Apr         May         Jun
                    W1  W2  W3  W4  W5  W6  W7  W8  W9  W10 W11 W12 W13 W14 W15 W16 W17 W18
                    |   |   |   |   |   |   |   |   |   |   |   |   |   |   |   |   |   |
Phase 0: Setup      ███ ███
Phase 1: Design         ███ ███
Phase 2: Core Dev           ████████████████████████████████████
Phase 3: Testing                                                        ███ ███
Phase 4: Launch                                                             ███ ███
                    |   |   |   |   |   |   |   |   |   |   |   |   |   |   |   |   |   |
Milestones:         ▲       ▲               ▲                           ▲       ▲       ▲
                   M1      M2              M3                          M4      M5      M6
                 Kickoff  Design         Dashboard                   Testing  Beta   Launch
                          Complete       Complete
```

### 8.2 Key Milestones Detail

| ID | Milestone | Target Date | Entry Criteria | Exit Criteria | Deliverables |
|----|-----------|-------------|----------------|---------------|--------------|
| M1 | Project Kickoff | Week 1 | BRD approved | Team onboarded | Project charter, team ready |
| M2 | Design Complete | Week 4 | Requirements final | UI/UX approved | Design system, DB schema |
| M3 | Dashboard Complete | Week 8 | Design approved | Dashboard with charts working | Revenue metrics, analytics |
| M4 | MVP Ready | Week 12 | Dashboard accepted | Core features working | MVP demo (Auth, Dashboard, Invoice, PDF) |
| M5 | Feature Complete | Week 14 | MVP accepted | All features coded | Full feature set |
| M6 | Beta Testing Complete | Week 16 | SIT passed | UAT sign-off | Beta feedback, bug fixes |
| M7 | Public Launch | Week 18 | UAT approved | Production live | Launch announcement |

### 8.3 Critical Path

```
[Kickoff] ─▶ [Supabase Setup] ─▶ [Auth] ─▶ [Dashboard] ─▶ [Invoice CRUD] ─▶ [PDF Gen] ─▶ [Beta] ─▶ [Launch]
    │              │                │           │              │              │           │          │
    └─ 1 week      └─ 1 week        └─ 2 weeks  └─ 4 weeks     └─ 4 weeks     └─ 2 weeks  └─ 2 weeks │
                                                                                                      │
                                               Critical Path: 18 weeks ───────────────────────────────┘
```

---

## 9. RESOURCE PLAN

### 9.1 Resource Loading

| Role | Week 1-4 | Week 5-8 | Week 9-12 | Week 13-16 |
|------|----------|----------|-----------|------------|
| Product Owner | 50% | 50% | 50% | 75% |
| Tech Lead | 100% | 100% | 100% | 50% |
| Full-stack Dev (x2) | 50% | 100% | 100% | 50% |
| UI/UX Designer | 100% | 50% | 25% | 25% |
| QA Engineer | 25% | 50% | 100% | 100% |

### 9.2 Skills Matrix

| Skill | Required | Available (Team) | Gap | Mitigation |
|-------|----------|------------------|-----|------------|
| Next.js 15 (App Router) | High | High | No | - |
| Supabase | High | Medium | Yes | Documentation review in Week 1 |
| Tailwind CSS v4 | High | High | No | - |
| **shadcn/ui** | **High** | **Medium** | **Yes** | **Component documentation review** |
| **Recharts** | **Medium** | **Low** | **Yes** | **POC in Sprint 3, tutorial** |
| @react-pdf/renderer | Medium | Low | Yes | POC in Week 3 |
| TypeScript | High | High | No | - |

### 9.3 Leave & Holidays Calendar

| Period | Event | Impact | Mitigation |
|--------|-------|--------|------------|
| None planned | - | 0 days | Buffer included in timeline |

---

## 10. COMMUNICATION PLAN

### 10.1 Regular Meetings

| Meeting | Frequency | Participants | Duration | Day/Time | Output |
|---------|-----------|--------------|----------|----------|--------|
| Daily Standup | Daily | Dev Team | 15 min | 9:00 AM | Status update (async chat) |
| Sprint Planning | Bi-weekly | All | 2-4 hrs | Monday W1 | Sprint backlog |
| Sprint Review | Bi-weekly | All + PO | 1-2 hrs | Friday W2 | Demo, feedback |
| Sprint Retro | Bi-weekly | Dev Team | 1 hr | Friday W2 | Action items |
| 1:1 with PO | Weekly | Tech Lead + PO | 30 min | Wednesday | Blockers, decisions |

### 10.2 Reporting

| Report | Frequency | Audience | Format | Owner |
|--------|-----------|----------|--------|-------|
| Weekly Status | Weekly | PO, Team | Slack/Email | Tech Lead |
| Sprint Report | Bi-weekly | All stakeholders | Document | Tech Lead |
| Burn-down Chart | Per Sprint | Team | Jira/Linear | Tech Lead |
| Launch Readiness | Weekly (M4) | PO, Team | Checklist | Tech Lead |

### 10.3 Escalation Matrix

| Level | Issue Type | Escalation To | Response Time |
|-------|------------|---------------|---------------|
| L1 | Technical blockers | Tech Lead | 4 hours |
| L2 | Timeline/resource issues | Product Owner | 24 hours |
| L3 | Scope/pivot decisions | Product Owner | As needed |

---

## 11. RISK MANAGEMENT

### 11.1 Risk Register

| ID | Risk Description | Category | Prob | Impact | Score | Response | Owner | Status |
|----|------------------|----------|------|--------|-------|----------|-------|--------|
| R01 | Supabase free tier limits exceeded earlier than expected | Technical | Medium | Medium | 4 | Monitor usage, optimize queries | Tech Lead | Open |
| R02 | @react-pdf/renderer complexity causes delays | Technical | Medium | High | 6 | POC in Week 3, fallback to html2pdf | Frontend Dev | Open |
| R03 | Beta testers provide negative feedback on UX | Product | Low | High | 3 | Iterate quickly, gather feedback early | Product Owner | Open |
| R04 | **Security vulnerability in authentication** | **Security** | **Low** | **Critical** | **4** | **Security audit, penetration testing** | **Tech Lead** | **Open** |
| R05 | **Data breach - user data exposed** | **Security** | **Low** | **Critical** | **4** | **RLS policies, encryption, audit logging** | **Tech Lead** | **Open** |
| R06 | **File upload vulnerability (malware)** | **Security** | **Medium** | **High** | **6** | **Virus scanning, file type validation** | **Backend Dev** | **Open** |
| R07 | **RLS policy misconfiguration** | **Security** | **Medium** | **Critical** | **8** | **Security audit, penetration testing, code review** | **Tech Lead** | **Open** |
| R08 | Launch delayed due to scope creep | Schedule | Medium | High | 6 | Strict change control, prioritize MVP | Product Owner | Open |
| R09 | Low adoption after launch | Business | Medium | High | 6 | Marketing plan, early community building | Product Owner | Open |
| R10 | Team member unavailable (illness, emergency) | Resource | Low | Medium | 2 | Cross-training, documentation | Tech Lead | Open |
| R11 | **XSS vulnerability in PDF generation** | **Security** | **Medium** | **High** | **6** | **Input sanitization, CSP headers** | **Frontend Dev** | **Open** |
| R12 | **Brute force attack on authentication** | **Security** | **Medium** | **High** | **6** | **Rate limiting, MFA, account lockout** | **Backend Dev** | **Open** |
| R13 | **Session hijacking** | **Security** | **Low** | **Critical** | **4** | **HTTP-only cookies, secure flags, session timeout** | **Tech Lead** | **Open** |

**Risk Score Matrix:**
- Probability: Low=1, Medium=2, High=3
- Impact: Low=1, Medium=2, High=3, Critical=4P
- Score = Prob × Impact
- **Score ≥ 6:** High priority, immediate action required

**Security Risk Summary:**
- **Total Security Risks:** 8 (R04, R05, R06, R07, R11, R12, R13)
- **High Priority (Score ≥ 6):** R06, R07, R11, R12 (4 risks)
- **Mitigation Status:** All security risks have defined mitigation strategies

### 11.2 Risk Response Strategies

| Strategy | When to Use | Example |
|----------|-------------|---------|
| **Mitigate** | Reduce probability or impact | POC for @react-pdf/renderer |
| **Avoid** | High probability, high impact | Strict scope control to avoid delays |
| **Transfer** | Shift to third party | Use Supabase (managed service) |
| **Accept** | Low probability or impact | Team member unavailability (backup plan) |

### 11.3 Contingency Plan

| Scenario | Trigger | Contingency |
|----------|---------|-------------|
| PDF generation too complex | POC fails in Week 3 | Use alternative library (html2pdf, jsPDF) |
| Supabase costs exceed budget | Usage > 80% of free tier | Optimize queries, add caching |
| Launch delayed | Critical bugs in Week 14 | Delay launch by 2 weeks, communicate early |

---

## 12. QUALITY ASSURANCE PLAN

### 12.1 Quality Gates

| Gate | Phase | Entry Criteria | Exit Criteria | Approver |
|------|-------|----------------|---------------|----------|
| G1 | Design | BRD approved | UI/UX, Architecture approved | Tech Lead, PO |
| G2 | Development | Design approved | Code complete, unit tests pass | Tech Lead |
| G3 | Testing | Development complete | SIT, perf, security pass | QA Lead |
| G4 | UAT | Testing complete | UAT sign-off, bugs fixed | Product Owner |
| G5 | Go-Live | UAT complete | Production checklist complete | Product Owner |

### 12.2 Testing Strategy

| Test Type | Scope | Responsibility | Tools |
|-----------|-------|----------------|-------|
| Unit Test | Functions, components | Developers | Jest, React Testing Library |
| Integration Test | API, database | Developers, QA | Supabase local emulator |
| System Test (SIT) | End-to-end flows | QA | Playwright, Cypress |
| Performance Test | Load, stress | QA, DevOps | Lighthouse, k6 |
| **Security Test** | **Vulnerabilities, RLS, Auth** | **Security Team** | **OWASP ZAP, Burp Suite** |
| **Penetration Test** | **Full application security** | **Third-party** | **Manual + Automated** |
| **RLS Policy Test** | **Database access control** | **Backend Dev** | **Supabase RLS tests** |
| UAT | Business scenarios | Beta testers, PO | Manual |

### 12.3 Definition of Done

**Story Level:**
- [ ] Code complete and committed
- [ ] Unit tests written (>80% coverage)
- [ ] Code reviewed and approved
- [ ] Documentation updated
- [ ] No critical/major bugs
- [ ] **Security tests passed (for security-related stories)**

**Sprint Level:**
- [ ] All committed stories Done
- [ ] Sprint demo completed
- [ ] No critical bugs open
- [ ] Deployment to staging successful
- [ ] **Security scan passed (no new vulnerabilities)**

**Release Level:**
- [ ] All features tested
- [ ] Performance benchmarks met (page load < 2s)
- [ ] **Security audit passed (0 critical/high findings)**
- [ ] **Penetration test completed**
- [ ] **RLS policies verified**
- [ ] User documentation complete
- [ ] Deployment runbook ready

### 12.3.1 Security Testing Checklist

**Before each release:**

| Test | Description | Tool | Owner |
|------|-------------|------|-------|
| Authentication Bypass | Test if unauthenticated users can access protected routes | Manual + OWASP ZAP | Security Team |
| RLS Policy Test | Verify users can only access their own data | Supabase tests | Backend Dev |
| File Upload Bypass | Test if restricted file types can be uploaded | Manual | QA |
| XSS Testing | Test for cross-site scripting in forms and PDF | OWASP ZAP | Security Team |
| SQL Injection | Test for SQL injection vulnerabilities | SQLMap | Security Team |
| Rate Limiting | Verify rate limiting on auth and upload endpoints | k6 | Backend Dev |
| Session Management | Test session timeout and revocation | Manual | QA |
| CSRF Testing | Verify CSRF protection on forms | OWASP ZAP | Security Team |
| Security Headers | Verify CSP, HSTS, X-Frame-Options | securityheaders.com | Frontend Dev |
| Dependency Scan | Check for vulnerable npm packages | npm audit, Snyk | Tech Lead |

### 12.4 Defect Management

| Severity | Description | Response Time | Resolution Time |
|----------|-------------|---------------|-----------------|
| Critical | System down, data loss, security breach | 4 hours | 24 hours |
| Major | Feature not working, workaround exists | 24 hours | 3 days |
| Minor | Cosmetic, minor UX issue | 3 days | 1 week |
| Trivial | Enhancement, nice-to-have | Backlog | Next sprint |

### 12.4.1 Security Defect Classification

| Severity | Examples | Escalation |
|----------|----------|------------|
| **Critical** | RLS bypass, authentication bypass, data exposure | Immediate (1 hour), notify all stakeholders |
| **High** | XSS, CSRF, file upload bypass, rate limit bypass | 4 hours, notify Tech Lead + PO |
| **Medium** | Missing security headers, weak password policy | 24 hours, include in next sprint |
| **Low** | Information disclosure (non-sensitive), outdated dependency | Backlog, fix in next release |

**Security defects must be resolved before launch:**
- ✅ Zero Critical security defects
- ✅ Zero High security defects
- ✅ Medium defects documented with mitigation plan

---

## 13. DELIVERABLES MATRIX

### 13.1 Phase 0: Setup & Discovery

| Deliverable | Format | Owner | Due Date | Reviewer |
|-------------|--------|-------|----------|----------|
| Project Charter | Document | PO | Week 1 | Tech Lead |
| Supabase Project | Working env | Tech Lead | Week 2 | Dev Team |
| Development Setup | Working env | All Devs | Week 2 | Tech Lead |

### 13.2 Phase 1: Design

| Deliverable | Format | Owner | Due Date | Reviewer |
|-------------|--------|-------|----------|----------|
| Architecture Document | Document | Tech Lead | Week 3 | PO |
| Database Schema | Document | Backend Dev | Week 3 | Tech Lead |
| UI/UX Design System | Figma | Designer | Week 4 | PO, Dev Team |
| Component Library | Figma | Designer | Week 4 | Dev Team |

### 13.3 Phase 2-3: Development

| Deliverable | Format | Owner | Due Date | Reviewer |
|-------------|--------|-------|----------|----------|
| Authentication Module | Code | Backend Dev | Week 4 | Tech Lead |
| Invoice Management | Code | Full-stack | Week 8 | Tech Lead |
| Client Management | Code | Frontend Dev | Week 10 | Tech Lead |
| Payment Proof Upload | Code | Full-stack | Week 10 | Tech Lead |
| PDF Generation | Code | Frontend Dev | Week 12 | Tech Lead |
| Transaction History | Code | Frontend Dev | Week 12 | Tech Lead |
| API Documentation | OpenAPI | Backend Dev | Week 12 | Tech Lead |

### 13.4 Phase 4: Testing

| Deliverable | Format | Owner | Due Date | Reviewer |
|-------------|--------|-------|----------|----------|
| SIT Report | Document | QA | Week 13 | Tech Lead |
| Performance Test Report | Document | QA | Week 13 | Tech Lead |
| Security Audit Report | Document | Security Team | Week 13 | Tech Lead |
| Penetration Test Report | Document | Third-party | Week 14 | Tech Lead |
| RLS Policy Test Results | Document | Backend Dev | Week 13 | Tech Lead |
| UAT Test Cases | Document | PO | Week 13 | Beta Testers |
| UAT Execution Report | Document | PO | Week 14 | PO |
| OWASP Top 10 Test Results | Document | Security Team | Week 13 | Tech Lead |

### 13.4.1 Security Deliverables Checklist

| Deliverable | Description | Due Date | Status |
|-------------|-------------|----------|--------|
| Security Architecture Document | Detailed security design and controls | Week 4 | Planned |
| RLS Policy Documentation | All database policies documented and reviewed | Week 4 | Planned |
| Threat Model | Identified threats and mitigations | Week 4 | Planned |
| Security Test Plan | Comprehensive security testing strategy | Week 5 | Planned |
| Penetration Test Report | Third-party security assessment | Week 14 | Planned |
| Security Audit Report | Internal security audit results | Week 13 | Planned |
| Incident Response Plan | Security incident response procedures | Week 14 | Planned |
| Security Runbook | Production security monitoring guide | Week 15 | Planned |

### 13.5 Phase 5: Launch

| Deliverable | Format | Owner | Due Date | Reviewer |
|-------------|--------|-------|----------|----------|
| Landing Page | Web | Frontend Dev | Week 15 | PO |
| User Documentation | Document | Tech Writer | Week 15 | PO |
| Pricing & License System | Code | Backend Dev | Week 15 | Tech Lead |
| Production Deployment | Infrastructure | DevOps | Week 16 | Tech Lead |
| Marketing Materials | Media | Designer | Week 15 | PO |
| Launch Announcement | Blog/Social | PO | Week 16 | - |
| **Security Compliance Report** | Document | Security Team | Week 15 | Tech Lead |
| **Security Runbook** | Document | Tech Lead | Week 15 | DevOps |

---

## 14. SECURITY LAUNCH GATE

### 14.1 Security Go/No-Go Criteria

**Before public launch, ALL criteria must be met:**

#### Critical (Must Pass)
- [ ] **Zero Critical security vulnerabilities**
- [ ] **Zero High security vulnerabilities**
- [ ] **Penetration test completed with acceptable results**
- [ ] **RLS policies tested and verified (no cross-user data access)**
- [ ] **Authentication bypass testing passed**
- [ ] **File upload security testing passed**
- [ ] **Security headers configured and verified (A+ on securityheaders.com)**
- [ ] **Rate limiting effective against brute force attacks**
- [ ] **Audit logging functional for all security events**
- [ ] **Incident response plan documented**

#### High Priority (Should Pass)
- [ ] Multi-Factor Authentication (MFA) implemented
- [ ] Session management UI functional
- [ ] All Medium security defects documented with mitigation
- [ ] Dependency scan clean (no known vulnerable packages)
- [ ] CSP (Content Security Policy) configured
- [ ] HTTPS enforced (HSTS enabled)

#### Documentation (Must Have)
- [ ] Security Architecture Document
- [ ] RLS Policy Documentation
- [ ] Threat Model
- [ ] Incident Response Plan
- [ ] Security Runbook for operations
- [ ] User privacy policy (GDPR compliance)

### 14.2 Security Sign-Off

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Product Owner | _________________ | _________________ | _________ |
| Tech Lead | _________________ | _________________ | _________ |
| Security Lead | _________________ | _________________ | _________ |
| External Auditor | _________________ | _________________ | _________ |

**Security Launch Approval Statement:**

By signing this document, we certify that:
1. All critical security controls are implemented and tested
2. Penetration testing has been completed by qualified professionals
3. No known critical or high security vulnerabilities exist
4. Incident response procedures are documented and tested
5. The application is ready for public launch from a security perspective

---

## 15. PRICING & MONETIZATION STRATEGY

### 15.1 Pricing Model Overview

**One-Time Purchase License** (Not SaaS)

| Tier | Price | Target Audience | Key Features |
|------|-------|-----------------|--------------|
| **Free** | $0 | Students, hobbyists, testing | 5 invoices/month, basic templates, watermark |
| **Pro** | $49 | Freelancers, solopreneurs | Unlimited invoices, all templates, no watermark, 3 clients |
| **Business** | $99 | Small agencies, teams | Everything in Pro + unlimited clients, custom branding, priority support, white label |

### 15.2 Pricing Rationale

| Factor | Analysis |
|--------|----------|
| **Competitor Pricing** | FreshBooks ($15/mo), Wave (free + paid add-ons), Zoho Invoice (free) |
| **Value Proposition** | One-time payment vs. recurring subscription = major differentiator |
| **Target Market** | Freelancers in developing countries (price-sensitive) + developed countries (value-conscious) |
| **Cost Structure** | $0/month infrastructure (free tier) → high margin on each sale |
| **Customer LTV** | $49 one-time vs. $180/year subscription = attractive for users, sustainable for us with volume |

### 15.3 Revenue Projections

| Scenario | Customers (Month 1-3) | Customers (Month 4-6) | Revenue (6 months) |
|----------|----------------------|----------------------|-------------------|
| **Conservative** | 30 (Pro) + 5 (Business) | 40 (Pro) + 10 (Business) | $4,305 |
| **Expected** | 50 (Pro) + 10 (Business) | 70 (Pro) + 20 (Business) | $7,370 |
| **Optimistic** | 100 (Pro) + 20 (Business) | 150 (Pro) + 40 (Business) | $15,660 |

**Calculation:**
- Pro: $49 × customers
- Business: $99 × customers
- Expected scenario: (50+70) × $49 + (10+20) × $99 = $5,880 + $2,970 = **$8,850**

### 15.4 Feature Comparison Matrix

| Feature | Free | Pro ($49) | Business ($99) |
|---------|------|-----------|----------------|
| Invoices per Month | 5 | Unlimited | Unlimited |
| Invoice Templates | 1 basic | 3 professional | 3 professional + custom |
| Payment Proof Upload | 1 per invoice | 5 per invoice | Unlimited |
| Clients | 3 | Unlimited | Unlimited |
| Transaction History | 30 days | Unlimited | Unlimited |
| Custom Branding | ❌ | ❌ | ✅ |
| White Label | ❌ | ❌ | ✅ |
| Priority Support | ❌ | ❌ | ✅ |
| Export Data | ❌ | ✅ | ✅ |
| Multi-device Sync | ✅ | ✅ | ✅ |
| Watermark | ✅ | ❌ | ❌ |

### 15.5 License Key System

**Implementation Approach:**

| Component | Description |
|-----------|-------------|
| License Generation | Gumroad / Lemon Squeezy / Self-hosted |
| License Validation | API call on app activation |
| Offline Mode | Cached license, validate every 30 days |
| Upgrade Path | Free → Pro → Business (pay difference) |

**Recommended:** Use **Gumroad** or **Lemon Squeezy** for:
- ✅ Payment processing
- ✅ License key generation
- ✅ Affiliate management
- ✅ Tax handling (VAT, GST)
- ✅ Refund management

**Cost:** 5-10% transaction fee (no monthly cost)

### 15.6 Go-to-Market Strategy

| Channel | Tactic | Expected Conversion |
|---------|--------|---------------------|
| **Product Hunt Launch** | Launch day campaign, early adopter discount | 50-100 customers |
| **Twitter / X** | Build in public, share progress, freelancer community | 20-30 customers |
| **Indie Hackers** | Share journey, post revenue updates | 10-20 customers |
| **Freelancer Forums** | Reddit r/freelance, r/Upwork, Facebook groups | 20-30 customers |
| **Content Marketing** | Blog posts: "How to invoice as a freelancer", SEO | Long-term, 5-10/month |
| **Referral Program** | 20% commission for referrals | 10-15% of sales |

### 15.7 Launch Promotion

**Launch Week Offer:**
- **20% discount** for first 100 customers
- Pro: $49 → **$39.20**
- Business: $99 → **$79.20**

**Bundle Offer:**
- Buy Business tier, get **1 year of priority support** (normally $50/year)

### 15.8 Refund Policy

| Policy | Detail |
|--------|--------|
| Refund Window | 30 days from purchase |
| Conditions | Any reason, no questions asked |
| Process | Email support → refund within 5 business days |
| License Revocation | Automatic upon refund |

### 15.9 Future Monetization (Phase 2+)

| Feature | Price | Target |
|---------|-------|--------|
| Client Portal (clients view invoices online) | $10/month add-on | Agencies |
| Payment Gateway Integration (Stripe, PayPal) | 1% transaction fee | High-volume users |
| Recurring Invoices (auto-generate monthly) | $5/month add-on | Subscription businesses |
| Team Access (multiple users) | $10/user/month | Small agencies |
| Custom Domain (invoices.yourcompany.com) | $5/month | White label users |

---

## APPENDIX

### A. Sprint Calendar 2026

| Sprint | Start Date | End Date | Phase |
|--------|------------|----------|-------|
| S0 | Feb 2 | Feb 15 | Setup |
| S1 | Feb 16 | Mar 1 | Design |
| S2 | Mar 2 | Mar 15 | Design |
| S3 | Mar 16 | Mar 29 | Core Dev |
| S4 | Mar 30 | Apr 12 | Core Dev |
| S5 | Apr 13 | Apr 26 | Core Dev |
| S6 | Apr 27 | May 10 | Core Dev |
| S7 | May 11 | May 24 | Testing |
| S8 | May 25 | Jun 7 | Launch |

### B. Abbreviations

| Abbr | Full Form |
|------|-----------|
| PO | Product Owner |
| BRD | Business Requirements Document |
| PEP | Project Execution Plan |
| MVP | Minimum Viable Product |
| SIT | System Integration Testing |
| UAT | User Acceptance Testing |
| RACI | Responsible, Accountable, Consulted, Informed |
| WBS | Work Breakdown Structure |
| LTV | Lifetime Value |
| SEO | Search Engine Optimization |
| **RLS** | **Row Level Security** |
| **MFA/2FA** | **Multi-Factor Authentication / Two-Factor Authentication** |
| **XSS** | **Cross-Site Scripting** |
| **CSRF** | **Cross-Site Request Forgery** |
| **CSP** | **Content Security Policy** |
| **HSTS** | **HTTP Strict Transport Security** |
| **OWASP** | **Open Web Application Security Project** |
| **JWT** | **JSON Web Token** |
| **TLS** | **Transport Layer Security** |
| **AES** | **Advanced Encryption Standard** |

---

*This document is part of the Invoice Generator App Project Documentation*
*Location: `/docs/projects/01/02-project-execution-plan.md`*
