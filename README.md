# SuperGuard Documentation Website

A static documentation website for [SuperGuard](https://github.com/arminfarzam/SuperGuard), built with Next.js (App Router), TypeScript, Tailwind CSS v4, and MDX.

## What this project contains

- Marketing landing page (`/`)
- Full documentation (`/docs/...`) rendered from MDX
- Light / Dark / System theme toggle
- Client-side documentation search
- Static export-ready configuration for hosting (e.g. Cloudflare Pages)

## Prerequisites

- Node.js 20+ (Node 22 recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

This generates a static export in `out/` (because `next.config.ts` uses `output: "export"`).

## Lint / type check

```bash
npm run lint
npx tsc --noEmit
```

## Project structure

```text
src/
  app/                 # Next.js App Router pages/layouts/routes
  components/          # UI, layout, docs, and MDX components
  content/docs/        # MDX documentation content (source of truth for docs pages)
  lib/                 # Site config, docs loader, nav, utilities
  styles/ (in globals) # Design tokens live in src/app/globals.css
public/                # Static assets (icons, OG image)
```

## Where to change the color palette / theme

**Single source of truth:** `src/app/globals.css`

- Edit the semantic CSS variables in `:root` (light theme) and `.dark` (dark theme).
- The main brand color is controlled by `--primary`, `--accent`, and `--ring` (plus their foreground tokens).
- Tailwind utilities are mapped to these tokens in the `@theme inline` block (for example `bg-primary`, `text-muted-foreground`, `border-border`).
- Components use semantic token classes, so changing the token values updates the whole site consistently.

Also see `src/lib/site-config.ts` for site name, description, base URL, and GitHub/NuGet links.

## Documentation content

- Add/edit docs in `src/content/docs/**/*.mdx`.
- Navigation order is defined in `src/lib/docs-nav.ts`.
- The docs route (`src/app/docs/[[...slug]]/page.tsx`) loads MDX files automatically.
- When adding a new page, add the MDX file and add it to `src/lib/docs-nav.ts`.

## Deployment notes

- Set `NEXT_PUBLIC_SITE_URL` to your real site URL (for canonical URLs, Open Graph, sitemap, robots).
- For Cloudflare Pages static hosting, build with `npm run build` and publish the `out/` directory.
- No server runtime or database is required.

## Notes

- Admin-panel screenshots are intentionally not included yet because the SuperGuard admin UI is still evolving.
- Product terminology uses **Management** and **Business** (not "Global").
