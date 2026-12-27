# Sushma — Personal Creative Portfolio

Editorial portfolio for Sushma, an emerging creative professional working across writing,
visual communication and digital content. Built with Next.js (App Router), TypeScript,
Tailwind CSS 4, Framer Motion and Lucide icons.

Live: https://sushma-portfolio-one.vercel.app

## 1. Project overview

### Pages

| Route | File | Notes |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Home: all sections below |
| `/work/[slug]` | `src/app/work/[slug]/page.tsx` | One case-study page per project, statically generated |
| 404 | `src/app/not-found.tsx` | |

### Home sections

| Section | Component | Content source |
| --- | --- | --- |
| Navigation (floating pill, sliding active indicator, mobile menu) | `Navbar.tsx` | `src/data/site.ts` (navLinks) |
| Hero with a draggable curved wall of concept pieces | `Hero.tsx`, `ArcCarousel.tsx` | `src/data/site.ts` (eyebrow, intro), `src/data/projects.ts` |
| About (scroll-filled statement, fact cards incl. education) | `About.tsx`, `WordFill.tsx` | inline copy, `src/data/site.ts` |
| Selected work (bento cards) | `Work.tsx` | `src/data/projects.ts` |
| Creative process (5 steps) | `Process.tsx` | `src/data/skills.ts` (processSteps) |
| Services (5 categories) with a compact skills strip | `Services.tsx` | `src/data/services.ts`, `src/data/skills.ts` (skillGroups) |
| Contact | `Contact.tsx` | `src/data/site.ts` |
| Footer (back to top) | `Footer.tsx` | `src/data/site.ts` |

### Shared pieces

| Piece | File |
| --- | --- |
| Scroll reveals, image mask, staggered headlines | `src/components/Reveal.tsx` |
| Project visual (real image, or concept artwork drawn in code) | `src/components/ProjectVisual.tsx`, `Mockup.tsx` |
| Case-study gallery and lightbox | `src/components/CaseVisuals.tsx` |
| Page fade transition | `src/app/template.tsx` |
| Design tokens (colours, type, buttons, chips) | `src/app/globals.css` |
| SEO: metadata, OG image, sitemap, robots | `src/app/layout.tsx`, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts` |

### Design system

- Colours: cream paper `#F4F0E8`, card `#FFFDF9`, panel `#E9E3D7`, warm ink `#14110F` and one
  terracotta accent, `#A8472A`. Small accent text uses `#8F3A20` and secondary text `#686159`
  so both pass WCAG AA on paper; on ink the accent is `#E8A585`. Token names in `globals.css` are
  `ivory`, `card`, `beige`, `ink`, `clay`, `clay-deep`, `clay-soft`, `stone`.
- Type: Instrument Serif for headlines, with its italic for one or two accent words, and
  Hanken Grotesk for body, navigation and buttons. Both load with `next/font`.
- Shape: pill buttons with an icon disc, 24 to 28px card radii, 32 to 40px section and panel
  radii. Sections overlap the one before as rounded sheets.
- Classes: `.headline`, `.h-section`, `.serif`, `.eyebrow`, `.btn-dark` / `.btn-line` /
  `.btn-ivory` / `.btn-line-light` with `.btn-dot`, `.chip` / `.chip-light`.

## 2. Installation

Requires Node.js 20 or newer.

```bash
npm install
```

## 3. Development

```bash
npm run dev
```

Open http://localhost:3000.

## 4. Build and checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## 5. Environment variables

None.

## 6. Deploying to Vercel

```bash
npx vercel --prod
```

or connect the GitHub repository in the Vercel dashboard so that every push deploys.

## 7. Adding real assets

Nothing is faked: while a field is empty the site shows a typographic or CSS stand-in.

| Asset | Where to put it | What to set |
| --- | --- | --- |
| Portrait | `public/portrait.jpg` | `portrait: "/portrait.jpg"` in `src/data/site.ts` |
| Resume | `public/resume/Sushma-Resume.pdf` | `resumeUrl: "/resume/Sushma-Resume.pdf"` |
| Instagram | — | `instagram: "https://instagram.com/..."` |
| Project cover | `public/work/<name>.jpg` | `image` and `imageAlt` on the project |
| Project gallery | `public/work/<name>-1.jpg` … | `images: [{ src, alt }, …]` on the project |

Export artwork at about 2000 px on the long side. `next/image` resizes, converts and
lazy-loads it automatically.

## 8. Editing contact information

All contact details live in `src/data/site.ts`: `email`, `phoneDisplay`, `whatsappNumber`
(international format, digits only), `whatsappMessage` and `location`.

## 9. Adding a project

Append an object to `projects` in `src/data/projects.ts`. A case-study page, the gallery
entry, the sitemap entry and previous/next links are generated from it.

```ts
{
  slug: "cafe-launch",              // unique, used in the URL: /work/cafe-launch
  title: "Cafe Launch Set",
  business: "Neighbourhood Cafe",   // fictional name, or "Personal project"
  summary: "Menu · Offer card · Launch posts",
  categories: ["Print", "Social Media"],
  mockup: "cafe-menu",              // main piece: an artwork id from MockupVariant in projects.ts
  gallery: ["cafe-post", "cafe-card"], // supporting pieces
  palette: { bg: "#F4EFE6", ink: "#1E1B16", accent: "#2F6B4F" },
  overview: "...",    // one sentence: what the project is
  brief: "...",       // the communication problem
  objective: "...",   // what the piece must achieve
  audience: "...",    // who it is for and where they see it
  concept: "...",     // the single idea behind the work
  direction: "...",   // tone and overall look
  approach: "...",    // hierarchy and adaptation across formats
  typography: "...",  // typeface and colour choices
  deliverables: ["...", "..."],
  outcome: "...",     // what was produced and where it stands; never invent results
}
```

The concept artwork lives in `src/components/Mockup.tsx`, one entry per artwork id, with its
caption in `artLabels` (`src/data/projects.ts`). A new project needs either new entries there
or real images (`image`, `images`).

Concept projects must stay labelled as concepts. A project whose `business` is anything
other than `"Personal project"` is shown as a fictional business. For real client work,
adjust the labels in `Work.tsx` and `src/app/work/[slug]/page.tsx`, and describe only
results that actually happened.

## Accessibility and motion

- Semantic landmarks, a skip link, labelled sections and visible focus styles.
- The mobile menu and lightbox trap focus, close on Escape and lock page scroll; the
  lightbox also responds to the arrow keys.
- Animations respect `prefers-reduced-motion` (Framer Motion `reducedMotion="user"`, image
  masks are skipped, CSS animation is disabled).
