export type Service = {
  number: string;
  title: string;
  /** Second word group, set in italic for typographic contrast. */
  accent: string;
  description: string;
  items: string[];
};

export const services: Service[] = [
  {
    number: "01",
    title: "Graphic &",
    accent: "Print Design",
    description: "Printed pieces that are read quickly: in a window, on a counter or in the hand.",
    items: ["Posters", "Brochures", "Pamphlets", "Menus", "Catalogues", "Banners"],
  },
  {
    number: "02",
    title: "Social Media",
    accent: "Design",
    description: "Posts and templates that keep a feed consistent from one week to the next.",
    items: ["Instagram creatives", "Promotional posts", "Stories", "Campaign creatives", "WhatsApp creatives"],
  },
  {
    number: "03",
    title: "Content &",
    accent: "Communication",
    description: "The words behind the design, written for the people who will read them.",
    items: ["Creative writing", "Caption writing", "Content development", "Copywriting fundamentals", "Brand communication"],
  },
  {
    number: "04",
    title: "Digital",
    accent: "Design",
    description: "Presentations and simple pages. My website work is at a basic level and still developing.",
    items: ["Presentations", "Digital content", "Basic landing pages", "Visual communication"],
  },
];
