# PLAN.md: Pearl & Poise Aesthetics

Work top to bottom. Tick a box only when its "done when" is true. Rules are in `CLAUDE.md`, details in `ARCHITECTURE.md`.

## Phase 0: Surabhi, before coding

- [ ] Create a public GitHub repo named `pearl-and-poise-medspa`, add these three files, and set Pages to deploy from GitHub Actions.
- [ ] Optional: pick two licensed photos with **no faces**: a calm treatment room in daylight, and gloved hands or simple equipment with no brand names. Add the links to `CREDITS.md`. The design works without them.

## Phase 1: Foundation

- [ ] **P1.1 Scaffold.** Astro, React, GSAP, nanostores, fonts, tests, strict TypeScript 6, `withBase()`, deploy workflow.
  - *Done when:* a styled placeholder page is live on GitHub Pages and its links work.
- [ ] **P1.2 Design tokens and base layout.** Colours, type scale, pearl surface, arches, hairlines, buttons, header, footer, concept ribbon.
  - *Done when:* it feels calm and premium with no photos, and all text passes contrast on the pearl surface at its lightest and darkest.
- [ ] **P1.3 Data and logic.** Areas, concerns, eight treatments and all pure functions.
  - *Done when:* tests prove that every area and concern pair gives a result or a written fallback, and that bad shortlist values are ignored.

## Phase 2: The big idea

- [ ] **P2.1 Face illustration.** Static first. Try three versions, compare them, and choose the most elegant.
  - *Done when:* it looks like a commissioned drawing, reads clearly at 320 px wide, and is not uncanny.
- [ ] **P2.2 Face guide.** Areas, concerns, results and shortlist, with the list version for phones.
  - *Done when:* a visitor can go from an area to a consultation with a tap or keyboard alone, and focus is never lost.
- [ ] **P2.3 Hero** with the pearl arch and slow light.
  - *Done when:* the main heading appears immediately, without waiting for an animation.

**CHECKPOINT:** stop and show Surabhi the hero and face guide on a phone. This is the part that sells. Improve it before moving on.

## Phase 3: Complete the site

- [ ] **P3.1 Recovery timeline.**
- [ ] **P3.2 First visit, doctor, results placeholder with comparison slider, and visit details.**
- [ ] **P3.3 Treatments list** with filters that show a result count.
- [ ] **P3.4 Treatment pages** with time, recovery, sample price, who it may not suit, and related options.
- [ ] **P3.5 Consultation demo.**
- [ ] **P3.6 Pitch mode** (`?for=`) and the 404 page.
  - *Done when:* `?for=<script>` shows plain text or falls back, a real name survives moving between pages, and Dr. Vale's name disappears.

## Phase 4: Finish

- [ ] **P4.1 Motion pass.** If an animation makes someone wait, shorten or remove it. Check reduced motion.
- [ ] **P4.2 Words check.** Search for every banned word and claim in `CLAUDE.md`. Reread the guide as someone who feels self-conscious, and fix anything unkind.
- [ ] **P4.3 Test.** Every area and concern, a full shortlist, filters with no results, closed days, long pitch names, 360 px, keyboard only, axe, Lighthouse targets. Confirm nothing typed appears in storage or network requests.
- [ ] **P4.4 Launch.** README, screenshots, a social preview image, and a live check in a private window.

## If time is short, cut in this order

Comparison slider → related treatments → price filter → separate treatment pages (use expandable rows).
**Never cut:** the face guide, the list version on phones, sample-information labels, the ribbon.

## How to use it in a pitch

1. Send the link with their name: `…/pearl-and-poise-medspa/?for=Their+Practice`.
2. Point to one thing: "Tap an area of the face. That's how a new patient could find the right consultation."
3. Then say what it does for them: fewer repeat questions about price and recovery, and more people arriving at the consultation already informed.

**Dentists and other clinics:** the area → concern → option pattern can be adapted, but the artwork and content must be redone.

**A real version would need:** clinician-approved treatment text, real prices, consented patient photos, licence details, a HIPAA-ready booking provider, a privacy notice, and their domain.

## First prompt for Claude Code

> Read CLAUDE.md, ARCHITECTURE.md and PLAN.md. Start at P1.1. Before each task, tell me in two lines what you will do. After each task, run the checks, take phone and desktop screenshots, look at them critically, commit, and tick the box. Stop at the checkpoint after P2.3 and show me the live link. If anything is unclear, ask me instead of guessing.
