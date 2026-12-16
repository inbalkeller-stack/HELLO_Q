# Q — landing site

Landing site for **Q**, a new visual-communication studies brand.
Built with Next.js (App Router) + Tailwind CSS, from the Figma file `q-site`.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Structure

- `src/app/page.tsx` — landing page (Figma frame "NEW Q3"): looping orchestra video in the background (`BackgroundVideo`, `public/video/`), wine panel with the instrument line-up, music stand and copy. On desktop every element keeps its artboard position, scaled by `--u` (1 design px = 100vw / 1728). Mobile stacks the same content.
- `src/components/FrameButton.tsx` — the Contact / Careers / Sales button components: on hover an open rectangle stroke builds around the label, edge by edge.
- `src/components/SpreadIcons.tsx` — the side instruments; they cycle through the three Figma spreads (frames - 1, - 6, - 7).
- `src/app/{demo,support,careers,contact,sales}` — placeholder screens until their designs are ready.
- `src/components/` — `SiteNav` (Contact · Careers · Sales), `SpreadIcons`, `ComingSoon`.
- `src/components/StageLight.tsx` — the cursor: a point of gradient stage light that follows the mouse (mouse devices only; touch keeps the normal behaviour).
- `public/icons/*.svg`, `public/brand/q-logo.svg`, `public/photo/music-stand.jpg` — assets exported from Figma.
- Fonts (self-hosted via @fontsource): Brygada 1918, Roboto (nav), Doto ("Skip to Demo" on hover).

## Live site

Published on GitHub Pages: https://inbalkeller-stack.github.io/HELLO_Q/
Every push to `main` rebuilds the site (`.github/workflows/deploy.yml`) and publishes it to the `gh-pages` branch.
