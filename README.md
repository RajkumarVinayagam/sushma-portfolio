# Sushma — Creative Communication & Digital Content Designer

A single-page creative portfolio for Sushma (BA.B.Ed English, Pondicherry University) aimed at
small-business clients and internship opportunities. Built with Next.js, TypeScript, Tailwind CSS
and Framer Motion, and ready to deploy on Vercel.

## 1. Project overview

| Section | Component | Content source |
| --- | --- | --- |
| Navbar / mobile menu | `src/components/Navbar.tsx` | `src/data/site.ts` (navLinks) |
| Hero + animated "design desk" + marquees | `src/components/Hero.tsx`, `Marquee.tsx` | `src/data/site.ts` |
| "Words are where I started" | `src/components/Words.tsx` | inline copy |
| What I Make (service rows + hover preview) | `src/components/Services.tsx` | `src/data/services.ts` |
| For Small Businesses | `src/components/ForBusinesses.tsx` | `src/data/services.ts` (businessExamples) |
| Selected Work (editorial grid + filters) | `src/components/Portfolio.tsx`, `ProjectCard.tsx` | `src/data/projects.ts` |
| Project case-study modal | `src/components/ProjectModal.tsx` | `src/data/projects.ts` |
| CSS placeholder mockups | `src/components/Mockup.tsx` | — |
| Skills | `src/components/Skills.tsx` | `src/data/skills.ts` |
| From idea to design (scroll-driven) | `src/components/Process.tsx` | `src/data/skills.ts` (processStages) |
| About / profile + resume download | `src/components/About.tsx` | `src/data/site.ts` |
| Scroll progress bar | `src/components/ScrollProgress.tsx` | — |
| Contact CTA | `src/components/Contact.tsx` | `src/data/site.ts` |
| Floating WhatsApp button | `src/components/WhatsAppButton.tsx` | `src/data/site.ts` |
| SEO / OG image / sitemap | `src/app/layout.tsx`, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts` | `src/data/site.ts` |

All copy that is likely to change lives in `src/data/`, not in components.

## 2. Installation

Requires Node.js 20.9 or newer (tested on Node 24).

```bash
npm install
```

## 3. Development

```bash
npm run dev
```

Open http://localhost:3000.

## 4. Build & checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## 5. Environment variables

None are required. The site is fully static.

## 6. Deploying to Vercel

**Option A — Vercel CLI**

```bash
npm i -g vercel
vercel login
vercel --prod
```

**Option B — Git integration**

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Vercel, click **Add New → Project**, import the repo and keep the detected settings
   (framework: Next.js, build: `next build`).
3. Deploy. Every push to the main branch redeploys automatically.

After the first deploy, set `site.url` in `src/data/site.ts` to the final domain so canonical,
OpenGraph and sitemap URLs are correct.

## 7. Replacing portfolio placeholders with real work

The project cards use CSS "mockup" compositions until real artwork is available.

1. Export the artwork as JPG/PNG/WebP, about 1600 px wide, ideally 4:3.
2. Put it in `public/work/` (e.g. `public/work/bakery-poster.jpg`).
3. In `src/data/projects.ts`, add to that project:

   ```ts
   image: "/work/bakery-poster.jpg",
   imageAlt: "Weekend offer poster for a neighbourhood bakery",
   ```

The image replaces the main mockup on the card and at the top of the case study. To replace the
"Design" gallery too, add `images: [{ src: "/work/a.jpg", alt: "..." }, ...]`.

## 8. Editing contact information

Everything is in `src/data/site.ts`:

- `whatsappNumber` — international format, digits only (e.g. `918072087740`).
- `whatsappMessage` — the pre-filled WhatsApp message.
- `email`, `phoneDisplay`, `location`.
- `instagram` — add a full URL to show the Instagram button (hidden while empty).
- `resumeUrl` — path to the PDF. Place the file at `public/resume/Sushma-Resume.pdf`.

## 9. Adding a new project

Append an object to the `projects` array in `src/data/projects.ts`:

```ts
{
  slug: "cafe-launch",              // unique, URL-safe
  title: "Cafe Launch Kit",
  summary: "Menu + Instagram + offer poster",
  categories: ["Print", "Social Media"], // Branding | Print | Social Media | Content | Digital
  business: "Neighbourhood Cafe", // fictional name shown inside the mockup
  mockup: "menu",                   // poster | catalogue | social | menu | banner | editorial | phone | card | web
  gallery: ["phone", "card"],      // extra mockups for the case-study gallery
  palette: { bg: "#F4EFE6", ink: "#1E1B16", accent: "#2F6B4F" },
  image: "/work/cafe-launch.jpg",   // optional — see section 7
  brief: "...",
  idea: "...",
  deliverables: ["...", "..."],
}
```

The card, category filter and case-study modal pick it up automatically.

## Accessibility & motion

- Semantic landmarks, heading hierarchy, focus states, skip link, keyboard-operable modal with
  focus trap and Escape-to-close.
- `MotionConfig reducedMotion="user"` plus CSS media queries honour `prefers-reduced-motion`;
  hover-reveals fall back to always-visible content on touch devices.
