# Arthaura — Sovereign AI Infrastructure Website

## Overview

Arthaura is a marketing/landing page website for a sovereign AI infrastructure platform targeting financial institutions in India's capital markets. The product being marketed is called **IGRIX** — an Institutional Intelligence Platform. The site emphasizes themes of auditability, fault tolerance, determinism, low latency (2.12ms), and 100% pipeline uptime.

The app is a full-stack TypeScript project with a React frontend and an Express backend. Currently, the backend has minimal functionality (no real API routes beyond the scaffolding), and the frontend is essentially a rich, animated single-page marketing site.

The design aesthetic is dark/futuristic with deep blacks (#05070D, #0B0F1C, #0E1324) and cyan/teal accents (#00F5D4, #00D9FF) with restrained purple highlights (#7B61FF, #9D4EDD). Uses Inter font family.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

- **Framework**: React 18 with TypeScript, bundled via Vite
- **Routing**: Wouter — routes: `/` (Home), `/igrix` (IGRIX subpage), and a 404 fallback
- **State/Data Fetching**: TanStack React Query v5
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming; forced dark mode via `class="dark"` on html element; custom Arthaura color palette in tailwind.config.ts
- **Animations**: Framer Motion — scroll-driven animations, parallax effects, staggered reveals, spring physics, and `prefers-reduced-motion` support
- **Motion System**: Unified timing constants (micro: 150ms, standard: 300ms, reveal: 600-800ms). All framer-motion animations use GPU-accelerated properties (transform/opacity). Non-GPU hover effects (boxShadow, background, border) are handled via CSS transitions in index.css.

The main page (`client/src/pages/home.tsx`) is the landing page. The IGRIX section lives on a dedicated subpage (`client/src/pages/igrix.tsx`) at `/igrix`, with its own nav, hero, feature cards, sovereign deployment section, and footer. Key animation/interaction features:
- **Scroll Progress Bar**: Thin cyan line at top using spring-based scaleX
- **Parallax Glow Orbs**: Background radial glows that move slower than foreground content
- **Section Reveal Animations**: FadeInUp with 20-24px translate, 0.7s cubic-bezier easing
- **Staggered Card Entrances**: 60ms delay between items with glass shimmer effect on first reveal
- **Animated Stat Counters**: Triggered on viewport entry with quartic easing
- **Nav Underline Sweep**: CSS-based underline animation on nav link hover
- **Dynamic Navbar**: CSS class toggle (nav-header-top/nav-header-scrolled) for transparent-to-solid transitions
- **Hero Cascade**: Micro-delay hierarchy (eyebrow → H1 → subheading → CTAs → stats)
- **CTA Glow Intensification**: CSS box-shadow transitions on hover
- **Smooth Anchor Scroll**: JavaScript-based with reduced-motion fallback to instant scroll
- **Icon Hover Glow**: CSS drop-shadow filter on SVG icons via icon-hover-container class

### CSS Classes (in index.css)

Custom motion/interaction classes added beyond the existing elevate system:
- `.nav-link-hover` + `.nav-underline` — sweep underline on hover
- `.form-input-field` — focus glow transition for form inputs
- `.shimmer-card` — one-time glass shimmer animation on card reveal
- `.icon-hover-container` — icon glow on hover
- `.nav-header-transition` / `.nav-header-top` / `.nav-header-scrolled` — navbar state transitions
- `.nav-cta-button` — nav contact button hover
- `.cta-primary` / `.cta-secondary` / `.cta-careers` — CTA button styles with glow
- `.about-igrix-link` — link with translate-x on hover
- `.glass-card-hover` — card border accent on hover
- `.contact-link-hover` — translate-y on hover
- All classes have `prefers-reduced-motion: reduce` overrides

**Path aliases:**
- `@/` → `client/src/`
- `@shared/` → `shared/`
- `@assets/` → `attached_assets/`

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
