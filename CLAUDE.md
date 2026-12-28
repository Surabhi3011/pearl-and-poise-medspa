# CLAUDE.md: Pearl & Poise Aesthetics

Read this first in every session, then `ARCHITECTURE.md`, then the next open task in `PLAN.md`.

## What this is

A sample website for a **fictional** physician-led med spa, used by Surabhi Gupta to pitch med spas and aesthetic doctors. The person to convince is the **practice owner**, whose Instagram looks better than their website.

They should think: "This looks as good as our work, answers what patients always ask, and leads straight to a consultation."

**The one idea:** an illustrated face you can explore. Tap an area, choose a concern, and see suitable treatments with time, recovery and price, then carry that shortlist into a consultation request.

## Hard rules

1. **Fictional and labelled.** The concept ribbon (ARCHITECTURE §8) stays visible on every page. Pages are `noindex`.
2. **No real bookings and no health data.** The demo form asks for a first name and preferred time only. Never ask for medical history, medicines, photos, date of birth or insurance. Nothing typed is sent anywhere or saved.
3. **No fake proof.** No invented reviews, awards, credentials, patient counts or before-and-after results. The results section uses clearly labelled placeholders. Never present a stock or AI-generated face as a patient.
4. **Not medical advice.** The guide says "often considered for", never "you need", "treats" or "best". It always ends with a consultation. No guarantees, and no "painless", "risk-free", "permanent" or "FDA approved".
5. **Clinical details are sample text.** Time, recovery and price values carry `review: 'sample'` in the data, and the page says they must be confirmed by a clinician.
6. **Generic treatment names only.** No brand names, logos or trademarks of drugs or devices.
7. **Respectful language.** Never call a feature a flaw, problem or imperfection, or suggest anyone looks old or needs fixing. "No treatment" is a normal outcome. Adults only.
8. **No face analysis:** no camera, upload, filter or "after" simulation.
9. **All content lives in `src/data/`.** Static only: GitHub Pages, no backend, no API keys, no paid services, no domain.
10. Images need a source and licence in `CREDITS.md`. Ask before adding a dependency that is not in ARCHITECTURE §2.

## Design rules

**Feel:** calm, exact, luminous. The inside of a shell, not a beige hotel spa and not a hospital.

| Token | Value | Use |
|---|---|---|
| `--mist` | `#E9F1EF` | Main background |
| `--deep` | `#12332F` | Text, dark sections |
| `--muted` | `#48635E` | Secondary text |
| `--plum` | `#6B2449` | Buttons (white text), selected state |
| `--blush` | `#F4E4E6` | Soft panels |
| `--aqua` | `#CFE6E6` | Soft panels |

- **Pearl sheen:** a slow, low-contrast mix of mist, aqua and blush on a few large surfaces. Never behind small text.
- **Headings:** Marcellus, large and unhurried, sentence case. **Everything else:** Albert Sans.
- Layout: wide margins, thin hairlines, overlapping arches and shell curves, asymmetrical columns.
- **Avoid:** beige and gold, marble, thin low-contrast grey text, script fonts, glossy model faces, lotus icons, rows of identical treatment cards.

## Motion rules

- Slow and smooth, 500-900 ms, soft ease-out. Controls still respond within 150 ms.
- One big moment (the face map) and one quiet one (light moving across the pearl surface).
- Animate `transform`, `opacity` and `clip-path` only.
- With `prefers-reduced-motion`, the sheen is still and panels switch without movement.
- No scroll hijacking, no cursor effects, no autoplay video.

## Code rules

- TypeScript strict, no `any`. Matching, filtering and booking dates are pure and tested.
- Plain CSS with custom properties. No Tailwind, no UI kit.
- React only for the face guide, recovery timeline, shortlist and consultation form. Everything else is Astro.
- Every internal link and asset goes through `withBase()`; the site is served from `/pearl-and-poise-medspa/`.

## Copy rules

Plain, warm, precise, like a good doctor explaining something. Say how long it takes, what the next day is like and when to choose something else. No "glow up", "anti-ageing miracle", "turn back time", "flawless", "elevate" or "indulge".

## Commands

```bash
npm run dev
npm run check     # astro check
npm test          # vitest
npm run test:e2e  # Playwright + axe
npm run build && npm run preview
```

## How to work

- Say in one or two lines what you will do, then do it.
- One task per commit, with the task ID: `P2.1: face illustration`.
- After any visual task, take screenshots at 390 px and 1440 px, **look at them**, and fix what is wrong before ticking the box.
- If a rule here conflicts with a task, ask.
