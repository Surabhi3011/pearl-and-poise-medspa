# ARCHITECTURE.md: Pearl & Poise Aesthetics

## 1. Overview

A static Astro site with a few React islands, hosted on GitHub Pages at `https://surabhi3011.github.io/pearl-and-poise-medspa/`.

```
src/data/*.ts ──► Astro pages (static HTML) ──► GitHub Pages
      │
      └────────► React islands: face guide, recovery timeline, shortlist, consultation
                        │
                 nanostore (shortlist, in memory only)
```

No server, no database, no analytics, no third-party embeds, no browser storage. A shortlist of treatments is private, so it is never saved. It is held in memory on the page and passed to the consultation page as treatment names in the link.

## 2. Stack

Checked on 28 December 2026: this combination installs, type-checks and builds together with a GitHub Pages base path.

| Need | Choice |
|---|---|
| Site | Astro 7 (Node 22.23.4 or newer; use 24 in CI) |
| Interactive parts | React 19 via `@astrojs/react` |
| Animation | GSAP 3.15 with `@gsap/react` (free under GSAP's standard licence), CSS for the sheen |
| Shared state | `nanostores`, `@nanostores/react` |
| Fonts | `@fontsource/marcellus`, `@fontsource-variable/albert-sans` (self-hosted, OFL) |
| Tests | Vitest, Playwright, `@axe-core/playwright` |
| Types | **TypeScript 6.** `@astrojs/check` does not accept 7 yet |

## 3. The sample business

**Pearl & Poise Aesthetics**, led by the fictional **Dr. Imogen Vale**. 60 Linden Row, Suite 3, Fairhaven (fictional). Phone (555) 555-0178, `care@example.com`. Open Tue-Sat 9:00-18:00.

## 4. Pages

| Route | Content |
|---|---|
| `/` | Hero, face guide, first visit, recovery timeline, doctor, results placeholder, visit |
| `/treatments/` | All treatments, filtered by concern, recovery and price |
| `/treatments/[slug]/` | One treatment in full |
| `/consultation/` | Shortlist and demo request |
| `/404.html` | Simple, with links to treatments and consultation |

### Home page, top to bottom

1. **Header:** name, Treatments, Your first visit, "Book a consultation".
2. **Hero:** "Careful work. Clear answers." A large pearl arch with slow light, one supporting line and one button: "Explore by area".
3. **Face guide** (section 5).
4. **Your first visit.** Four short steps, including "Sometimes we'll suggest doing nothing."
5. **Recovery timeline** (section 6).
6. **The doctor.** Approach, plus labelled placeholders for real licence and board details.
7. **Results placeholder.** Two abstract pearl panels with a working comparison slider, labelled "Your patients' photos go here, with written consent."
8. **Visit:** hours, address, parking, accessibility.

A "Book a consultation" bar appears on phones after the hero.

## 5. Face guide

**Flow:** area → concern → treatments → add to shortlist.

- One original line drawing of a face, front view, calm and adult, with no strong gender or ethnic cues. Continuous line, shell-like curves.
- **Areas:** forehead, around the eyes, cheeks, lips, jaw and chin, neck, plus "All over skin".
- Areas are real buttons placed over the drawing. **The same areas are also a visible list**, which is the main control on phones.
- Selecting an area softly lights it, dims the rest and opens the panel beside it (below it on phones).

```ts
interface Concern { id: string; label: string; areas: AreaId[] }        // "Lines when I frown", "Uneven tone"
interface Treatment {
  slug: string; name: string; summary: string;
  concerns: string[]; areas: AreaId[];
  visitMinutes: [number, number];
  recovery: 'none' | 'a day or so' | 'several days';
  timeline: { day: number; title: string; text: string }[];
  fromPrice: number;                      // USD, sample
  notFor: string;                         // when to consider something else
  review: 'sample' | 'clinician-approved';
}
```

`matchTreatments(area, concern)` returns up to three results, sorted by **lightest recovery first, then price**. There is no score and no "best match". The panel heading is "Often considered for this" and always ends with "Not sure? That's what the consultation is for."

If nothing matches, say so and offer a consultation. Never show an empty panel.

**Sample treatments:** Wrinkle relaxer, Dermal filler, Light chemical peel, Microneedling, Light therapy for uneven tone, Laser hair reduction, Hydrating facial, Medical skincare plan.

All minutes, recovery and prices are placeholders. Each treatment shows: "Sample information. A clinician must confirm it before publishing."

## 6. Recovery timeline

Choose a treatment, then move along day 0, 1, 3, 7 and 14. Text and a simple abstract texture change together, going from rippled to smooth. It answers the question patients actually ask: "Can I go to work tomorrow?"

- Built on a real range input with day labels.
- No photos of skin reactions and no promised results.
- Always shows "Everyone heals differently. Your clinician will tell you what to watch for."

## 7. Consultation demo

- Shortlist from the page address (`?t=microneedling,light-peel`), checked against known slugs, maximum five.
- Steps: preferred day → morning or afternoon → first name → review → confirmation.
- Days come from opening hours, start tomorrow and cover three weeks.
- A visible note says: "Please don't include medical details here."
- **Confirmation:** "This is a sample site, so nothing was booked. On your site this would go to your booking system."

Pure, tested functions: `matchTreatments`, `filterTreatments`, `parseShortlist`, `availableDays`, `formatMoney`.

**For a real US client:** consultation requests can count as health information. They need a booking or form provider that will sign a HIPAA business associate agreement, and the client should confirm advertising and consent rules with their own adviser. Do not reuse this demo form.

## 8. Demo and pitch mode

- **Concept ribbon** on every page: "Sample site by Surabhi Gupta · Want one for your practice?" linking to `mailto:surabhi@surabhigeo.com`.
- **Personal preview:** `?for=Name` swaps the displayed brand and makes the ribbon read "Concept for [Name] by Surabhi Gupta. Not their official website."
  - Letters, numbers, spaces and `&'.-` only, 40 characters maximum, inserted as text and never as HTML.
  - Kept across internal links. The ribbon cannot be dismissed in this mode.
  - The fictional doctor's name changes to "Your lead clinician", so no invented person is linked to a real practice.
- `<meta name="robots" content="noindex">` on every page.

## 9. Quality targets

| Area | Target |
|---|---|
| Lighthouse mobile | Performance 90+, accessibility 100 |
| LCP / CLS | Under 2.5 s / under 0.05 |
| JavaScript on home | Under 140 KB gzipped (React's client is about 66 KB of that) |
| Accessibility | WCAG 2.2 AA, full keyboard use, touch targets 44 px |
| Widths | 360, 390, 768, 1024, 1440 with no sideways scrolling |

## 10. Folder layout

```
src/
├── pages/        index, treatments/, consultation, 404
├── layouts/      Base.astro
├── sections/     Hero, FirstVisit, Doctor, Results, Visit (.astro)
├── islands/      FaceGuide, RecoveryTimeline, CompareSlider, TreatmentFilter, Consultation (.tsx)
├── art/          face.svg, pearl surfaces, shell curves
├── data/         site.ts, areas.ts, concerns.ts, treatments.ts
├── lib/          match.ts, filter.ts, shortlist.ts, dates.ts, money.ts, pitch.ts, withBase.ts
├── stores/       shortlist.ts
└── styles/       tokens.css, global.css
```

## 11. Deployment

GitHub Actions on push to `main`: install, check, unit tests, build, end-to-end tests against the preview, deploy to Pages. In `astro.config.mjs`: `site: 'https://surabhi3011.github.io'`, `base: '/pearl-and-poise-medspa'`, `trailingSlash: 'always'`.
