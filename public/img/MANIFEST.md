# `public/img` — image manifest

Owned by the **assets** agent. Do not add, rename or delete files here without updating this file.

Two classes of image live in this folder:

1. **Client photography** — real Screamin' Wheels & Blades material. Use these anywhere the page
   claims to show a real SWB event, the real rink, or Carmen.
2. **Licensed stock** — the nine `*-01 / -02` files below. Use these as atmosphere, texture and
   supporting imagery. Never caption them as an SWB event.

All nine stock files were replaced on 2026-12-24. The previous `stock-*.jpg` set was deleted: it
contained generic concert crowds, confetti and a photo of a downhill *snow* skier. Every image
below was opened and visually checked against the brief before being committed.

---

## Licensed stock (Unsplash)

All nine are served from the Unsplash image CDN and carry the
[Unsplash License](https://unsplash.com/license): free to use for commercial and non-commercial
purposes, no permission needed, attribution not required (but appreciated). Not permitted:
reselling the photos unmodified, or building a competing photo service. Nothing here is Unsplash+
(paid) — those were deliberately excluded while sourcing.

| File | Depicts | Dimensions | Size | Source |
|---|---|---|---|---|
| `skate-detail-01.jpg` | Close-up of a pair of plum-suede quad derby skates on a rail, shot wide open against a golden sunset bokeh. Warm, moody, shallow depth of field. | 1800 × 1200 | 253 KB | `https://images.unsplash.com/photo-1691109839715-b0170a8aa985` (Kush Dwivedi) |
| `skate-detail-02.jpg` | A full-frame wall of stacked vintage rental roller skates — dozens of boots and urethane wheels, reds / oranges / yellows. Reads as a rental booth inventory. | 1600 × 1066 | 320 KB | `https://images.unsplash.com/photo-1761089867735-abc1ce8e2eca` |
| `motion-01.jpg` | A skater mid-spin on quad skates on a sunlit street, hair and skirt flying, real passers-by around her. Genuine movement, warm low sun. Portrait 4:5. | 1600 × 2000 | 396 KB | `https://images.unsplash.com/photo-1791357121235-4f113ffc1d7e` |
| `crowd-01.jpg` | A mixed, visibly diverse crowd at an outdoor evening gathering under strung bulb lights — laughing, mid-conversation, nobody looking at the camera. | 1800 × 1202 | 256 KB | `https://images.unsplash.com/photo-1517457373958-b7bdd4587205` |
| `crowd-02.jpg` | Three adults doubled over laughing together over drinks in a dark, warm, wood-panelled room. Candid, not posed to camera. | 1800 × 1200 | 320 KB | `https://images.unsplash.com/photo-1681641095463-b4d3693a0ee3` |
| `corporate-01.jpg` | Guests mingling with drinks at an evening company reception — dark timber walls, warm sconce light, a bar in the background. Not a boardroom, no laptops. | 1800 × 1220 | 260 KB | `https://images.unsplash.com/photo-1768508948485-a7adc1f3427f` |
| `venue-01.jpg` | A huge empty flat asphalt lot at golden hour, light poles and distant hills against an amber sky. The kind of surface a mobile rink gets built on. | 1800 × 1200 | 247 KB | `https://images.unsplash.com/photo-1653925167463-6ccecf28775f` |
| `lights-01.jpg` | A dark event room lit only by two warm orange uplighters washing a stage backdrop, with orange track lighting overhead and a reflective floor. | 1800 × 1200 | 164 KB | `https://images.unsplash.com/photo-1618861297248-3438b3d9aae9` |
| `texture-01.jpg` | Near-black grained paper / plaster surface with fine light speckle. Abstract, no subject. Intended as a 4–10 % opacity section wash over `--bg`. | 1800 × 1013 | 363 KB | `https://images.unsplash.com/photo-1711107752747-bef20d238348` |

Sourcing rules applied: warm palette, dark or dark-compatible (they sit on `#0A0A0B`), no cold
blue/teal cast, no watermarks, no white-background studio stock, no "diverse team high-fiving"
cliché, and nothing that reads as a different sport — no ice skating, skiing, skateboarding or
inline skating. Several otherwise good frames were rejected on exactly those grounds.

Encoding: fetched at source resolution, resized with Pillow (LANCZOS), re-encoded as progressive
JPEG, quality 55–82 chosen per image to land under ~400 KB. Total added weight: **2.52 MiB
(2.64 MB) across nine files**; the deleted `stock-*.jpg` set was 2.78 MiB across twelve.

### Usage notes

- `motion-01.jpg` is the only portrait asset — don't drop it into a 16:9 slot without a crop.
- `texture-01.jpg` is decorative only: give it `alt=""` and `aria-hidden`.
- `skate-detail-01.jpg` has a strong warm/orange field on the left third — good for overlaid type.
- `venue-01.jpg` has an empty dark asphalt foreground — good for a caption or heading overlay.

---

## Client photography (do not replace)

These are the only authentic SWB images. Treat them as the hero of any section that makes a claim
about the real business.

| File | Depicts | Dimensions | Size | Source / license |
|---|---|---|---|---|
| `hero.jpg` | Aerial drone shot of the SWB mobile rink set up at an event — the signature image. | 960 × 1200 | 23 KB | Client-supplied, Screamin' Wheels & Blades |
| `carmen.jpg` | Portrait of Carmen Scott, owner. | 500 × 670 | 48 KB | Client-supplied |
| `event1.jpg` | SWB event photo. | 800 × 500 | 64 KB | Client-supplied |
| `event2.jpg` | SWB event photo. | 600 × 600 | 91 KB | Client-supplied |
| `wheels.jpg` | SWB rental skate wheels detail. | 600 × 600 | 71 KB | Client-supplied |
| `gallery1.jpg` | SWB gallery frame. | 500 × 500 | 39 KB | Client-supplied |
| `gallery2.jpg` | SWB gallery frame. | 500 × 500 | 49 KB | Client-supplied |
| `gallery3.jpg` | SWB gallery frame. | 500 × 500 | 38 KB | Client-supplied |
| `gallery4.jpg` | SWB gallery frame. | 500 × 500 | 29 KB | Client-supplied |
| `gallery5.jpg` | SWB gallery frame. | 500 × 500 | 57 KB | Client-supplied |
| `video-thumb.jpg` | Poster frame for the event video. | 1280 × 720 | 76 KB | Client-supplied |
| `logo.png` | SWB wordmark/logo, light-surface version. | 400 × 140 | 24 KB | Client brand asset |
| `logo-dark.png` | SWB logo recoloured white on transparent for dark surfaces. **Use this one everywhere on the dark theme.** | 400 × 140 | 26 KB | Derived from `logo.png` |

The client photos are small (most are 500–960 px). Do not upscale them — size their `next/image`
slots to the real pixel dimensions listed above so they stay sharp.
