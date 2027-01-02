# Tripillar-Landing

The new website for [tripillar.org](https://tripillar.org). Next.js 16, React 19 and Tailwind CSS 4.

```bash
npm install
npm run dev
```

## Where things are

- `src/lib/site.ts`: the home page's content, navbar options, contact details, testimonials, and the title and intro of each training and software page.
- `src/lib/pages.ts`: everything the inner pages say below their heroes, section by section. `src/components/Sections.tsx` draws each kind of section.
- `src/app/`: one folder per page. Training and software pages share `src/components/ServicePage.tsx`.
- `src/components/`: one file per section. `Motion.tsx` holds the entry, exit and count-up animations (Framer Motion, now published as `motion`). `Page.tsx` fades between pages.
- `src/lib/tower.ts`: the 3D object in the home page hero and on the 404 page (three.js). Labels, heights and timings are at the top of the file.
- `src/lib/objects.ts`: the 3D object at the top of each inner page, one function per object, built from the shapes in `src/lib/shapes.ts`.
- `src/lib/monument.ts`: the 3D pillars above the footer.
- `src/lib/stage3d.ts`: the light, materials and camera every 3D object shares.
- `public/og/`: the picture shown when each page is shared, 1200 x 630. Apps remember them by address, so give a changed picture a new file name.
- `public/3d/`: stills of the same objects, used on the cards, and in place of the live objects until those are ready, on slow connections and when a browser has no WebGL. They do not update by themselves: if you change an object, save a new still of it. Browsers keep these and the logos for up to a month, so give a changed picture a new file name.
- `src/stageshow/`: parts of the [stageshow](https://github.com/benjitaylor/skills) kit (MIT), copied unchanged. `SoftwareDemo.tsx` uses it for the small product window on the home page.
- `src/app/globals.css`: colours, type sizes, buttons and the loader's timing.
- `next.config.ts`: redirects from the previous site's addresses to the new pages.

## Before launch

- Have Tripillar check the new copy in `src/lib/pages.ts`, especially the step-by-step sections and the questions and answers.
- Add the password of the info@tripillar.org mailbox as `SMTP_PASSWORD`, here in `.env.local` and on the live site, so the contact form can send. `.env.example` explains each setting, and `src/app/contact/actions.ts` does the sending.
- Replace the Instagram, Facebook and LinkedIn addresses in `social` (`src/lib/site.ts`). They open each network's front page, because the current site links to no profiles.
