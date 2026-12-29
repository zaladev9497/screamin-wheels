# SWB — Shared Build Contract (Round 2: Justin's feedback)

Every agent builds against this. Do not edit files you do not own.
This replaces the Round 1 "dark editorial" brief entirely. If any old comment
in the code contradicts this file, this file wins.

## Brand truth (from client design doc — do not invent)

- Screamin' Wheels & Blades (SWB), Charlotte NC. Owner: **Carmen Scott**.
- Charlotte's **first female, Black-owned mobile roller rink**.
- Two experiences ONLY, always named exactly:
  1. **Corporate & Community Skating Experience** — the one we want people to look at first. Always #1, always on the LEFT. Starting at $6,900. Includes: mobile roller rink flooring, crowd-control fencing, equipment transportation, rink setup and breakdown, staffed skate rental booth, youth and adult rental skates. Floor sizes: 30 ft × 50 ft (about 30 skaters at a time) or 40 ft × 60 ft (about 60 skaters at a time).
  2. **Pop-Up Skate Experience** — #2, on the RIGHT. Starting at $2,500. Includes: mobile skate rental booth, youth and adult skate rentals, two skate rental attendants, equipment transportation, booth setup and breakdown. Runs on the host's own smooth, skate-ready surface.
  - **The Works** add-on — DJ + event lighting, starting at $400. Available with both.
- Prices appear ONLY on the Packages page (and the two request pages may say "starting at" once). Never on the home page. Never the hourly tiers ($7,900 / $8,900 / $3,500 / $5,000).
- Main CTA: **"Request an Event Proposal"**. Simple secondary CTA: **"Tell us about your event"**.
- Lines Justin wants used: **"We bring the rink, you bring the people."** and, from Carmen's own site, **"Ready to rent the rink? We'll bring the fun to you."**
- Carmen's own story (her words, from her About page) is in
  `/private/tmp/claude-501/s/117130485489/scratchpad/carmen-live-copy.txt`. Use her voice; don't invent facts.
- Socials: instagram.com/popupandroll/ , facebook.com/screaminwheels.and.blades/ — site: screaminwheelsblades.com

## Justin's rules — these apply to EVERY section on EVERY page

1. **Bright, not black.** White background, lots of Carmen's orange and yellow. Must feel like a friendly local event-rental business, not a SaaS / coding-tool site.
2. **Big, easy-to-read text.** Body text 18–20px. Nothing on the site under 16px. Section headings big.
3. **No pre-text, no post-text.** No eyebrows, kickers, "01 / 02" section numbers, tiny uppercase mono labels, little tags, captions-for-the-sake-of-it, "Starting at" stickers, stat footnotes. He says these "look very AI" and clutter the page. If a section has a heading, it is ONE big, relevant heading — optionally one plain sentence under it — then the content.
4. **Simplicity.** "We're not adding stuff to add stuff." No stats for the sake of stats. When in doubt, cut it.
5. **Centered and aligned.** Section headings centered over their content. No headings floating in a side column, no heading + subheading side by side on one line, nothing that looks accidentally off-center.
6. **Every section clear at a glance.** A visitor must know what a section is about immediately.
7. **Home page = features and benefits only.** No prices, no floor dimensions, no package fine print.
8. **Only say what we ARE.** Never cross anything out. Never list "not included". No ✕ icons.
9. **Conversions.** Proposal buttons and forms easy to find; forms big, centered, near the top of request pages.
10. **Tone:** down-to-earth, local, friendly, bright, warm. Carmen's voice: warm, direct, proud, unfussy.
11. **Don't be afraid to take up space.** Give important things their own section instead of cramming them into a strip.

## What "not AI-generated" means here (anti-patterns — reject on sight)

- Eyebrow + giant heading + grey sub-paragraph + two buttons, repeated on every section.
- Tiny letter-spaced uppercase labels, mono fonts, "/ 03", "→" decorations everywhere.
- Gradient blobs, glassmorphism, glow shadows, purple/indigo anything.
- Three identical icon-circle feature cards. Emoji as icons.
- Buzzwords: "Elevate", "Unleash", "Seamless", "Curated", "Next level", "Experience the difference".
- Over-animation: everything sliding in, counters counting up, marquees ticking.
- Fake precision stats and filler numbers.

Instead: real photos of Carmen's rink doing the work, Carmen's actual logo and hand-lettering,
plain words a parks-and-rec coordinator or HR manager would use, generous whitespace,
consistent card styles, one clear action per section. Motion: subtle fade-in at most.

## Brand assets (already in `public/img/`)

| File | What | Notes |
|---|---|---|
| `wheel.png` | Carmen's flaming-wheel icon (orange flame, black wheel) | 568×369, transparent. The wheel is "a big part of the brand". |
| `wordmark.png` | "SCREAMIN' WHEELS AND BLADES" hand-lettered, black | 707×201, transparent. Use on light backgrounds. |
| `wordmark-white.png` | Same wordmark, white | 707×201. Use on dark/orange backgrounds. |
| `ready-to-rent-white.png` | "READY TO RENT THE RINK?" hand-lettered, white | 1528×105. Carmen uses it on her site. Great on an orange band. |
| `meet-the-owner.png` | "MEET THE OWNER" hand-lettered, orange | 1704×776, transparent. From Carmen's site. |
| `hero.jpg` | Aerial drone shot of the rink — signature photo | |
| `carmen.jpg` | Carmen's portrait | |
| `event1.jpg`, `event2.jpg`, `gallery1-5.jpg`, `wheels.jpg`, `video-thumb.jpg` | Real SWB event photos | Prefer these over stock. |
| `crowd-01/02.jpg`, `corporate-01.jpg`, `motion-01.jpg`, `skate-detail-01/02.jpg`, `venue-01.jpg`, `lights-01.jpg` | Stock fill-ins | Some are dark/moody from Round 1 — avoid dark ones on the light site where possible. |
| `logo-dark.png`, `logo.png`, `texture-01.jpg` | Round 1 | Don't use `logo-dark.png` (white, made for the dark theme) or `texture-01.jpg`. |

## Design tokens (`app/globals.css`, owned by the lead — do NOT edit)

Colors are color-picked from Carmen's live site theme and logo.

```
--bg #FFFFFF          --bg-raise #FFF8E6 (warm cream band)   --bg-card #FFFFFF
--bg-yellow #FFF136   --bg-yellow-soft #FFFABC               --bg-orange-soft #FDEADF
--bg-ink #1F1F1F (footer only)    --line rgba(31,31,31,.12)  --line-hi rgba(31,31,31,.24)
--ink #1F1F1F   --ink-2 #3D3D3D   --ink-3 #595959 (lightest text allowed)
--flame #EA5823 (Carmen's orange: buttons, fills, accents)
--flame-hi #D24A17 (hover)   --flame-text #C4410F (orange TEXT on white/cream — use this for any orange words)
--logo-orange #F26925        --signal #FFF136 (Carmen's yellow)   --signal-dim #FFFABC
--on-flame #FFFFFF (only at ≥19px bold)   --on-signal #1F1F1F
--font-display "Barlow" (headings, 700–900)   --font-body "Figtree" (everything else)
--font-mono  → aliased to Figtree. Do not use it in new code; remove existing uses.
Type: --fs-d1 44→96, --fs-d2 38→72, --fs-d3 34→56 (section titles), --fs-h3 24→34, --fs-h4 21→26,
      --fs-lead 20→26, --fs-body 18→20, --fs-sm 17, --fs-meta 16 (floor), --fs-micro 16 (legacy = floor)
Radii: --r-sm 8, --r-md 14, --r-lg 22, --r-xl 32, --r-pill.   Shadows: --shadow-1/2/3 (soft, warm)
--nav-h: 84px desktop / 68px mobile (nav is fixed; html has scroll-padding-top for anchors)
```

Accent use: orange for actions and accents; yellow generously for bands, highlights, underlines,
badges behind headings, review stars, hover fills. Black text on yellow. Never orange text on yellow.

Global utilities: `.container`, `.btn` + `.btn--primary` (orange) / `.btn--ghost` (ink outline) /
`.btn--light` (white, for orange or yellow bands), `.sr-only`, `.u-noscrollbar`.
`.eyebrow` is retired (renders `display:none`) — remove it from markup, don't restyle it.

Everything else is component-scoped `*.module.css` next to the component. No new global classes.

## Motion

`@/app/components/motion` (Reveal, Stagger, Parallax, Magnetic, SplitText, Counter, Marquee, SmoothScroll)
is shared and **read-only** this round. Use at most `Reveal` for gentle fade-ins.
Remove `Counter`, `Marquee` and `SplitText` from anything you own unless you have a strong reason —
`SplitText` on the hero heading is suspected of causing the overlapping letters Justin flagged.

## File ownership (Round 2)

| Agent | Owns (exclusive write) |
|---|---|
| lead | `app/globals.css`, `DESIGN_CONTRACT.md`, `public/img/**`, `app/layout.tsx` (fonts/meta) |
| chrome | `app/layout.module.css`, `app/components/Navbar.*`, `app/components/Footer.*`, `app/components/ProposalChoice.*` |
| home-top | `app/page.tsx`, `app/components/home/Hero.*`, `WhoWeAre.*`, `WhoWeServe.*`, `WhatWeBring.*`, and any NEW files under `app/components/home/` it creates |
| home-bottom | `app/components/home/Owner.*`, `Reviews.*`, `Faqs.*`, `ClosingCta.*`, `BrandActivations.*`, `app/components/FaqItem.tsx` |
| packages-gallery | `app/packages/**`, `app/components/packages/**`, `app/gallery/**`, `app/components/gallery/**`, `app/components/Lightbox.*` |
| experience | `app/corporate/**`, `app/popup/**`, `app/components/GhlForm.*` |

Shared API contract: `ProposalChoice` keeps its default export and props (`id`, `className?`, `magnetic?`)
and `PROPOSAL_OPTIONS` stays exported with `href` + `label` (the `price` field is removed — prices
don't belong on it). Labels become the full experience names.

## Tech / quality bar

- Next.js 16 App Router (read `node_modules/next/dist/docs/` before using any unfamiliar API), TypeScript, `next/image` with real width/height.
- Must pass `npx tsc --noEmit` and `npx eslint <your files>` with zero errors. Escape apostrophes in JSX (`&apos;`). No `any`, no unused imports.
- Do NOT run `next build` (a shared dev server is running; parallel builds collide). The lead runs the final build.
- Responsive at 390 / 768 / 1024 / 1440. No horizontal scroll. Text never under 16px.
- Semantic landmarks, real heading order (one h1 per page), focus-visible, alt text, keyboard-operable.
- Contrast: body text ≥ 4.5:1. Orange text must use `--flame-text`. White on orange only at ≥19px bold.

## Checking your work visually

The dev server is already running at `http://localhost:3123` (hot reload). Screenshot with headless Chrome:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --virtual-time-budget=6000 --window-size=1440,5200 \
  --screenshot=/private/tmp/claude-501/s/117130485489/scratchpad/<agent>-<page>-desktop.png \
  http://localhost:3123/<route>
```

Use `--window-size=390,7000` for mobile. Then Read the PNG and actually look at it. Iterate until
it looks like a real designer made it. Save screenshots only under the scratchpad path above.
