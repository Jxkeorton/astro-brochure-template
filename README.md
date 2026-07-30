# Brochure Site Template

A reusable single-page brochure website template built with
[Astro](https://docs.astro.build/en/getting-started/) and Tailwind CSS v4.
Copy this repo to start a new marketing/brochure site — most of what you'll
change lives in one content file.

## What's included

- Sticky nav, full-bleed hero, feature strip, About section, tiered pricing
  table, location/map section with a key-free Google Maps embed, a contact
  form (emailed via [Resend](https://resend.com)), and a footer.
- A small set of reusable atoms — `Button`, `Eyebrow`, `Icon` — used to build
  every section.
- A tokenized Tailwind theme (`src/styles/global.css`) so brand colors are a
  handful of CSS variables, not scattered hex codes.
- Fully responsive, lightweight, static output (with one on-demand API route
  for the contact form).

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
npm run build    # build the static site to ./dist
npm run preview  # preview the production build locally
```

## Starting a new project from this template

1. Copy this folder, rename it, and `git init` fresh (or start a new repo from it).
2. Edit **`src/data/site.js`** — this is the only file most projects need to
   touch. It holds the business name, tagline, feature strip, About copy,
   pricing tiers, location/address, and contact details.
3. Replace the placeholder images in **`public/images/`** (`hero.svg`,
   `about.svg`) with real photos — any format works, just update the paths in
   `site.js` and `src/layouts/Base.astro` (the `og:image` meta tag).
4. Copy `.env.example` to `.env` and fill in your `RESEND_*` values so the
   contact form can send email (see [resend.com](https://resend.com)).
5. Update the brand colors in `src/styles/global.css` — the `@theme` block at
   the top defines every color as a named token (`--color-primary`,
   `--color-accent`, etc.) used throughout the components.
6. Update `package.json` (`name`), `astro.config.mjs` (`site` URL), and the
   page `<title>`/description defaults in `src/layouts/Base.astro`.

The homepage and the `/api/contact` route both render on-demand (so the
`?sent=1`/`?sent=0` confirmation banner reflects each request), so `dist/`
is a small Node server, not a folder of static HTML. Run it with `node
dist/server/entry.mjs`, or deploy to any host that runs a Node server
(Netlify/Vercel/Cloudflare Functions, Render, Fly.io, a VPS, etc.) using
their Node adapter for Astro. If you'd rather keep this fully static, remove
`export const prerender = false;` from `src/pages/index.astro` and drop the
`contactStatus` banner (or move it to a client-side script that reads
`location.search`).

## Project structure

```
public/images/           replace hero.svg / about.svg with real photos
src/data/site.js         all editable content: copy, pricing, contact, location
src/layouts/Base.astro   global styles + page shell + SEO meta
src/components/          Button, Eyebrow, Icon (shared atoms)
src/components/sections/ Nav, Hero, Facts, About, Pricing, LocationSection,
                          ContactForm, Footer
src/pages/index.astro    the brochure page (composes the sections above)
src/pages/api/contact.ts contact form handler (Resend)
```

## Editing content

Everything on the page is driven by `src/data/site.js`:

- `site` — name, tagline, hero image, nav links, feature strip (`facts`),
  About section copy/features, location/address, contact details, footer copy.
- `pricing` — a list of `tiers`; add, remove, or edit entries and the pricing
  section re-renders automatically (no component changes needed).

`site.location.mapQuery` drives a live, key-free Google Maps embed
(`https://maps.google.com/maps?q=…&output=embed`) — no API key required.
`site.location.pinUrl` is optional; if set, an "Open in Google Maps" button
links to it.

## Extending

This template intentionally leaves out anything project-specific from the
site it was extracted from (a real-time availability calendar backed by
Google Calendar, and a "nearby places" explorer with map cards for every
location). Add those back in only if a specific project needs them.
