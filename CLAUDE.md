# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run start    # Production server
npm run lint     # Run ESLint
```

## Tech Stack

- **Next.js 16** with App Router (TypeScript)
- **React 19**
- **Tailwind CSS v4** (configured via `@tailwindcss/postcss` in `postcss.config.mjs`)
- **Framer Motion** for all animations
- **React Hook Form** for the contact form

## Architecture

This is a Korean-language marketing/landing site for a political memoir writing service. It is a multi-page Next.js app using the App Router.

**Pages** (`app/`): `page.tsx` (home), `about/`, `contact/`, `content-plan/`, `packages/`, `process/`, `reviews/`

**Components** (`components/`):
- `home/` — Section components assembled in `app/page.tsx`: `HeroSection`, `ServiceFlowSection`, `WhySection`, `PackagesSection`, `ContentPlanSection`, `ProcessSection`, `ReviewsSection`, `CtaSection`
- `layout/` — `Navbar` (fixed, scroll-aware, mobile hamburger) and `Footer`
- `ui/` — Shared primitives: `Badge`, `Button`, `SectionTitle`
- `BookShowcase/` — Desktop CoverFlow and mobile ArcScroll carousel for book imagery

## Key Patterns

**Animation:** All interactive/animated components use `"use client"`. Scroll-triggered animations use `useInView` from Framer Motion with `{ once: true }`. Staggered animations use `delay: index * 0.2` patterns.

**Styling:** Custom design tokens are defined as CSS variables in `app/globals.css` and exposed as Tailwind utilities:
- `charcoal` (`#1C1C1E`) — primary dark background
- `gold` (`#C9A84C`) — accent/highlight color
- `cream` (`#F8F5EF`) — light background sections

**Fonts:** Noto Serif KR + Pretendard (Korean), Cormorant Garamond (display/italic). Loaded via `app/layout.tsx`.

**Path alias:** `@/*` resolves to the project root (e.g., `@/components/ui/Button`).
