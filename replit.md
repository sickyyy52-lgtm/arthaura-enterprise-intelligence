# ARTHAURA / IgriX - Sovereign AI Infrastructure Website

## Overview
Premium, enterprise-grade sovereign AI infrastructure landing page for ARTHAURA's IGRIX platform. Dark futuristic aesthetic with layered dark backgrounds, cyan/teal accents, and purple highlights.

## Architecture
- **Frontend**: React + Vite single-page landing website
- **Backend**: Express.js (minimal, serves static frontend)
- **Styling**: Tailwind CSS with custom brand colors defined in `tailwind.config.ts`
- **Animations**: Framer Motion for scroll-based animations and transitions
- **Routing**: wouter (single page, hash-based section navigation)

## Key Files
- `client/src/pages/home.tsx` - Complete landing page with all sections
- `client/src/App.tsx` - Router setup
- `tailwind.config.ts` - Brand colors (arthaura namespace), custom animations
- `client/index.html` - Forced dark mode (`class="dark"`), SEO meta tags, Inter font

## Design System
- **Backgrounds**: #05070D (deep black), #0B0F1C (dark navy), #0E1324 (midnight blue)
- **Accents**: #00F5D4 (cyan), #00D9FF (cyan-blue)
- **Highlights**: #7B61FF (electric purple), #9D4EDD (deep purple)
- **Typography**: Inter font, geometric sans-serif
- **Cards**: Glassmorphic dark cards with subtle borders and glow effects

## Sections
1. Navigation (fixed, glass effect on scroll)
2. Hero (IgriX branding with hero image)
3. Intelligence Redefined (stats + feature cards)
4. Precision at Scale (metric bars + stats)
5. Built for Reliability (testing environments)
6. Universal Understanding (cross-modal intelligence)
7. Transforming Industries (industry grid)
8. Industry Validated (big stats + certifications)
9. The Future Starts Here (CTA)
10. Contact (form)
11. Footer
