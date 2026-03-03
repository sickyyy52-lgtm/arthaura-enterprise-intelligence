# Arthaura — AI Infrastructure Website

## Overview

Arthaura is a marketing/landing page website for an AI and infrastructure company focused on solving the fundamental gaps in artificial intelligence — from workflow integration to hardware-level architecture. The flagship product is **IGRIX** — an AI Operating System for institutional-grade deployment. The site emphasizes themes of governance, full-stack thinking, research-led development, and validation before claims.

The app is a full-stack TypeScript project with a React frontend and an Express backend. Currently, the backend has minimal functionality (no real API routes beyond the scaffolding), and the frontend is a rich, animated multi-page marketing site.

The design aesthetic is dark/futuristic with deep blacks (#05070D, #0B0F1C, #0E1324) and cyan/teal accents (#00F5D4, #00D9FF) with restrained purple highlights (#7B61FF, #9D4EDD). Uses Inter font family.

## User Preferences

Preferred communication style: Simple, everyday language.

## Site Structure

### Pages
- **Home** (`/`) — Nav, Hero, About (4 pillars), What We Build (3 layers), Research, Team (Founders), Footer
- **IGRIX** (`/igrix`) — Nav, Hero, Feature Cards, Sovereign Deployment, Performance Benchmarks, Footer
- **Contact** (`/contact`) — Nav, Contact Form (mailto), Footer

### Navigation
- Home(/#hero), About(/#about), IGRIX(/igrix), Team(/#team), Contact(/contact)
- Mobile hamburger menu on all 3 pages
- Logo: transparent PNG imported from `@assets/IMG_20260303_104728.jpg-removebg-preview_1772515362760.png`

### Content Sections (Home Page)
1. **Hero** — "Intelligence built from first principles" headline with gradient text
2. **About** — "AI needs infrastructure designed to endure" + extended body with bold accent lines
3. **Four Pillars** — Full-Stack Thinking, Governance by Architecture, Research-Led, Validation Before Claims (2x2 grid)
4. **What We Build** — Three Layers. One Infrastructure. (Layer I: Enterprise AI Governance, Layer II: IgriX OS, Layer III: Foundational Research)
5. **Research** — "The questions nobody is asking yet" — split layout
6. **Team** — 3 founder cards (Aditya Shelar, Vimarsh Mane, Sujal Kapale) with photos and LinkedIn
7. **Careers CTA** — "Exceptional operators build exceptional infrastructure"
8. **Footer** — Logo, tagline, social icons (LinkedIn, WhatsApp, Email), nav links

## System Architecture

### Frontend Architecture

- **Framework**: React 18 with TypeScript, bundled via Vite
- **Routing**: Wouter — routes: `/` (Home), `/igrix` (IGRIX subpage), `/contact` (Contact), and a 404 fallback
- **State/Data Fetching**: TanStack React Query v5
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming; forced dark mode; custom Arthaura color palette in tailwind.config.ts
- **Animations**: Framer Motion — scroll-driven animations, parallax effects, staggered reveals, spring physics, and `prefers-reduced-motion` support
- **Motion System**: Unified timing constants (micro: 120ms, standard: 300ms, reveal: 850ms, revealSlow: 1000ms). Easing: [0.16, 1, 0.3, 1]. All framer-motion animations use GPU-accelerated properties (transform/opacity). Non-GPU hover effects handled via CSS in index.css.
- **Responsive**: Full mobile support with hamburger menus, responsive grids (sm/md/lg breakpoints), mobile-optimized padding/margins

### Key Animation Components
- **FadeInUp** — y: 28px translate, 850ms cubic-bezier, margin: -80px trigger
- **StaggeredCard** — y: 32px + scale 0.97→1.0, 1000ms, 80ms stagger interval
- **ParallaxGlow** — Background radial glows with scroll-linked parallax
- **HoverIconWrap** — Spring physics with slight rotation on hover
- **ScrollProgressBar** — Thin cyan line at top using spring-based scaleX

### CSS Classes (in index.css)
- `.nav-link-hover` + `.nav-underline` — sweep underline on hover
- `.form-input-field` — focus glow transition for form inputs
- `.shimmer-card` — one-time glass shimmer animation on card reveal
- `.icon-hover-container` — icon glow on hover
- `.nav-header-transition` / `.nav-header-top` / `.nav-header-scrolled` — navbar state transitions
- `.mobile-menu-panel` / `.mobile-menu-open` / `.mobile-menu-closed` — mobile nav menu
- `.nav-cta-button` — nav contact button hover
- `.cta-primary` / `.hero-cta-primary` / `.hero-cta-ghost` / `.cta-careers` — CTA button styles with shine sweep
- `.glass-card-hover` / `.hover-elevate` / `.founder-card` — card hover effects
- All classes have `prefers-reduced-motion: reduce` overrides

**Path aliases:**
- `@/` → `client/src/`
- `@shared/` → `shared/`
- `@assets/` → `attached_assets/`

### Contact
- Email: shelar.aditya@arthaura.com (mailto)
- WhatsApp: +91 8446401304
- LinkedIn: linkedin.com/company/arthaura-inc

### Founder LinkedIn URLs
- Aditya Shelar: /aditya-shelar-842b45227
- Vimarsh Mane: /vimarsh-m-251999251
- Sujal Kapale: /sujalkapale

### Backend Architecture

- **Runtime**: Node.js with TypeScript, run via `tsx`
- **Framework**: Express v5
- **Structure**:
  - `server/index.ts` — app entry point
  - `server/routes.ts` — placeholder for API routes (prefixed `/api`)
  - `server/storage.ts` — storage interface with in-memory implementation
  - `server/static.ts` — serves built frontend assets in production
  - `server/vite.ts` — integrates Vite dev server in development

### Data Storage

- **Database**: PostgreSQL via Drizzle ORM (configured but not actively used)
- **Schema** (`shared/schema.ts`): Currently only a `users` table
- **Current Storage**: MemStorage (in-memory)

### Required Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (configured but not actively used)
- `SESSION_SECRET` — Session secret (available)
