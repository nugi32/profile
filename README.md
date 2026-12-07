# NUGLAB — Independent Technology Practice

> Ideas into systems. Experiments into engineering.

Production website for NUGLAB (https://nuglab.my.id) — the independent
technology practice of **Nugi**, Web3 Developer & Blockchain Engineer.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion,
and React Three Fiber.

---

## Quick start

```bash
npm install
npm run dev      # development server at http://localhost:3000
npm run build    # production build (also type-checks)
npm run start    # serve the production build
npm run lint     # ESLint (next/core-web-vitals + next/typescript)
```

No environment variables are required. Fonts are fetched by `next/font`
at build time, so the first build needs an internet connection.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, React 19) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first tokens in `src/app/globals.css`) |
| Motion | Framer Motion (entrance / hover / page transitions) |
| 3D | React Three Fiber + Drei (`Environment` rendered locally from Lightformers — no external HDRIs) |
| Theme | next-themes (class strategy, system-aware, persisted) |
| Icons | Lucide React |
| Fonts | Space Grotesk (display), Inter (body), IBM Plex Mono (metadata) via `next/font` |

## Project structure

```
src/
├── app/                    # Routes (App Router)
│   ├── layout.tsx          # Fonts, metadata, JSON-LD, backdrop layers, nav/footer
│   ├── template.tsx        # Page-enter transition
│   ├── page.tsx            # Homepage (6-section editorial journey)
│   ├── work/page.tsx       # Project index (filters + search)
│   ├── work/[slug]/        # Project case study (statically generated)
│   ├── research/page.tsx   # Research index
│   ├── research/[slug]/    # Research article (block renderer)
│   ├── about/page.tsx      # Personal profile
│   ├── contact/page.tsx    # Contact channels
│   ├── not-found.tsx       # Editorial 404
│   ├── sitemap.ts / robots.ts / icon.svg
│   └── globals.css         # Design tokens (light/dark), composite utilities
├── components/
│   ├── layout/             # Navbar, MobileMenu (in Navbar), ThemeToggle, Footer, PageTransition, ThemeProvider, SocialLinks
│   ├── sections/           # Hero, SelectedWorks, ExpertiseSection, ResearchSection, AboutSection, ContactSection, ProjectCard, ResearchCard, WorkIndex
│   ├── three/              # SpatialCanvas (WebGL host), SpatialObject (scene), SpatialFallback (static SVG)
│   └── ui/                 # Reveal, SectionHeading, CTAButton, ArrowLink, Chip, StatusBadge, Pending, CoverImage
├── data/                   # ← EDIT CONTENT HERE
│   ├── site.ts             # Name, domain, nav, socials, email, collaboration note
│   ├── profile.ts          # Nugi: identities, intro, philosophy, skills, experience…
│   ├── projects.ts         # Project case studies (typed)
│   ├── research.ts         # Research entries (typed, block-based content)
│   ├── expertise.ts        # Areas of exploration
│   └── types.ts            # Shared content types
└── lib/                    # cn(), motion primitives, EASE curve
```

## Content editing

All content lives in `src/data/*` as structured TypeScript — no CMS, no
hardcoding inside components. Adding a project or research entry is one
object in the corresponding file; routes, sitemap, and metadata generate
automatically.

Fields typed `string | null` mean "not provided yet": the UI hides them or
shows a dashed `PENDING` placeholder instead of inventing data. See
**PLACEHOLDERS.md** for the full list of items awaiting real content.

## Design system

- **Colors** — neutral foundation; Electric Blue `#3987FF` reserved for CTAs,
  active states, metadata accents, and the 3D lighting. Tokens live in
  `globals.css` (`:root` light, `.dark` overrides) and are exposed to Tailwind
  via `@theme inline` (e.g. `bg-bg`, `text-ink`, `border-line`, `text-accent`).
- **Type** — display in Space Grotesk, body in Inter, all metadata in IBM Plex
  Mono via the `.mono-label` utility.
- **Motion** — shared curve `EASE [0.22, 1, 0.36, 1]` in `src/lib/motion.ts`.
  All animations respect `prefers-reduced-motion` (Reveal, Hero, page
  transitions, 3D loops degrade to static frames).
- **3D** — the Spatial Object lazy-loads on the client; an SVG fallback
  renders instantly on SSR, while WebGL is detected, and when WebGL is
  unavailable. Mobile uses reduced geometry/DPR.

## Verification checklist (run locally)

1. `npm run build` — production build passes (this also runs the TypeScript
   compiler and lint-relevant checks).
2. `npm run lint`.
3. Browse `/`, `/work`, `/work/team-chain`, `/research`,
   `/research/format-reference-entry`, `/about`, `/contact`, and a bogus URL
   for the 404.
4. Toggle light/dark; reload — the choice persists and follows system
   preference on first visit.
5. Check mobile widths (375–768px): hero stacks, filters wrap, no horizontal
   overflow.
6. Confirm no console errors; with WebGL disabled the hero still shows the
   static spatial composition.

## Deployment

Standard Next.js hosting (Vercel, Node server, or any platform supporting
Next 15). The canonical domain `https://nuglab.my.id` is set in
`src/data/site.ts` and drives metadata, sitemap, and robots.
