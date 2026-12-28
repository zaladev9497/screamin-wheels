# SWB — Shared Build Contract

Every agent builds against this. Do not deviate. Do not edit files you do not own.

## Brand truth (from client design doc — do not invent)

- Screamin' Wheels & Blades (SWB), Charlotte NC. Owner: **Carmen Scott**.
- Charlotte's **first female, Black-owned mobile roller rink**.
- 2027 repositioning: **premium event experience provider**, NOT an hourly rental company.
- Must justify a **$6,900+** budget to corporate/municipal/university buyers.
- Two packages ONLY:
  - **Corporate & Community Skating Experience** — starting at **$6,900**. Includes: mobile roller rink flooring, crowd-control fencing, equipment transportation, rink setup and breakdown, staffed skate rental booth, youth and adult rental skates.
  - **Pop-Up Skate Experience** — starting at **$2,500**. Booth only, NO rink flooring. Includes: mobile skate rental booth, youth and adult skate rentals, two skate rental attendants, equipment transportation, booth setup and breakdown. Client provides skate-ready surface.
  - **The Works** add-on — DJ + event lighting, starting at **$400**.
- Show "starting at" pricing ONLY. Never show the hourly tiers ($7,900 / $8,900 / $3,500 / $5,000).
- Primary CTA wording: **"Request an Event Proposal"**.
- Markets: Charlotte first, then Matthews, Greensboro, Cary; 3-hour-drive radius (Raleigh, Winston-Salem, Columbia, Greenville).
- Socials: instagram.com/popupandroll/ , facebook.com/screaminwheels.and.blades/
- Site: screaminwheelsblades.com

## Anti-brief — what this must NOT look like

This is the single most important rule. Reject anything that reads as template/AI output:

- NO centered hero with a centered sub-paragraph and two centered buttons.
- NO three-up "feature cards" with a circle icon, bold title, two lines of grey text.
- NO purple/indigo/violet. NO blue-to-purple gradients. NO glassmorphism everywhere.
- NO emoji as icons. NO generic rounded-corner-everything.
- NO "Elevate your…", "Unleash…", "Transform your…", "Seamless", "Cutting-edge", "Take it to the next level".
- NO evenly-spaced symmetrical grids as the default rhythm.
- NO decorative blurred blobs floating behind content as the main visual interest.

Instead: **editorial, asymmetric, typographic, confident.** Think a magazine spread or a premium
event-production company deck. Big type that crops and overlaps. Deliberate off-grid placement.
Generous negative space earned by density elsewhere. Real photography doing the heavy lifting.
Numbers and prices treated as display typography.

## Voice

Carmen's voice is warm, direct, proud, unfussy. Specific over grand.
Good: "We bring the rink. You bring the people." / "Charlotte's first. Still the only one that does it like this."
Bad: "Elevating experiences through innovative mobile entertainment solutions."

## Design tokens — CANONICAL (owned by design-system agent, consumed by everyone)

```css
--bg:            #0A0A0B   /* page */
--bg-raise:      #121214   /* section alt */
--bg-card:       #171719   /* card */
--bg-card-hi:    #1F1F22   /* card hover */
--line:          rgba(255,255,255,0.07)
--line-hi:       rgba(255,255,255,0.14)

--ink:           #F4F1EC   /* primary text */
--ink-2:         #9A948C   /* secondary text */
--ink-3:         #615C56   /* tertiary / meta */

--flame:         #D96236   /* primary accent (orange) */
--flame-hi:      #EB7B4A
--flame-dim:     rgba(217,98,54,0.14)
--signal:        #FDF15F   /* yellow, used sparingly for price/emphasis */
--signal-dim:    rgba(253,241,95,0.12)

--font-display:  'Hanken Grotesk', system-ui, sans-serif
--font-mono:     'Space Mono', monospace

--ease-out:      cubic-bezier(0.16, 1, 0.3, 1)
--ease-in-out:   cubic-bezier(0.65, 0, 0.35, 1)
--gutter:        clamp(20px, 4vw, 56px)
--maxw:          1320px
```

Accent discipline: orange is the ONLY chromatic accent for interactive/brand moments.
Yellow appears only on prices and one-off emphasis. Never both in the same component.

## Motion API — CANONICAL (owned by motion-lib agent, consumed by page agents)

All exported from `@/app/components/motion`. Import like:
`import { Reveal, Stagger, Parallax, Magnetic, SplitText, Counter, Marquee } from "@/app/components/motion";`

| Component | Props | Behaviour |
|---|---|---|
| `<Reveal>` | `children, delay?=0, y?=24, once?=true, className?` | fade+rise in on scroll enter |
| `<Stagger>` | `children, gap?=0.08, className?` | staggers direct `<Reveal>`/`<Stagger.Item>` children |
| `<Stagger.Item>` | `children, className?` | child unit of Stagger |
| `<Parallax>` | `children, speed?=0.2, className?` | translateY on scroll progress |
| `<Magnetic>` | `children, strength?=0.3, className?` | cursor-attract on hover (pointer-fine only) |
| `<SplitText>` | `text, as?="h1"|"h2"|..., delay?=0, className?` | per-word/char mask reveal |
| `<Counter>` | `to, suffix?, prefix?, duration?=1.6, className?` | count-up when in view |
| `<Marquee>` | `children, speed?=40, reverse?=false, className?` | infinite horizontal ticker |

Hard rules for motion lib:
- Every component must be a client component and must no-op gracefully under
  `prefers-reduced-motion: reduce` (render final state instantly, no transform).
- Must never cause layout shift or horizontal overflow.
- Must be SSR-safe (no `window` access during render).
- Animations trigger once by default; no re-fire on scroll-up.
- Durations 0.4–0.9s. Nothing slower. Nothing bouncy/springy-cartoonish.

## File ownership — DO NOT TOUCH FILES YOU DO NOT OWN

| Agent | Owns (exclusive write access) |
|---|---|
| design-system | `app/globals.css` |
| motion-lib | `app/components/motion/**` (all new) |
| assets | `public/img/**`, `public/video/**` |
| chrome | `app/layout.tsx`, `app/components/Navbar.tsx`, `app/components/Footer.tsx` |
| home | `app/page.tsx`, `app/components/home/**` |
| experience | `app/corporate/page.tsx`, `app/popup/page.tsx`, `app/components/ProposalForm.tsx` |
| packages-gallery | `app/packages/page.tsx`, `app/gallery/page.tsx`, `app/components/Lightbox.tsx` |

### Styling rule that makes this parallelism safe

`globals.css` (design-system agent) provides ONLY: the `:root` token block, the reset, base
typography, focus-visible styles, and these few named utilities — nothing else:

`.container` (max-width `--maxw`, padding-inline `--gutter`, margin auto)
`.eyebrow` (mono, uppercase, letterspaced, `--flame`)
`.btn`, `.btn--primary`, `.btn--ghost` (pill buttons)
`.sr-only`
`.u-noscrollbar`

**Every other style is component-scoped.** Page/chrome agents create a sibling
`*.module.css` next to their component and import it. Inside a module you may use the
`--token` variables freely. You may NOT add a global class and you may NOT edit `globals.css`.
This guarantees no two agents can produce conflicting CSS.

## Image inventory

Real client photos already in `public/img/` — these are the ONLY authentic SWB imagery, prefer them
for anything that claims to show a real SWB event:
`hero.jpg` (aerial drone of the rink — the signature shot), `carmen.jpg` (owner portrait),
`event1.jpg`, `event2.jpg`, `wheels.jpg`, `gallery1-5.jpg`, `video-thumb.jpg`, `logo.png`.

Dark-theme logo already generated: `public/img/logo-dark.png` (white, transparent).
Use `logo-dark.png` everywhere on dark surfaces.

The `stock-*.jpg` files currently present are mostly WRONG (generic concert/confetti, one is a
downhill skier). The assets agent DELETES every `stock-*.jpg` and publishes exactly the filenames
below. Page agents may reference these names immediately — they are guaranteed to exist:

| Filename | Must depict |
|---|---|
| `skate-detail-01.jpg` | roller skate close-up, moody, dark, shallow depth of field |
| `skate-detail-02.jpg` | rows of rental skates / wheels, editorial |
| `motion-01.jpg` | skater in motion, motion blur, energy |
| `crowd-01.jpg` | people genuinely enjoying a social event, warm tones |
| `crowd-02.jpg` | group celebrating together, candid not stock-posed |
| `corporate-01.jpg` | adults at a company/community gathering, not a boardroom |
| `venue-01.jpg` | open flat outdoor space / lot that could host a rink |
| `lights-01.jpg` | event lighting / DJ ambience, dark with warm highlights |
| `texture-01.jpg` | abstract dark texture, usable as a low-opacity section wash |

Rules for these: dark or dark-compatible, warm palette (no cold blue/teal casts), no visible
watermarks, no obviously-white-background studio stock, nothing that reads as a different sport
(no ice skating, no skiing, no skateboarding). Min 1600px wide. Each under ~400KB after encoding.
The assets agent writes `public/img/MANIFEST.md` documenting source + license + what each depicts.

## Tech / quality bar

- Next.js 16 App Router, TypeScript, `next/image` everywhere with real width/height.
- Build must pass `npm run build` with zero type errors and zero ESLint errors.
- Escape apostrophes in JSX text (`&apos;`) — the lint config enforces `react/no-unescaped-entities`.
- Responsive at 390 / 768 / 1024 / 1440. No horizontal scroll at any width.
- Semantic landmarks, real heading order, focus-visible styles, alt text on meaningful images,
  `alt=""` on decorative ones. Keyboard-operable accordions/lightbox (Esc to close, focus trap).
- Forms: build the full UI and client-side validation, but **do NOT integrate GHL**. On submit,
  show an inline success state and leave a clearly-marked `// GHL: wire endpoint here` comment.
- No `any`. No unused imports.
