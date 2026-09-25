import type { MockupVariant } from "./projects";

export type Service = {
  number: string;
  title: string;
  description: string;
  items: string[];
  /** Mockup shown in the preview panel when the row is hovered/focused. */
  preview: MockupVariant;
  business: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Print",
    description: "Things people hold, pin up and hand out — designed to be read in seconds.",
    items: ["Pamphlets", "Flyers", "Posters", "Catalogues", "Menus", "Banners"],
    preview: "poster",
    business: "Local Bakery",
  },
  {
    number: "02",
    title: "Social",
    description: "Creatives that fit the feed, stop the scroll and stay on-brand week after week.",
    items: ["Instagram", "Stories", "WhatsApp", "Promotions", "Campaign creatives"],
    preview: "phone",
    business: "Urban Boutique",
  },
  {
    number: "03",
    title: "Content",
    description: "Words that explain, persuade and sound like the person behind the business.",
    items: ["Captions", "Copy", "Product descriptions", "Creative writing"],
    preview: "editorial",
    business: "Studio 27",
  },
  {
    number: "04",
    title: "Digital",
    description: "Simple digital materials that look considered — from a deck to a one-page site.",
    items: ["Presentations", "Landing pages", "Digital communication"],
    preview: "web",
    business: "Neighbourhood Cafe",
  },
];

export type BusinessExample = {
  business: string;
  kind: string;
  needs: string[];
  preview: MockupVariant;
  palette: { bg: string; ink: string; accent: string };
};

export const businessExamples: BusinessExample[] = [
  {
    business: "Local Bakery",
    kind: "Home-grown food business",
    needs: ["Menu", "Offer poster", "Instagram post", "WhatsApp creative"],
    preview: "menu",
    palette: { bg: "#F3EDE3", ink: "#1E1B16", accent: "#B8451D" },
  },
  {
    business: "Urban Boutique",
    kind: "Small clothing store",
    needs: ["Product catalogue", "Festival banner", "Instagram campaign"],
    preview: "catalogue",
    palette: { bg: "#EEF1F5", ink: "#062B63", accent: "#3B9FEF" },
  },
  {
    business: "Neighbourhood Cafe",
    kind: "New cafe opening soon",
    needs: ["Menu", "Promotional poster", "Social media launch"],
    preview: "phone",
    palette: { bg: "#062B63", ink: "#FFFFFF", accent: "#9FD0FA" },
  },
];
