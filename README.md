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

Set the CMS API base URL before starting the site:

```bash
cp .env.example .env.local
```

Update `CMS_API_URL` in `.env.local` to the CMS host or its REST API base. The
site requests `GET /api/projects` and `GET /api/socialLinks` and revalidates CMS responses every 60 seconds. Fonts are fetched
by `next/font` at build time, so the first build needs an internet connection.
If the CMS has JWT protection enabled, set `CMS_API_TOKEN` to a valid API
client token; the fetcher sends it as a Bearer token. Empty collections and
empty responses are treated as `[]`.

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
│   ├── work/[slug]/        # CMS-backed project case study
│   ├── about/page.tsx      # Personal profile
│   ├── contact/page.tsx    # Contact channels
│   ├── not-found.tsx       # Editorial 404
│   ├── sitemap.ts / robots.ts / icon.svg
│   └── globals.css         # Design tokens (light/dark), composite utilities
├── components/
│   ├── layout/             # Navbar, MobileMenu (in Navbar), ThemeToggle, Footer, PageTransition, ThemeProvider, SocialLinks
│   ├── sections/           # Hero, SelectedWorks, ExpertiseSection, AboutSection, ContactSection, ProjectCard, WorkIndex
│   ├── three/              # SpatialCanvas (WebGL host), SpatialObject (scene), SpatialFallback (static SVG)
│   └── ui/                 # Reveal, SectionHeading, CTAButton, ArrowLink, Chip, StatusBadge, Pending, CoverImage
├── data/                   # ← EDIT CONTENT HERE
│   ├── site.ts             # Name, domain, nav, collaboration note
│   ├── profile.ts          # Nugi: identities, intro, philosophy, skills, experience…
│   ├── projects.ts         # Typed CMS project accessors
│   ├── expertise.ts        # Areas of exploration
│   └── types.ts            # Shared content types
└── lib/                    # CMS fetching, cn(), motion primitives, EASE curve
```

## Content editing

Projects and social links are fetched from the CMS. The project collection
uses the `projects` schema and social channels use `socialLinks`. In project
textarea fields, put one item per line; use `Title | detail` for decisions
and challenges, and `Label | URL` for links. `technologies` accepts
comma-separated or newline-separated values.

Research and profile content still live in `src/data/*`; the supplied CMS
schema does not include those collections. Routes, project metadata, and the
sitemap use fetched project data.

The `/research` routes and related components are temporarily disabled.
Their source content is retained as `.md` files so Next.js does not register
them as routes or compile them.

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
3. Browse `/`, `/work`, `/work/team-chain`, `/about`, `/contact`, and a bogus
   URL for the 404. `/research` is temporarily disabled.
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
