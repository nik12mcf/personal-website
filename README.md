# personal-website

A minimal, dark-themed personal site — a single-page portfolio inspired by
[wentao.gg](https://wentao.gg). Built with **Next.js 15 (App Router)**,
**TypeScript**, and **Tailwind CSS v4**.

## Sections

`01` Experience · `02` Education · `03` Projects · `04` Let's Connect —
a sticky mono-typeface header, a hero with a live geolocation flourish,
scroll-reveal animations, and a mint-on-near-black palette.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build (fully static)
npm start        # serve the production build
```

## Editing content

**All copy lives in one place: [`lib/data.ts`](lib/data.ts).** Change your name,
tagline, socials, experience, education, and projects there — every component
reads from it, so you never touch JSX to update content.

| What | Where |
| --- | --- |
| Name, location, tagline, social links | `profile` in `lib/data.ts` |
| Work history | `experience` in `lib/data.ts` |
| Schools / degrees | `education` in `lib/data.ts` |
| Projects (with `comingSoon` flag) | `projects` in `lib/data.ts` |
| Section titles / order | `sections` in `lib/data.ts` |
| Colors, fonts, glow | `@theme` block in `app/globals.css` |

## Structure

```
app/
  layout.tsx      # fonts (Inter + JetBrains Mono), metadata, skip-link
  page.tsx        # assembles the sections
  globals.css     # Tailwind + theme tokens + reveal animation
components/        # Header, Hero, Geo, Section, Experience,
                   # Education, Projects, Connect, Footer, Reveal
lib/data.ts        # ← all site content
```

## Deploy

Optimized for [Vercel](https://vercel.com): push to GitHub and import the repo,
or run `npx vercel`. The site prerenders to static content, so any static host
works too.
