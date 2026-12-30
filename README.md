# Muhammad Sikandar Subhani, portfolio

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Before it goes live

- On Vercel the site URL follows the production domain. Set `NEXT_PUBLIC_SITE_URL` (no trailing slash) to override it. It is read at build time.
- Set `NEXT_PUBLIC_CALCOM_LINK` to the Cal.com handle (`name/30min`). "Book a call" then opens the Cal.com window (`src/components/BookCall.tsx`). Without it, the button starts an email.
- The contact form opens the visitor's email app (`mailto:`). Swap `ContactForm.tsx` for a server action when a mail service exists.
- When copy changes, bump `UPDATED` in `src/data/site.ts` so the sitemap says so.

## Analytics

Vercel Web Analytics and Speed Insights are mounted in `src/app/layout.tsx`. Enable both in the Vercel project.

## Generated files

- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`
- `/privacy` and `/terms` read their text from `src/data/legal.ts`. Update the privacy page before adding a form backend, an embed or another tracker.
- `/llms.txt` and `/llms-full.txt`, built by `src/lib/llms.ts` from the same data as the pages

## Where things are

- `src/data/story.ts` holds the home page story. `src/data/site.ts` and `src/data/projects.ts` hold the project, profile and service copy. Headings, form text and error messages live in their components.
- `src/components/` has one component per section. Colours and the type scale are tokens in `src/app/globals.css`, one job each.
- `public/drawings/` holds the doodles as SVG. `src/components/StoryMotion.tsx` moves them on scroll with GSAP and does nothing when reduced motion is on.
- `public/screens/` holds the project screenshots. Keep them out of `public/work/`: `src/proxy.ts` answers everything under `/work/`.
- `src/app/error.tsx`, `not-found.tsx` and `global-error.tsx` are the state screens.
- `src/app/work/[slug]/` renders the case study pages.
