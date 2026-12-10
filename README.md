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

- `src/app/page.tsx` — landing page (Figma frame "MacBook Pro 16" - 1"). On desktop every element keeps its artboard position, scaled by `--u` (1 design px = 100vw / 1728). Mobile stacks the same content.
- `src/app/{demo,support,careers,contact}` — placeholder screens until their designs are ready.
- `src/components/` — `SiteNav` (hover = bold + underline, as in the Figma prototype), `Instruments`, `ComingSoon`.
- `public/instruments/*.svg`, `public/brand/q-logo.png` — assets exported from Figma.
- Font: Brygada 1918 via `@fontsource/brygada-1918` (self-hosted).

## Live site

Published on GitHub Pages: https://inbalkeller-stack.github.io/HELLO_Q/
Every push to `main` rebuilds the site (`.github/workflows/deploy.yml`) and publishes it to the `gh-pages` branch.
