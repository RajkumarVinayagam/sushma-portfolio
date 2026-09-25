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
export type MockupVariant = "poster" | "catalogue" | "social" | "menu" | "banner" | "editorial";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  categories: Category[];
  mockup: MockupVariant;
  /** Palette for the CSS mockup. */
  palette: { bg: string; ink: string; accent: string };
  /**
   * Optional real artwork. Drop files in /public/work and set e.g. "/work/bakery-poster.jpg".
   * When set, the image replaces the CSS mockup on the card and in the detail view.
   */
  image?: string;
  imageAlt?: string;
  objective: string;
  direction: string;
  deliverables: string[];
  process: string[];
  concept: string;
};

export const projects: Project[] = [
  {
    slug: "local-shop-campaign",
    title: "Local Shop Campaign",
    summary: "Pamphlet + promotional poster + WhatsApp creative",
    categories: ["Print", "Social Media"],
    mockup: "poster",
    palette: { bg: "#FFF3E8", ink: "#3B1F0E", accent: "#FF6B4A" },
    objective:
      "Create a small, coordinated promotional set for a fictional neighbourhood general store announcing a weekend offer.",
    direction:
      "Warm, friendly and unmistakably local. Big, readable prices, one bold accent colour and hand-drawn feel accents so the shop feels approachable rather than corporate.",
    deliverables: [
      "A5 pamphlet (front & back)",
      "A3 promotional poster",
      "WhatsApp status creative",
      "Shop-front price tag set",
    ],
    process: [
      "Listed what a passer-by needs to know in three seconds: what, how much, until when.",
      "Sketched three poster layouts; chose the one with the strongest price hierarchy.",
      "Built the pamphlet grid and reused the same type scale on the WhatsApp creative.",
      "Checked legibility at pamphlet size and on a phone screen.",
    ],
    concept:
      "One bold offer, repeated consistently across paper and phone — so the shop feels organised and the message is impossible to miss.",
  },
  {
    slug: "product-catalogue",
    title: "Product Catalogue",
    summary: "Multi-page catalogue concept",
    categories: ["Print", "Branding"],
    mockup: "catalogue",
    palette: { bg: "#F6F5F1", ink: "#0B1F3F", accent: "#2F7BFF" },
    objective:
      "Design a clean 12-page catalogue concept for a fictional home-goods maker that can be printed or shared as a PDF on WhatsApp.",
    direction:
      "Editorial and calm. Generous whitespace, a strict two-column grid, product codes and prices set in a compact type scale, and one section colour per product family.",
    deliverables: [
      "Cover & contents spread",
      "Product grid spreads",
      "Price list page",
      "Contact & ordering page",
    ],
    process: [
      "Grouped products into families and defined what each entry must show.",
      "Built a master grid so pages could be added without redesigning.",
      "Wrote short product descriptions with a consistent tone.",
      "Exported a light PDF version sized for sharing on phones.",
    ],
    concept:
      "A catalogue that looks like a small magazine — easy to browse, easy to update, and comfortable to send to customers.",
  },
  {
    slug: "festival-campaign",
    title: "Festival Campaign",
    summary: "Social media + promotional banner",
    categories: ["Social Media", "Print"],
    mockup: "banner",
    palette: { bg: "#0B1F3F", ink: "#FFFFFF", accent: "#FFC857" },
    objective:
      "Create a festive campaign kit for a fictional clothing store — bright, celebratory and consistent across the shop front and Instagram.",
    direction:
      "Deep navy with a gold accent and confetti motifs. Large display typography for the offer, with a compact system for dates and terms.",
    deliverables: [
      "Shop banner (6×3 ft)",
      "Instagram post series (3)",
      "Instagram story set",
      "WhatsApp broadcast creative",
    ],
    process: [
      "Defined the campaign message and the one visual motif to repeat everywhere.",
      "Designed the banner first, then adapted the same composition to square and vertical formats.",
      "Wrote captions with a clear call to action and store timing.",
      "Prepared print-ready and web-ready exports.",
    ],
    concept:
      "A single celebratory motif carried from the street to the feed, so the store feels like one brand wherever it is seen.",
  },
  {
    slug: "restaurant-promotion",
    title: "Restaurant Promotion",
    summary: "Menu + Instagram + offer poster",
    categories: ["Print", "Social Media", "Content"],
    mockup: "menu",
    palette: { bg: "#F4EFE6", ink: "#1E1B16", accent: "#B8451D" },
    objective:
      "Design a menu and launch promotion set for a fictional family restaurant introducing a new lunch combo.",
    direction:
      "Warm neutrals, classic serif headings and a clearly structured menu that is readable at a glance. The promotion borrows the same type but turns up the colour.",
    deliverables: ["Two-page menu", "Table-top offer card", "Instagram post & story", "Offer poster"],
    process: [
      "Organised the menu into sections and simplified item names and descriptions.",
      "Set a clear price column so nothing needs to be searched for.",
      "Designed the combo offer as a reusable visual block.",
      "Wrote short, appetising copy for the social creatives.",
    ],
    concept:
      "A menu that is quietly elegant and a promotion that is loud where it needs to be — both clearly from the same kitchen.",
  },
  {
    slug: "fashion-social-kit",
    title: "Fashion Social Kit",
    summary: "Instagram post + story + product promotion",
    categories: ["Social Media", "Branding"],
    mockup: "social",
    palette: { bg: "#E9EEF9", ink: "#0B1F3F", accent: "#2F7BFF" },
    objective:
      "Build a reusable Instagram template kit for a fictional small boutique so every post feels consistent without a designer on call.",
    direction:
      "Minimal, airy layouts with a fixed logo position, one accent colour and clear space for product photography. Designed to be edited in Canva.",
    deliverables: [
      "Feed post templates (4)",
      "Story templates (3)",
      "New-arrival announcement",
      "Caption starter pack",
    ],
    process: [
      "Studied how small boutiques post and what makes feeds look messy.",
      "Fixed a grid, type scale and colour rule that any post must follow.",
      "Built editable templates with placeholder photo frames.",
      "Wrote caption formulas for launches, offers and restocks.",
    ],
    concept:
      "A kit, not a one-off — so the shop can keep posting on-brand long after the project ends.",
  },
  {
    slug: "creative-editorial",
    title: "Creative Editorial",
    summary: "Typography + content design",
    categories: ["Content", "Digital"],
    mockup: "editorial",
    palette: { bg: "#FFFFFF", ink: "#0B1F3F", accent: "#FF6B4A" },
    objective:
      "Write and design a short editorial piece that explores how words and layout work together — a personal project in content design.",
    direction:
      "Type-led. Large serif headlines, a measured body column, pull quotes and deliberate white space. No imagery, just rhythm.",
    deliverables: [
      "1,200-word article",
      "Designed editorial layout",
      "Pull-quote social series",
      "Simple landing page version",
    ],
    process: [
      "Drafted and edited the article for clarity and pace.",
      "Mapped the reading rhythm — where the eye should rest.",
      "Set the layout with a strict baseline grid.",
      "Adapted the piece into a simple single-page web layout.",
    ],
    concept:
      "Proof that content and design are the same job: the writing decides the layout, and the layout makes the writing land.",
  },
];
