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

The whole site is one page in a fixed frame: the video, the Q and the tabs never move; only the red panel scrolls. The tabs (Contact, Our team, Careers, Sales) scroll the panel to their sections.

- `src/app/page.tsx` — the page (Figma frame "NEW Q3"): fixed orchestra video in the background (`public/video/orchestra.mp4`, the screen recording cropped and blurred like the Figma frame, looping), a wine panel running down the page with the instrument line-up, "Hello! We are your Que!", the music stand with its two callouts, and below them the four sections. On desktop the top part keeps its artboard positions, scaled by `--u` (1 design px = 100vw / 1728). Mobile stacks the same content.
- Animations (`RevealOnView` + `data-reveal` groups, `globals.css`): each group plays when it scrolls into view and in reverse when it leaves. Scrolling down, things rise from the ground and lines draw in; scrolling up, they sink back, and groups coming in from the top drop in from above. They start once the page has loaded.
- `src/components/QMarkDraw.tsx` — the Q mark, which draws itself on load.
- `src/components/IPadPrototype.tsx` — a clean iPad with the live Q player prototype (https://inbalkeller-stack.github.io/Q/) on its screen, rendered at 820 × 1180 and scaled to fit. Each time it comes into view the prototype restarts (its loading animation plays), then opens on the oboe part with the pencil open; the visitor's own prototype settings are restored afterwards.
- `src/components/ClientsRows.tsx` + `LogoSwitcher.tsx` — the client logos (Figma Frame 126 / 127) in one centered slot that switches between the two rows; each row rises out of the ground together. A note under them says Q is a concept and the orchestras are not affiliated.
- `src/components/PanelWheel.tsx` — the frame is fixed and only the red panel scrolls: passes wheel scrolling over the frame to the panel, and once the panel is scrolled lifts the frame (panel top, Q, tabs) just enough for the iPad to fit in the panel; back at the top it returns.
- `src/components/RiseText.tsx` — text whose words rise from the ground on load.
- `src/components/FrameButton.tsx` + `SiteNav.tsx` — the tab buttons: on hover an open rectangle stroke builds around the label, edge by edge; a click scrolls to the section.
- `src/components/SpreadIcons.tsx` — earlier landing version (side instruments cycling through spreads); not used on the page now.
- `public/icons/*.svg`, `public/brand/*`, `public/photo/*` — assets exported from Figma. `music-stand-tablet.png` is the cleaned-up stand.
- Fonts (self-hosted via @fontsource): Brygada 1918 (incl. Medium Italic), Roboto, Doto.

## Live site

Published on GitHub Pages: https://inbalkeller-stack.github.io/HELLO_Q/
Every push to `main` rebuilds the site (`.github/workflows/deploy.yml`) and publishes it to the `gh-pages` branch.
