# LadeStack — Portfolio & Product Ecosystem

Official portfolio site for **Girish Balaso Lade**, founder of [LadeStack](https://ladestack.in/) — a browser-native product ecosystem built around privacy-first, local-first software.

The site presents the LadeStack product line, engineering case studies, integration notes, pricing, changelog, blog, and legal pages, all wrapped in a single-page React application with dual-theme design tokens and motion-driven layout.

---

## Table of contents

- [Overview](#overview)
- [Live products featured](#live-products-featured)
- [Feature highlights](#feature-highlights)
- [Routes](#routes)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Available scripts](#available-scripts)
- [Testing](#testing)
- [Domain logic](#domain-logic)
- [Design system](#design-system)
- [Accessibility and performance](#accessibility-and-performance)
- [Deployment](#deployment)
- [Content editing](#content-editing)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## Overview

This repository contains the front-end for the LadeStack portfolio. It is a Vite + React 19 + TypeScript application, styled with Tailwind CSS v4 and animated with Framer Motion. No backend is required to run the marketing site — all content is typed and stored locally in `src/data/ecosystem.ts`.

The design goal is restraint: hairline borders, tabular numerals, explicit state, keyboard-first navigation, and identical quality in light and dark themes. The content goal is proof: each product gets a case study with architecture decisions, code excerpts, benchmarks, and a roadmap.

## Live products featured

| Product | Domain | What it does | Stack |
| --- | --- | --- | --- |
| LadeStack | [ladestack.in](https://ladestack.in/) | Ecosystem portal and 9-language product directory | Astro, TypeScript, Tailwind CSS |
| GB Coder | [code.ladestack.in](https://code.ladestack.in/) | Browser IDE with in-tab Node.js runtime | React, Monaco Editor, WebContainers, IndexedDB |
| LS PDF | [pdf.ladestack.in](https://pdf.ladestack.in/) | 17-in-1 local PDF suite, zero uploads | PDF.js, WebAssembly, Web Workers |
| MD2PDF | [md2pdf.ladestack.in](https://md2pdf.ladestack.in/) | GitHub Markdown to print-ready book | Next.js, KaTeX, GitHub API, Print CSS |
| Bharat Land Converter | [land.ladestack.in](https://land.ladestack.in/) | State-aware Indian land unit math | React, TypeScript, PWA |
| Swift Resume | [resume.ladestack.in](https://resume.ladestack.in/) | ATS-compliant A4 resume builder | React, LocalStorage, Print CSS |
| LS Image Compressor | [img.ladestack.in](https://img.ladestack.in/) | Client-side WebP/AVIF conversion | OffscreenCanvas, Web Workers, Vite |

## Feature highlights

- **Dual-theme design tokens** — every surface, border, and text color resolves through CSS variables defined in `src/index.css`. Theme switching is instant and persisted.
- **Command palette** — `Ctrl+K` / `Cmd+K` opens a keyboard-driven search across products, case studies, integrations, and pages.
- **Motion with intent** — Framer Motion spring presets, staggered section reveals, marquee track, and `MotionConfig reducedMotion="user"` so system motion preferences are respected.
- **Case-study detail pages** — slug-addressable deep dives with problem statement, architecture decisions, real code snippets, benchmark tables, and roadmap.
- **Integration catalogue** — per-tool pages describing how each technology is used, with code examples and filterable categories.
- **Interactive product mockups** — code-built showcases for GB Coder, LS PDF, MD2PDF, land conversion, and an MCP terminal, with no external screenshot dependencies.
- **Content-first architecture** — products, case studies, blog posts, changelog releases, testimonials, pricing tiers, and FAQs are typed interfaces in one data module.
- **Legal and community pages** — privacy policy, terms, cookie policy, contact, waitlist, and a designed 404.
- **SEO-ready document head** — descriptive title, meta description, Open Graph, and Twitter card tags in `index.html`.

## Routes

| Path | Page | Description |
| --- | --- | --- |
| `/` | `HomePage` | Hero, capability tabs, product grid, solution tracks, testimonials, FAQ |
| `/product` | `ProductPage` | Full product ecosystem catalogue with filtering |
| `/solutions` | `SolutionsPage` | Solution tracks mapped to products and architecture notes |
| `/case-study` | `CaseStudyIndexPage` | Case study index |
| `/case-study/:slug` | `CaseStudyDetailPage` | Deep dive per product |
| `/pricing` | `PricingPage` | Engagement tiers, billing toggle, comparison matrix |
| `/about` | `AboutPage` | Founder profile, background, philosophy |
| `/integrations` | `IntegrationsPage` | Technology catalogue |
| `/integrations/:slug` | `IntegrationDetailPage` | Per-technology usage and code example |
| `/changelog` | `ChangelogPage` | Release history |
| `/blogs` | `BlogsPage` | Article index |
| `/blogs/:slug` | `BlogDetailPage` | Article body with code sections |
| `/waitlist` | `WaitlistPage` | Launch countdown and signup form |
| `/contact` | `ContactPage` | Contact form and direct channels |
| `/privacy-policy` | `PrivacyPolicyPage` | Privacy policy |
| `/terms-conditions` | `TermsConditionsPage` | Terms of use |
| `/cookie-policy` | `CookiePolicyPage` | Cookie policy |
| `*` | `NotFoundPage` | Designed 404 |

Routing uses `BrowserRouter`. A host must rewrite unknown paths to `index.html` for deep links to work in production.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 |
| Language | TypeScript (strict, `noEmit`) |
| Build tool | Vite 8 |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` |
| Motion | Framer Motion 14 and `motion` |
| Icons | Lucide React |
| Routing | React Router DOM 7 |
| Toasts | Sonner |
| Utilities | clsx, tailwind-merge, canvas-confetti |
| AI SDK | `@google/genai` (available for AI-backed features) |
| Tests | `node:test` + `node:assert/strict` run through tsx |

The Vite config also copies `src/assets` into `dist/src/assets` at build time so root-relative image URLs written by generated content keep resolving after a production build. This plugin is intentional; do not remove it.

## Project structure

```text
accrue-pro/
├── index.html                     # Document shell, fonts, SEO meta
├── metadata.json                  # AI Studio app metadata
├── package.json
├── tsconfig.json                  # Strict TS, bundler resolution, @/* alias
├── vite.config.ts                 # React, Tailwind, asset copy plugin
├── .env.example                   # Documented environment variables
└── src/
    ├── main.tsx                   # React entry point
    ├── App.tsx                    # Shell, routes, scroll manager, palette
    ├── index.css                  # Tailwind import, tokens, base layer
    ├── assets/images/             # Hero, portrait, workspace, case study art
    ├── components/
    │   ├── Header.tsx             # Sticky nav, theme toggle, search trigger
    │   ├── Footer.tsx             # Sitemap, socials, legal links
    │   ├── CommandPalette.tsx     # Ctrl+K search dialog
    │   ├── InteractiveShowcase.tsx# Code-built product mockups
    │   ├── ThemeProvider.tsx      # Light/dark state and persistence
    │   └── ui/Primitives.tsx      # SectionBadge, RulerDivider, SafeImage, FAQ
    ├── data/ecosystem.ts          # All typed site content
    ├── lib/
    │   ├── animations.ts          # Shared spring and stagger presets
    │   ├── domain.ts              # Pure domain helpers
    │   └── domain.test.ts         # Unit tests for domain helpers
    └── pages/                     # One module per route area
```

## Getting started

**Prerequisites:** Node.js 20+ and npm (or bun, since `bun.lock` is present).

```bash
# 1. Install dependencies
npm install

# 2. Create a local environment file
cp .env.example .env

# 3. Start the dev server on port 3000
npm run dev
```

Open <http://localhost:3000>.

The dev server binds to `0.0.0.0`, so it is reachable from other devices on the same network.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | Only for AI features | Key used by `@google/genai` calls |
| `APP_URL` | Optional | Canonical hosted URL for self-referential links |
| `DISABLE_HMR` | Optional | Set to `true` to disable Vite HMR and file watching |

`.env` files are ignored by Git. Only `.env.example` is committed. Never commit real keys.

## Available scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run build` | Type-check-free production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run `tsc --noEmit` for type errors |
| `npm run clean` | Remove `dist/` and `server.js` |

## Testing

Domain logic is covered by `src/lib/domain.test.ts` using the Node test runner.

```bash
npx tsx --test src/lib/domain.test.ts
```

Covered behaviour:

- Land conversion across Guntha, Acre, and state-specific Bigha values
- Safe handling of negative and `NaN` input
- Yearly pricing discount calculation
- Catalogue filtering by category and search query
- Countdown formatting and expiry
- Email validation

Run `npm run lint` before opening a pull request.

## Domain logic

`src/lib/domain.ts` holds pure, framework-free functions used by multiple pages.

- `getUnitSqFt(unit, state)` — returns the square-foot baseline for a unit, applying regional overrides for Bigha, Biswa, and Kattha.
- `convertLandArea(value, from, to, state)` — converts between supported units and rounds to four decimals.
- `calculatePlanPrice(baseMonthly, yearly)` — applies the 20% yearly discount.
- `filterCatalogItems(items, query, category)` — case-insensitive category and full-text filter over titles, names, descriptions, and tags.
- `computeCountdown(targetMs, nowMs)` — returns zero-padded days, hours, minutes, seconds, and an `expired` flag.
- `validateEmail(email)` — trims and validates basic email syntax.

Regional baselines currently include Maharashtra, Uttar Pradesh, Bihar, and Rajasthan. Traditional units differ by state on purpose; the UI exposes the formula so results stay auditable.

## Design system

Tokens live in `src/index.css` under `:root` and `[data-theme='dark']`.

- Surfaces: `--bg-primary`, `--bg-secondary`, `--bg-tertiary`, `--surface-card`, `--surface-elevated`
- Borders: `--border-subtle`, `--border-card`, `--border-focus`
- Text: `--text-primary`, `--text-secondary`, `--text-muted`
- Accent and glass: `--accent`, `--glass-bg`, `--glass-border`, `--badge-bg`
- Typography: `--font-display` (Plus Jakarta Sans), `--font-sans` (DM Sans), `--font-mono` (JetBrains Mono)

Rules followed throughout:

1. Structure is separated with 1px hairline rules, not stacked shadows.
2. Both themes are authored, not inverted.
3. Numerals in metrics and benchmarks use tabular figures.
4. Motion uses the shared presets in `src/lib/animations.ts`; no ad-hoc durations.

## Accessibility and performance

- `MotionConfig reducedMotion="user"` disables non-essential motion when the OS requests it.
- Interactive controls are native buttons and anchors with visible focus states.
- Images render through `SafeImage`, which handles load failure and keeps layout stable.
- The command palette traps focus while open and closes on Escape.
- Icons are decorative and paired with text labels.
- Hero imagery is local, so there are no third-party image requests.
- Fonts are preconnected and loaded from Google Fonts with `display=swap`.

## Deployment

The output is a static bundle. Any static host works.

**Build and preview locally**

```bash
npm run build
npm run preview
```

**Vercel / Netlify / Cloudflare Pages**

- Build command: `npm run build`
- Output directory: `dist`
- Add a rewrite rule from `/*` to `/index.html` so client routes resolve.

**GitHub Pages**

Publish `dist` with a workflow, and add a `404.html` copy of `index.html` for client-side routing, or switch to hash routing.

Set `APP_URL` in the host environment to the deployed canonical URL.

## Content editing

Almost all copy lives in `src/data/ecosystem.ts` as typed exports:

- `FOUNDER_PROFILE` — name, headline, location, socials, education, philosophy
- `PRODUCTS` — product cards with stack and headline metric
- `SOLUTION_TRACKS` — solution narratives tied to products
- `CASE_STUDIES` — full case study records including code and benchmarks
- `INTEGRATIONS` — technology catalogue entries
- `BLOG_ARTICLES` — article metadata and section bodies
- `CHANGELOG_RELEASES` — release notes
- `PRICING_TIERS` and `COMPARISON_GROUPS` — pricing page data
- `TESTIMONIALS` and `FAQS` — social proof and FAQ content

Add an entry and its matching route page picks it up. Slugs must stay unique per collection.

## Contributing

1. Fork and create a feature branch.
2. Keep domain changes in `src/lib/domain.ts` and add tests beside them.
3. Reuse tokens and animation presets; do not hardcode colors or durations.
4. Run `npm run lint` and the test command before committing.
5. Describe the user-facing change in the pull request.

## License

No open-source license file is included. All rights reserved by Girish Balaso Lade unless a product repository states otherwise.

## Contact

- Website: [ladestack.in](https://ladestack.in/)
- Email: [admin@ladestack.in](mailto:admin@ladestack.in)
- GitHub: [github.com/girishlade111](https://github.com/girishlade111)
- LinkedIn: [linkedin.com/in/girish-lade](https://www.linkedin.com/in/girish-lade/)
- Location: Pune, Maharashtra, India
