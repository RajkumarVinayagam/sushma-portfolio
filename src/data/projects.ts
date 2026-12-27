export type Category = "Branding" | "Print" | "Social Media" | "Content" | "Digital";

export const categories: ("All" | Category)[] = [
  "All",
  "Branding",
  "Print",
  "Social Media",
  "Content",
  "Digital",
];


/**
 * Concept artwork drawn in code (see components/Mockup.tsx). Each id is one designed piece.
 * Real exported artwork can replace any of them: see `image` and `images` below.
 */
export type MockupVariant =
  | "bakery-poster"
  | "bakery-pamphlet"
  | "bakery-status"
  | "bakery-tags"
  | "boutique-feed"
  | "boutique-restock"
  | "boutique-templates"
  | "cafe-menu"
  | "cafe-post"
  | "cafe-card"
  | "cafe-poster"
  | "essay-page"
  | "essay-web"
  | "essay-quotes";

/** Caption shown under each piece in the case study. */
export const artLabels: Record<MockupVariant, string> = {
  "bakery-poster": "A3 window poster",
  "bakery-pamphlet": "A5 pamphlet, front and back",
  "bakery-status": "WhatsApp status creative",
  "bakery-tags": "Price-tag set",
  "boutique-feed": "Feed post and story templates",
  "boutique-restock": "Restock post with its caption formula",
  "boutique-templates": "Four feed post templates",
  "cafe-menu": "Two-page menu (page one)",
  "cafe-post": "Instagram launch post and story",
  "cafe-card": "Table-top offer card",
  "cafe-poster": "Launch poster",
  "essay-page": "Editorial page layout",
  "essay-web": "One-page web version",
  "essay-quotes": "Pull-quote social series",
};

export type Palette = { bg: string; ink: string; accent: string };

export type Project = {
  slug: string;
  title: string;
  /** Fictional business the concept was designed for — always labelled as a concept. */
  business: string;
  /** One-line list of formats, shown on the work grid. */
  summary: string;
  categories: Category[];
  /** Main mockup used on the work grid and at the top of the case study. */
  mockup: MockupVariant;
  /** Additional mockups shown in the gallery of the case study. */
  gallery: MockupVariant[];
  palette: Palette;
  /**
   * Optional real artwork. Drop files in /public/work and set e.g. "/work/bakery-poster.jpg".
   * When set, the image replaces the main CSS mockup on the card and in the case study.
   */
  image?: string;
  imageAlt?: string;
  /** Extra real images for the case-study gallery (replace the CSS gallery when present). */
  images?: { src: string; alt: string }[];

  // Case study — keep each field to a few sentences.
  overview: string;
  brief: string;
  objective: string;
  audience: string;
  /** The single idea behind the work. */
  concept: string;
  direction: string;
  approach: string;
  /** Typeface and colour choices, described in a sentence or two. */
  typography: string;
  deliverables: string[];
  /** Honest description of where the concept stands. Never invent results. */
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "local-shop-campaign",
    title: "Weekend Offer Campaign",
    business: "Local Bakery",
    summary: "Poster · Pamphlet · WhatsApp status · Price tags",
    categories: ["Print", "Social Media"],
    mockup: "bakery-poster",
    gallery: ["bakery-pamphlet", "bakery-status", "bakery-tags"],
    palette: { bg: "#F3EDE3", ink: "#1E1B16", accent: "#B8451D" },
    overview:
      "One weekend offer for a fictional neighbourhood bakery, designed for the shop window and for WhatsApp.",
    brief:
      "The bakery has regular customers and steady foot traffic, but its offers are announced on a handwritten board that few people notice. The task was to communicate one weekend offer clearly, both on the street and on WhatsApp.",
    objective:
      "Make the offer understandable in a few seconds from the pavement, and recognisable as the same offer when it arrives on a phone.",
    audience:
      "People who live or work within walking distance: passers-by, and existing customers on the shop's WhatsApp broadcast list.",
    concept:
      "One offer, said once. The poster is treated as a single sentence (what, how much, until when) and every other piece repeats that sentence in a smaller space.",
    direction:
      "Warm and plain-spoken. Cream paper, dark brown text and a single terracotta accent, so the bakery reads as local and handmade rather than as a chain.",
    approach:
      "The hierarchy follows the order in which a passer-by asks questions: what is it, how much, until when. The price is the largest element, the days sit in a contrasting tag, and body copy is limited to two lines. A serif headline carries the warmth; a sans-serif handles prices and dates for legibility. The WhatsApp creative reuses the poster's composition in a vertical crop with the same type scale.",
    typography:
      "A serif display face for the offer, chosen for warmth, paired with a plain sans-serif for prices and dates. Three colours only: cream, dark brown and a terracotta accent reserved for the price.",
    deliverables: ["A3 window poster", "A5 pamphlet (front and back)", "WhatsApp status creative", "Price-tag set"],
    outcome:
      "A coordinated four-piece set built from one layout system. As a concept it has not been used by a real shop; the next step would be to test legibility in an actual window and adjust sizes.",
  },
  {
    slug: "social-campaign",
    title: "Instagram Template Kit",
    business: "Urban Boutique",
    summary: "Feed posts · Stories · Caption formulas",
    categories: ["Social Media", "Branding"],
    mockup: "boutique-feed",
    gallery: ["boutique-restock", "boutique-templates"],
    palette: { bg: "#F1E6DF", ink: "#33272A", accent: "#B2645A" },
    overview:
      "A reusable set of Instagram templates and caption formulas for a fictional small clothing store.",
    brief:
      "The boutique posts every week, but each post is made from scratch and the feed looks inconsistent. The owner has no designer and limited time. The task was to create a kit the owner can keep using alone.",
    objective:
      "Make every post recognisably from the same shop, and reduce the time needed to make one.",
    audience:
      "Existing followers and local shoppers browsing on their phones, usually for a few seconds per post.",
    concept:
      "Rules instead of one-off designs. Three fixed decisions (margin, type scale and accent colour) make every post look related, whoever makes it.",
    direction:
      "Minimal and airy, with the product as the focus. A fixed position for the shop name, one accent colour, and clear space reserved for photography.",
    approach:
      "The kit sets three rules that every post follows: a shared margin, a two-level type scale and a single accent colour. Templates are built to be edited in Canva, with photo frames that can be swapped in one step. Captions follow three short formulas for new arrivals, offers and restocks, each ending with a clear action such as visiting or messaging the shop.",
    typography:
      "One serif for titles and one sans-serif for labels, each in two sizes only. A soft blush background with a single rose accent, leaving the photographs to carry the colour.",
    deliverables: ["Feed post templates (4)", "Story templates (3)", "New-arrival announcement", "Caption formulas (3)"],
    outcome:
      "A template kit and three rules that a shop owner could apply without design training. It is a concept and has not been tested on a live account.",
  },
  {
    slug: "cafe-launch",
    title: "Cafe Launch Set",
    business: "Neighbourhood Cafe",
    summary: "Menu · Offer card · Launch poster · Social posts",
    categories: ["Print", "Social Media", "Content"],
    mockup: "cafe-menu",
    gallery: ["cafe-post", "cafe-card", "cafe-poster"],
    palette: { bg: "#F4EFE6", ink: "#1E1B16", accent: "#2F6B4F" },
    overview:
      "A menu and a small launch set for a fictional cafe preparing to open.",
    brief:
      "A new cafe needs a menu that customers can read quickly at the counter, and a way to tell the neighbourhood it has opened. The task covered the menu, an opening offer and the first social posts.",
    objective:
      "Help a first-time customer choose and order without asking for help, and give the opening one clear offer to talk about.",
    audience:
      "Nearby residents, students and office workers visiting for the first time.",
    concept:
      "A quiet menu and a louder offer. The menu stays calm so it can be read at the counter; the opening combo is the only element allowed to raise its voice.",
    direction:
      "Calm and unhurried, like a cafe you would sit in. Warm neutral paper, classic serif headings and a single green that appears only where the offer is.",
    approach:
      "Menu items are grouped into short sections with names and descriptions edited for length. Prices sit in a single aligned column so they can be scanned. The opening combo is designed as one reusable block that appears on the table card, the poster and the Instagram post, with the same wording each time.",
    typography:
      "Classic serif headings with an italic for the menu title, and a sans-serif for descriptions and prices. Warm paper, near-black text and a green accent kept for the offer.",
    deliverables: ["Two-page menu", "Table-top offer card", "Launch poster", "Instagram post and story"],
    outcome:
      "A menu structure and a launch offer that share one visual language. Item names and prices are placeholders written for the concept, and it has not been used by a real cafe.",
  },
  {
    slug: "creative-editorial",
    title: "Editorial Layout Study",
    business: "Personal project",
    summary: "Typography · Content design · One-page site",
    categories: ["Content", "Digital"],
    mockup: "essay-page",
    gallery: ["essay-web", "essay-quotes"],
    palette: { bg: "#FBFAF7", ink: "#22211F", accent: "#A76D55" },
    overview:
      "A personal study in which a short written piece is designed as an editorial page and then adapted for the web.",
    brief:
      "Most of my writing is submitted as plain documents. I wanted to see how the same text reads once type, spacing and layout are chosen deliberately.",
    objective:
      "Practise typographic hierarchy using text alone, and understand what changes when a page layout moves to a screen.",
    audience:
      "General readers, and anyone who wants to see how I handle text.",
    concept:
      "Let the type do the work. With no images to lean on, hierarchy, spacing and pull quotes have to carry the reader through the text.",
    direction:
      "Type-led, with no imagery. Large serif headlines, a measured reading column, pull quotes and deliberate white space.",
    approach:
      "The text is edited first, then set on a simple grid with a limited type scale: headline, sub-heading, body and quote. Pull quotes mark the points where a reader might pause. The web version keeps the same hierarchy in a single column so that it works on a phone.",
    typography:
      "A single serif family in four sizes (headline, sub-heading, body and quote) on off-white, with one terracotta accent for rules and quotes.",
    deliverables: ["Short essay", "Editorial page layout", "Pull-quote social series", "One-page web version"],
    outcome:
      "An exercise in typography and structure, and the project where I practise moving a page layout to the web. It is ongoing personal work.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** "Local Bakery" is a fictional business; "Personal project" is not a business at all. */
export const isFictional = (p: Project) => p.business !== "Personal project";
