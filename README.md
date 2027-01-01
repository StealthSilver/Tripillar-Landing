# Tripillar-Landing

The new website for [tripillar.org](https://tripillar.org). Next.js 16, React 19 and Tailwind CSS 4.

```bash
npm install
npm run dev
```

## Where things are

- `src/lib/site.ts`: all page content, navbar options, contact details and testimonials. Edit copy here.
- `src/app/`: one folder per page. Training and software pages share `src/components/ServicePage.tsx`.
- `src/components/`: one file per section. `Iso.tsx` and `Pillars.tsx` draw the illustrations.
- `src/lib/tower.ts`: the 3D tower in the hero and on the 404 page (three.js). Block labels and timings are at the top of the file.
- `src/lib/monument.ts`: the 3D pillars above the footer. Both share `src/lib/stage3d.ts`, and take their colours from `about.steps` in `site.ts`.
- `src/app/globals.css`: colours, type sizes, buttons and the loader's timing.
- `next.config.ts`: redirects from the previous site's addresses to the new pages.

## Before launch

- Replace the placeholder names in `industryPartners` (`src/lib/site.ts`) with the real companies.
- The contact form opens the visitor's email app. Connect it to a form service to receive enquiries directly.
- Replace the Instagram, X and LinkedIn addresses in `social` (`src/lib/site.ts`). They open each network's front page, because the current site links to no profiles.
