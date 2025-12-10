# Product Requirements Document: My Bling

**Status**: Draft  
**Additional Authors**: Antigravity AI  
**Date**: 2025-12-07

## 1. Executive Summary

**Product Vision:**  
My Bling is a unified, clear, and simple personal finance management tool designed to give private individuals a complete and transparent view of their financial situation, empowering them to manage their wealth with confidence.

**Strategic Alignment:**  
This product addresses the critical need for a simplified, consolidated financial view ("Single Source of Truth") for individuals who currently struggle with fragmented information across multiple bank accounts, investments, and spreadsheets. By providing a free, comprehensive tool, we aim to capture a user base seeking clarity without the overhead of paid subscriptions or complex enterprise software.

**Resource Requirements:**  
- **Resources**: Zero-cost approach (Free tier services for hosting, DB, auth).
- **Team**: 1 Developer (Full Stack), 1 PM/Designer (User/AI).
- **Timeline**: MVP in 2-4 weeks.

## 2. Problem Statement & Opportunity

**Problem Definition:**  
Users face "messy information and dashboards" regarding their finances. They lack a consolidated view, leading to:
- Time wasted logging into multiple portals.
- Difficulty tracking net worth accurately.
- Anxiety due to lack of clarity.
- Reliance on manual, error-prone spreadsheets (like `Holdings Template.xlsx`).

**Opportunity Analysis:**  
There is a significant segment of users who want a "no-nonsense", free, and private personal finance tracker. Existing solutions are often:
- Too expensive.
- Too complex (enterprise focused).
- Invasive with ads/upselling.
My Bling fills the gap for a clean, privacy-focused, free tool.

**Success Criteria:**  
- **Primary Metric**: Number of users.
- **Secondary Metrics**: User retention rate, Number of accounts linked/assets tracked per user.

## 3. User Requirements & Stories

**Primary Persona: The "Clear-Sighted" Individual**
- **Demographics**: Private individual, likely holds multiple financial products (savings, stocks, maybe crypto or real estate).
- **Pain Points**: Overwhelmed by disparate login portals; hates manual Excel updates; wants a quick "health check" of finances.
- **Goals**: See total net worth in one glance; track asset performance over time.

**Core User Stories:**

*   **Epic: Portfolio Overview**
    *   As a user, I want a dashboard showing my total net worth so I can instantly know my financial standing.
    *   As a user, I want to see a breakdown of my assets by category (Cash, Equity, Real Estate) to understand my diversification.

*   **Epic: Asset Management**
    *   As a user, I want to manually add and update asset values so I can track items not automatically linked.
    *   As a user, I want to categorize my holdings (e.g., "Retirement", "Liquid Cash") for better organization.

*   **Epic: Data Privacy**
    *   As a user, I want to ensure my data is secure and not sold to third parties.

## 4. Functional Requirements

**Core Features (MVP - Must Have):**
1.  **Dashboard**: Total Net Worth display, Asset Allocation Pie Chart, Recent Activity.
2.  **Asset Management**: CRUD (Create, Read, Update, Delete) operations for assets.
    *   Fields: Name, Type (Cash, Stock, etc.), Value, Currency, Date Updated, Note.
3.  **Authentication**: Secure login/signup (Email/Password or Social Auth).
4.  **Mobile Responsive UI**: Fully functional on mobile browsers.

**Secondary Features (Nice to Have / Future):**
1.  **Historical Trend Line**: Chart showing net worth history.
2.  **Multi-currency Support**: Auto-conversion to a base currency.
3.  **Automatic Integrations**: Plaid/Yodlee integration (might violate "free" constraint if costs scale, stick to manual or CSV import for MVP).
4.  **Budgeting**: Income/Expense tracking (Phase 2).

## 5. Technical Requirements

**Architecture Specifications:**
*   **Type**: Web Application (PWA capabilities for mobile).
*   **Tech Stack (Greenfield Decision):**
    *   **Frontend**: Next.js (React) - for performance, SEO, and modern DX.
    *   **Styling**: Vanilla CSS / CSS Modules (Premium, clean design without heavy framework overhead unless requested).
    *   **Backend/Database/Auth**: Firebase or Supabase. (Recommendation: **Supabase** for PostgreSQL power + strong free tier).
    *   **Hosting**: Vercel (Free tier) or Netlify.

**Data Requirements:**
*   **User Data**: `users` table (ID, email, preferences).
*   **Asset Data**: `assets` table (ID, user_id, name, type, value, currency, updated_at).
*   **Security**: RLS (Row Level Security) enabled. Data encryption in transit and at rest.

**Performance:**
*   Load time < 1.5s on 4G.
*   99.9% Uptime (relying on Supabase/Vercel SLAs).

## 6. User Experience Requirements

**Design Principles:**
*   **Aesthetics**: "Wow" factor. Dark mode by default or easy toggle. Glassmorphism accents. High contrast for data legibility.
*   **Simplicity**: Minimal clicks to update a balance.
*   **Responsive**: Mobile-first design philosophy.

**Interface:**
*   **Login**: Clean, centered card.
*   **Home**: Big numbers for Net Worth. clear list of assets. FAB (Floating Action Button) for adding assets on mobile.

## 7. Non-Functional Requirements

*   **Security**: Secure HTTPs only.
*   **Compliance**: GDPR compliant (data export/delete options).
*   **Scalability**: Headless architecture allows scaling frontend and backend independently.

## 8. Success Metrics & Analytics

*   **Tracking**: Simple privacy-friendly analytics (e.g., Plausible or basic custom logging) to track "Asset Created" events and "Login" frequency.
*   **Goal**: 100 Active Users in first 3 months (organic).

## 9. Implementation Plan

**Phase 1: Foundation (Week 1)**
*   Setup Next.js project.
*   Setup Supabase project (Auth + DB).
*   Implement Design System (CSS variables, typography).

**Phase 2: Core Features (Week 2)**
*   Auth Flow.
*   Asset CRUD API & UI.
*   Dashboard aggregation logic.

**Phase 3: Polish & Launch (Week 3)**
*   Mobile responsiveness check.
*   Animations/Transitions.
*   Deployment.

## 10. Risk Assessment

*   **Risk**: Users won't manually enter data.
    *   *Mitigation*: Make manual entry extremely fast/delightful. Support CSV import (e.g., from `Holdings Template.xlsx`).
*   **Risk**: Free tier limits.
    *   *Mitigation*: Supabase/Firebase free tiers are generous enough for thousands of personal finance users.

