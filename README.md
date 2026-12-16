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

The whole site is one page. The tabs (Contact, Our team, Careers, Sales) scroll to their sections on it.

- `src/app/page.tsx` — the page (Figma frame "NEW Q3"): fixed orchestra video in the background (`public/video/orchestra.mp4`, the screen recording cropped and blurred like the Figma frame, looping), a wine panel running down the page with the instrument line-up, "Hello! We are your Que!", the music stand with its two callouts, and below them the four sections. On desktop the top part keeps its artboard positions, scaled by `--u` (1 design px = 100vw / 1728). Mobile stacks the same content.
- Opening animation: the Q mark draws itself, the words rise from the ground, the instruments rise left to right, the callout lines draw in. It waits until the page has loaded (`q-js` / `q-ready` in `layout.tsx` and `globals.css`).
- `src/components/QMarkDraw.tsx` — the Q mark, which draws itself on load.
- `src/components/IPadPrototype.tsx` — a clean iPad with the live Q player prototype (https://inbalkeller-stack.github.io/Q/) running on its screen, rendered at 820 × 1180 and scaled to fit.
- `src/components/ClientsTicker.tsx` — the client logos as an endless ticker, with a note that Q is a concept and the orchestras are not affiliated.
- `src/components/RiseText.tsx` — text whose words rise from the ground on load.
- `src/components/FrameButton.tsx` + `SiteNav.tsx` — the tab buttons: on hover an open rectangle stroke builds around the label, edge by edge; a click scrolls to the section.
- `src/components/SpreadIcons.tsx` — earlier landing version (side instruments cycling through spreads); not used on the page now.
- `public/icons/*.svg`, `public/brand/*`, `public/photo/*` — assets exported from Figma. `music-stand-tablet.png` is the cleaned-up stand.
- Fonts (self-hosted via @fontsource): Brygada 1918 (incl. Medium Italic), Roboto, Doto.

## Live site

Published on GitHub Pages: https://inbalkeller-stack.github.io/HELLO_Q/
Every push to `main` rebuilds the site (`.github/workflows/deploy.yml`) and publishes it to the `gh-pages` branch.
