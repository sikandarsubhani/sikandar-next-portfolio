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
- Set `NEXT_PUBLIC_CALCOM_LINK` to the Cal.com handle (`name/30min`). Without it "Book a call" goes to the contact form.
- The contact form opens the visitor's email app (`mailto:`). Swap `ContactForm.tsx` for a server action when a mail service exists.
- When copy changes, bump `UPDATED` in `src/data/site.ts` so the sitemap says so.

## Analytics

Vercel Web Analytics and Speed Insights are mounted in `src/app/layout.tsx`. Enable both in the Vercel project.

## Generated files

- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`
- `/privacy` and `/terms` read their text from `src/data/legal.ts`. Update the privacy page before adding analytics, a form backend or an embed.
- `/llms.txt` and `/llms-full.txt`, built by `src/lib/llms.ts` from the same data as the pages

## Where things are

- `src/data/site.ts` and `src/data/projects.ts` hold every word of copy.
- `src/components/` has one component per section.
- `src/app/loading.tsx`, `error.tsx`, `not-found.tsx` and `global-error.tsx` are the state screens.
- `src/app/work/[slug]/` renders the case study pages.
