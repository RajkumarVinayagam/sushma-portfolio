export type Category = "Branding" | "Print" | "Social Media" | "Content" | "Digital";

export const categories: ("All" | Category)[] = [
  "All",
  "Branding",
  "Print",
  "Social Media",
  "Content",
  "Digital",
];

/** Visual style of the CSS mockup shown when no image is supplied. */
export type MockupVariant =
  | "poster"
  | "catalogue"
  | "social"
  | "menu"
  | "banner"
  | "editorial"
  | "phone"
  | "card"
  | "web";

export type Palette = { bg: string; ink: string; accent: string };

export type Project = {
  slug: string;
  title: string;
  /** Fictional business the concept was designed for — always labelled as a concept. */
  business: string;
  summary: string;
  categories: Category[];
  /** Main mockup used on the work grid and at the top of the case study. */
  mockup: MockupVariant;
  /** Additional mockups shown in the "Design" part of the case study. */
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
  brief: string;
  idea: string;
  deliverables: string[];
};

export const projects: Project[] = [
  {
    slug: "local-shop-campaign",
    title: "Local Shop Campaign",
    business: "Local Bakery",
    summary: "Pamphlet · Poster · WhatsApp creative",
    categories: ["Print", "Social Media"],
    mockup: "poster",
    gallery: ["card", "phone"],
    palette: { bg: "#F3EDE3", ink: "#1E1B16", accent: "#B8451D" },
    brief:
      "A neighbourhood bakery wants to announce a weekend offer to people walking past — and to the customers already saved in its WhatsApp list.",
    idea:
      "One big, readable price. One warm colour. The same composition on paper and on the phone, so the shop looks organised and the message is impossible to miss.",
    deliverables: ["A5 pamphlet (front & back)", "A3 window poster", "WhatsApp status creative", "Price-tag set"],
  },
  {
    slug: "product-catalogue",
    title: "Product Catalogue",
    business: "Studio 27",
    summary: "12-page catalogue concept",
    categories: ["Print", "Branding"],
    mockup: "catalogue",
    gallery: ["editorial", "card"],
    palette: { bg: "#F7F8FA", ink: "#062B63", accent: "#3B9FEF" },
    brief:
      "A small home-goods maker needs a catalogue that can be printed for a stall and also sent as a light PDF on WhatsApp.",
    idea:
      "Treat it like a small magazine: a strict two-column grid, one colour per product family and short descriptions written in a single, consistent voice.",
    deliverables: ["Cover & contents", "Product grid spreads", "Price list", "Ordering page"],
  },
  {
    slug: "social-campaign",
    title: "Social Campaign",
    business: "Urban Boutique",
    summary: "Instagram post · Story · Product promotion",
    categories: ["Social Media", "Branding"],
    mockup: "social",
    gallery: ["phone", "banner"],
    palette: { bg: "#EAF4FF", ink: "#062B63", accent: "#3B9FEF" },
    brief:
      "A boutique posts every week but the feed looks messy. It needs a kit it can keep using without a designer on call.",
    idea:
      "A fixed logo position, one accent colour and generous space for product photos. Templates built to be edited in Canva, with caption formulas for launches, offers and restocks.",
    deliverables: ["Feed templates (4)", "Story templates (3)", "New-arrival announcement", "Caption starter pack"],
  },
  {
    slug: "festival-promotion",
    title: "Festival Promotion",
    business: "Urban Boutique",
    summary: "Poster · Shop banner · Social creatives",
    categories: ["Social Media", "Print"],
    mockup: "banner",
    gallery: ["poster", "phone"],
    palette: { bg: "#062B63", ink: "#FFFFFF", accent: "#F2C14E" },
    brief:
      "A festival sale that needs to feel celebratory on the street and in the feed — and clearly from the same shop.",
    idea:
      "Deep navy, one gold accent and a single confetti motif repeated everywhere. The banner is designed first, then adapted to square and vertical formats.",
    deliverables: ["Shop banner (6×3 ft)", "Offer poster", "Instagram post series", "WhatsApp broadcast creative"],
  },
  {
    slug: "cafe-launch",
    title: "Cafe Launch",
    business: "Neighbourhood Cafe",
    summary: "Menu · Offer poster · Social launch",
    categories: ["Print", "Social Media", "Content"],
    mockup: "menu",
    gallery: ["phone", "card"],
    palette: { bg: "#F4EFE6", ink: "#1E1B16", accent: "#2F6B4F" },
    brief:
      "A new cafe is opening and needs a menu people can read at a glance, plus a small launch set for the first two weeks.",
    idea:
      "Quietly elegant menu, louder promotion. Classic serif headings, a clear price column, and a combo offer designed as one reusable block.",
    deliverables: ["Two-page menu", "Table-top offer card", "Launch poster", "Instagram post & story"],
  },
  {
    slug: "creative-editorial",
    title: "Creative Editorial",
    business: "Personal project",
    summary: "Typography · Content design · Landing page",
    categories: ["Content", "Digital"],
    mockup: "editorial",
    gallery: ["web", "social"],
    palette: { bg: "#FFFFFF", ink: "#101318", accent: "#3B9FEF" },
    brief:
      "A short written piece about how words and layout depend on each other — designed, not just typed.",
    idea:
      "Type-led. Large serif headlines, a measured reading column, pull quotes and deliberate white space. Then the same piece adapted to a one-page website.",
    deliverables: ["1,200-word article", "Editorial layout", "Pull-quote social series", "One-page web version"],
  },
];
