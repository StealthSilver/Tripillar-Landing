# Tripillar-Landing

The new landing page for [tripillar.org](https://tripillar.org). Next.js 16, React 19, Tailwind CSS 4 and three.js.

```bash
npm install
npm run dev
```

## Where things are

- `src/lib/site.ts`: all page content (programs, partners, testimonials, contact details). Edit copy here.
- `src/lib/monument.ts`: the 3D scene in the hero and above the footer. It loads only when near the viewport, and shows a still frame when the visitor prefers reduced motion.
- `src/components/`: one file per section.
- `src/app/globals.css`: colours, type and the pillar and staircase layouts.

## Before launch

- The contact form opens the visitor's email app. Connect it to a backend or form service to receive enquiries directly.
- Program, software, LMS and partner links point to the current site through `SITE` in `site.ts`. Those pages need to stay reachable when this replaces the homepage.
- Social links are left out because the current site has no profile addresses. Add them once known.
