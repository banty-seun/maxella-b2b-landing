# Maxella — B2B Landing Page

Marketing site for **Maxella**, an AI-powered marketing platform for African financial institutions. Built pixel-perfect from a Figma design in Next.js 16 with the App Router.

Live routes:
- `/` — home
- `/contact-sales` — pilot signup form
- `/privacy-policy`
- `/terms-conditions`

## Tech stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS v4** (`@theme inline` tokens in `app/globals.css`)
- **Fonts** via `next/font/google`: Poppins, DM Sans, Manrope, Inter
- No client-side data layer — pages are static React Server Components except the nav, product carousel, footer form, and contact-sales form (marked `"use client"`).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Project structure

```
app/
├── layout.tsx                    # Root layout + font setup
├── page.tsx                      # Home page — composes all sections
├── globals.css                   # Tailwind v4 theme + custom utilities
│
├── components/
│   ├── Nav.tsx                   # Sticky glass nav with mobile drawer
│   ├── Hero.tsx                  # Hero copy + CTA
│   ├── DashboardMockup.tsx       # Marketing Agent UI mock (pure HTML/CSS)
│   ├── Stats.tsx                 # "Before the first client…" band
│   ├── MarketingAgent.tsx        # "5× bigger" section w/ campaign mock
│   ├── Features.tsx              # 4 alternating feature blocks
│   ├── Products.tsx              # Horizontal-scroll carousel (client)
│   ├── Industries.tsx            # For SMEs / For Enterprise cards
│   ├── WhyMaxella.tsx            # 3-pillar proof section
│   ├── FinalCTA.tsx              # Full-width closing CTA
│   ├── Footer.tsx                # Newsletter + link columns (client)
│   └── LegalShell.tsx            # Shared layout for Privacy / Terms
│
├── contact-sales/
│   ├── page.tsx                  # Server: heading + copy
│   └── ContactSalesForm.tsx      # Client: form with validation
│
├── privacy-policy/page.tsx       # 10 numbered sections
└── terms-conditions/page.tsx     # 13 numbered sections
```

## Design fidelity

- Sourced directly from the Maxella Figma file. All hex colours, font sizes, tracking values, container widths, and shadow tokens are carried over.
- Complex product-UI mockups (Marketing Agent dashboard, Active Campaign card, chat UI, Managed Services report) are **recreated in HTML/CSS** rather than imported as images, so they stay sharp at any resolution and can be theme-swapped in place.
- Responsive breakpoints: `sm` / `md` / `lg` roughly targeting 640 / 768 / 1024. Layout collapses to single column at `lg` and below; the products carousel becomes swipe-friendly; nav becomes a hamburger.
- Verified at 375 (mobile), 768 (tablet), and 1440 (desktop).

## Notes on the codebase

- **All primary CTAs go to `/contact-sales`.** The "Contact Sales" copy is used everywhere the design says "Start 30-day pilot"; changing that phrase back is a global find/replace on the label string only — hrefs stay the same.
- **The dashboard mockups are data-driven.** The stats, table rows, product cards, etc. are defined as arrays at the top of each component — swap them without touching JSX.
- **Legal pages share `LegalShell`** which exposes `LegalSection`, `LegalSubsection`, and `LegalList` primitives. Add or reorder clauses by editing the section JSX; numbering is passed explicitly.
- **Fonts are self-hosted** via `next/font/google` — no external font requests in production.

## Deployment

Standard Next.js — deploys unmodified to Vercel, Netlify, or any Node host with `npm run build && npm run start`.
