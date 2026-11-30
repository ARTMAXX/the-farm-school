# Build Spec — The Farm School (Homepage)

**Generated:** 26 Nov 2026
**Brief:** The_Farm_School_Website_Developer_Brief.pdf (3pp) + Richa's Google Business Profile notes
**Design read:** Earthy editorial field-notebook — a school exercise book crossed with an agricultural field guide: warm paper, deep field green, one honey accent, numbered marginalia, hairline rules, one photographic window per section.
**Dials:** DESIGN_VARIANCE=6, MOTION_INTENSITY=5, VISUAL_DENSITY=4

---

## 1. Project Overview

- **Product/Person:** The Farm School — experiential learning centre near Dehradun, created and curated by Phirki Edutainment.
- **Visitor:** Parents choosing a meaningful outing; school teachers/ principals planning excursions; corporate HR booking offsites.
- **Mood in three words:** earthy, unhurried, credible.
- **Signature idea:** the page reads as a *living field notebook* — every section is a numbered entry (01–07) with a mono margin label, hairline rule and one focal photograph; the hero headline writes itself in line by line.
- **Output format:** single `index.html` (vanilla CSS/JS, Google Fonts, no build step).
- **Scope:** full homepage per the brief's 8-step homepage blueprint. Pages 2–7 of the site tree follow after approval.

---

## 2. Audience & Value Proposition

- **Target audience:** Dehradun/NCR parents (30–45), school coordinators, corporate L&D/HR.
- **Primary goal:** feel that this is *education*, not a picnic resort → then register or enquire.
- **Secondary goals:** WhatsApp enquiry from schools; register for the Community Picnic (6 Dec 2026).
- **Value proposition headline:** The world is a classroom.
- **Sub-line:** Real people. Real experiences. Real learning.

---

## 3. Copy (final strings)

### Header / nav
- Wordmark: `The Farm School` (text; client logo drops in later)
- Nav: Philosophy · Experiences · Programmes · Events · Gallery · Visit
- Nav CTA: `Enquire` → #visit
- Mobile: hamburger → full-screen sheet, single column.

### Hero (01)
- Eyebrow: `A living classroom without walls`
- H1: `The world is a classroom.`
- Sub: `Real people. Real experiences. Real learning.`
- Primary CTA: `Explore experiences` → #experiences
- Secondary CTA: `Register now` → #event
- Visual: `assets/hero-farm.jpg`, full-bleed, left-to-right dark scrim, one-shot slow scale-in.

### Positioning band (02) — the page's single colour block (dark green)
- H2: `Learning beyond four walls`
- Pull-quote: `A farm is one of our classrooms. The village is another. The world is our curriculum.`
- Body: `Our living classroom extends beyond four walls — connecting children, families and educators with nature, agriculture, rural life, traditional crafts and real-world learning. From farm-to-table and dairy processes to pottery, sensory play and time with local artisans, every programme builds curiosity, creativity and environmental awareness.`
- Visual: `assets/philosophy-outdoor-class.jpg` full-width strip under the band.

### Experiences (03) — 4 image tiles, 2×2 desktop / 1-col mobile
1. `Farm to Table` — Eat what the field grew, straight from the source.
2. `Meet the Field Functionaries` — Farmers, nutritionists and artisans share the work they do.
3. `Hands-on Learning` — Pottery, weaving, soil and dairy — learning made with the hands.
4. `Connect with Nature` — Sensory play, animals, swings and open ground.

### Programmes (04) — numbered table-of-contents rows, 5 items
01 `School Learning Journeys` — Excursions and outdoor learning built around your syllabus.
02 `Family & Community Experiences` — Farm outings, picnics and slow Sundays.
03 `Farm Club` — A recurring programme for children through the season.
04 `Meaningful Birthdays` — Farm-style celebrations with real activities.
05 `Corporate Experiences` — Experiential outings for teams.
Each row → #visit (enquiry).

### Event (05) — split: image left, details right
- Label: `Upcoming experience`
- H2: `Community Picnic`
- Meta rows: Date `Sunday, 6 December 2026` · Venue `Banjarewala Grunt Village, near Biharigarh (Delhi–Dehradun Expressway route)` · Fee `₹1,299 per adult · ₹1,899 per child` · `Group discounts and transport on request`
- Experience chips (9): Decode Your Winter Thali · Meet the field functionaries & nutritionists · Tractor ride · Pottery · Basket weaving · Meet the farm animals · Sensory outdoor play · Mud kitchen, soil & sand play · Farm exploration & dairy experience
- CTA: `Register now` → WhatsApp deep link (swap to Google Form when supplied).

### Gallery (06) — mosaic, 5 photos, varied aspect
- H2: `Stories from our living classroom`
- Caption line: `Artisan stories, farm learning, food, pottery and the good dirt.`
- Link: `Follow on Instagram` (URL placeholder — swap).

### Visit (07) — stacked, two columns desktop
- H2: `Visit & contact`
- Address: `Banjarewala Grunt Village, near Biharigarh, Uttarakhand — Delhi–Dehradun Expressway route`
- Phone: `+91 8979349520` · Visits `By prior appointment and scheduled programmes`
- Buttons: `WhatsApp us` (wa.me deep link) · `Open in Google Maps` (maps search API URL)
- Enquiry form: Name / WhatsApp number / Message → builds a prefilled WhatsApp message on submit (no backend needed). Labels above inputs, errors below, AA contrast.
- Programme chips (11, from GBP notes): Experiential learning programmes · Educational school excursions · Outdoor learning for children · Farm-to-table experiences · Rural life & traditional craft workshops · Nature-based sensory play · Dairy & agricultural learning · Family farm outings · Community picnics · Farm-style birthdays · Corporate experiential outings
- FAQ (3, `<details>`): What is The Farm School? · Do we need to book in advance? · Where exactly is it?

### Footer
- `Conceptualised, designed and curated by Phirki Edutainment.`
- `Hosting Farm Partner: Masers Grandpaa.`
- Privacy policy · Instagram · © 2026 The Farm School

---

## 4. Visual Design

### Type
- Display: **Bricolage Grotesque** 600/700/800, `letter-spacing: -0.02em`
- Body: **Instrument Sans** 400/500/600
- Marginalia/numbers: **IBM Plex Mono** 400/500, uppercase, `letter-spacing: 0.12em`, 12px
- h1: `clamp(2.5rem, 6vw, 4.5rem)` / line-height 1.03
- h2: `clamp(1.9rem, 3.6vw, 3rem)` / 1.1
- body: `clamp(1rem, 1.1vw, 1.125rem)` / 1.65 / `max-width: 65ch`

### Colour (one accent, whole page)
| Token | Light | Dark |
|---|---|---|
| `--paper` (bg) | `#E9EAE0` | `#161A12` |
| `--surface` | `#F3F4EC` | `#1E231A` |
| `--ink` | `#1C2317` | `#E9EAE0` |
| `--ink-2` (body) | `#47503E` (6.9:1) | `#B6BCA9` (8.9:1) |
| `--green` (band/buttons) | `#24402A` | `#2C4A33` |
| `--honey` (single accent) | `#D9A441` | `#D9A441` |
| `--line` | `#C9CBBB` | `#333A2C` |

- No pure `#000000`/`#ffffff`. Honey never as text on paper (1.9:1) — only as rules, dots, chips, and text on green. Dark mode via `prefers-color-scheme` CSS variables; one theme, the green band is the single sanctioned colour block.
- Focus ring: 2px `--honey` + 2px offset, always visible.

### Layout
- Breakpoints: 640 / 768 / 1024 / 1280. Content `max-width: 1240px`, gutter `clamp(1.25rem, 4vw, 3rem)`.
- Hero: left-aligned (variance 6 → centred hero banned), `min-height: 92svh`, top padding `clamp(5.5rem, 10vh, 6rem)`, stack = eyebrow + h1 + sub + CTAs = 4 ✓.
- Nav: sticky, 68px desktop, single line, translucent paper + blur, hairline bottom.
- Eyebrows: exactly 2 on the page (hero + event) for 7 sections ≤ ceil(7/3)=3 ✓.
- Zigzag: only section 05 is an image+text split; 03 bento, 04 rows, 06 mosaic, 07 stacked — no repeat families ✓.
- Chapter rail: fixed left ticks `01–07` at ≥1280px, active tick honey.
- Mobile: every multi-column section collapses to 1 column below 768px (declared per section).

### Motion (intensity 5 — all gated by `prefers-reduced-motion`)
- Hero h1: word-by-word blur write-in (CSS keyframes, 0.7s, stagger 0.12s) — technique #3.
- Hero image: one-shot `scale(1.06) → scale(1)` over 1.6s ease-out (not a loop).
- Scroll reveals: IntersectionObserver → `translateY(18px)` + opacity, 0.6s, staggered per child.
- Hover: tiles `scale(1.03)` on the image (overflow hidden), programme rows `translateX(6px)` + arrow slide, buttons invert green↔honey.
- No infinite loops, no scroll-hijack, no custom cursor. Grain = fixed `pointer-events: none` overlay only.

### Technique references
- Word-by-word blur headline (techniques #3, CSS-only variant)
- Scroll reveals (techniques #7 pattern, IO instead of GSAP — zero dependencies)
- Hairline/section rhythm per craft E.2 rules

---

## 5. Technical Requirements

- Single `website/index.html`, inline `<style>`/`<script>`, no framework, no CDN JS.
- Google Fonts: preconnect + one stylesheet (Bricolage Grotesque, Instrument Sans, IBM Plex Mono).
- Images: `../assets/*.jpg` with width/height or aspect-ratio set (CLS < 0.1), hero `loading="eager" fetchpriority="high"`, rest `loading="lazy"`, descriptive alt text.
- SEO: title `The Farm School | Experiential Learning in Dehradun`, meta description with target terms, OG/Twitter tags, JSON-LD `EducationalOrganization` (address, phone, areaServed Dehradun).
- A11y: semantic landmarks, skip link, visible focus, AA contrast, `aria-label` on icon buttons, form labels above inputs.
- Reduced motion: all animation collapses to instant under `prefers-reduced-motion: reduce`.

---

## 6. Placeholders to swap before launch
- Google Form registration URL (Register now → currently WhatsApp deep link)
- Instagram URL
- Client logo, real photography (7 generated stand-ins in `/assets`)
- Privacy policy page
- Domain, sitemap.xml, robots.txt, GA4/GSC (Phase 1 handover)
