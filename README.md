# Pearl & Poise Aesthetics

A sample website for a **fictional** physician-led aesthetics practice, designed and built by Surabhi Gupta.

**Live:** https://surabhi3011.github.io/pearl-and-poise-medspa/

![The face guide on a desktop, with cheeks lit and three treatments listed](docs/desktop.png)

Tap an area of the face, choose a question, and see treatments with their time, recovery and price. A shortlist then travels to a consultation request.

<img src="docs/phone.png" alt="The face guide on a phone" width="300">

## What is real and what is not

- The practice, people, address, prices and treatment details are placeholders. Nothing here is medical advice.
- The consultation form is a demo. Nothing typed is sent or saved.
- There are no photos of patients, and no invented reviews or credentials.

## How it is built

Astro, React for the interactive parts, GSAP, and plain CSS. It is a static site on GitHub Pages with no backend, analytics or browser storage. Content lives in `src/data/`.

```bash
npm install
npm run dev        # local server
npm run check      # types
npm test           # logic
npm run build && npm run test:e2e   # Chromium and WebKit, with accessibility checks
```

Sources and licences are in [CREDITS.md](CREDITS.md).
