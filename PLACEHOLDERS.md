# NUGLAB — Content Placeholders

Every item below is intentionally rendered as a clearly identifiable
placeholder (dashed `PENDING` chip) instead of invented content. Replace the
values in the referenced data file and the UI updates automatically.

## Site & contact — `src/data/site.ts`

| Field | Current state | Notes |
| --- | --- | --- |
| `email` | `null` | Primary contact address (e.g. `hello@nuglab.my.id` once confirmed) |
| `socials[].href` (Email / GitHub / LinkedIn) | `null` | Real URLs or addresses; `null` entries render as pending chips |

## Projects — `src/data/projects.ts`

| Field | Current state | Notes |
| --- | --- | --- |
| `status` (all 3 projects) | Draft values ("In Development", "Ongoing Research", "Active Development") | Confirm the real current status of each project |
| `links[].href` (Repository / Documentation / Notes) | `null` for all | Do **not** fill with guessed URLs — add real repo/demo/docs links only |
| `year` | Set to 2025 provisionally | Confirm the correct project years |
| `placeholder: true` | Set on all 3 | Projects are candidates; unset once details are confirmed. The flag drives the dashed "pending" badges |
| Case-study prose | Draft based on available information | Review overview/problem/architecture sections for accuracy |

## Research — `src/data/research.ts`

| Field | Current state | Notes |
| --- | --- | --- |
| All 3 entries | `placeholder: true`, status "Draft" | Sample entries demonstrating the article format. Replace with real documented experiments; the visible PLACEHOLDER badge disappears when `placeholder` is removed |
| `date` | Provisional 2025-11 dates | Set real publication dates |
| `references` | Placeholder strings | Real citations when entries are published |

## Profile — `src/data/profile.ts`

| Field | Current state | Notes |
| --- | --- | --- |
| `portrait` | `null` | Optional photo — the About page shows a dashed "Portrait — Optional" slot until set |
| `experience` | Empty array | Section is hidden until real history is added |
| `education` | Empty array | Section is hidden until real history is added |
| `achievements` | Empty array | Section is hidden until real entries exist |
| `skills` | Tool list from actual projects | Extend freely; no proficiency claims are displayed |

## Images & assets

| Asset | Current state | Notes |
| --- | --- | --- |
| Project covers (`public/covers/*.svg`) | Branded generated SVG plates | Replace with real screenshots/mockups when available — keep the same filenames, or update `cover` paths in the data files |
| Research covers | Branded generated SVG plates | Same approach |
| Open Graph image | Not set | Add `src/app/opengraph-image.png` (1200×630) for rich social cards; metadata is already wired for it |
| Favicon | `src/app/icon.svg` (N/G monogram) | Can be refined to a full icon set (apple-icon, etc.) later |

## Feature notes

- **No contact form**: deliberately omitted rather than faked. Add one only
  with a real backend/form service, on `/contact`.
- **No fabricated data anywhere**: statuses, results, metrics, and links are
  all config-driven; missing values degrade to placeholders, never to
  invented claims.
