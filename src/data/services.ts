import type { LucideIcon } from "lucide-react";
import { Printer, Smartphone, PenLine, MonitorSmartphone } from "lucide-react";

export type Service = {
  number: string;
  title: string;
  blurb: string;
  items: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Print & Promotional Design",
    blurb: "Things people hold, pin up and hand out.",
    items: [
      "Pamphlets",
      "Flyers",
      "Posters",
      "Shop banners",
      "Brochures",
      "Product catalogues",
      "Menus",
      "Visiting cards",
    ],
    icon: Printer,
  },
  {
    number: "02",
    title: "Social Media Design",
    blurb: "Creatives that stop the scroll and fit the feed.",
    items: [
      "Instagram posts",
      "Story creatives",
      "Promotional posts",
      "WhatsApp creatives",
      "Product announcements",
      "Festival & event creatives",
    ],
    icon: Smartphone,
  },
  {
    number: "03",
    title: "Content & Copy",
    blurb: "Words that explain, persuade and sound like you.",
    items: [
      "Caption writing",
      "Creative writing",
      "Promotional copy",
      "Product descriptions",
      "Social media content ideas",
      "Basic content strategy",
    ],
    icon: PenLine,
  },
  {
    number: "04",
    title: "Digital",
    blurb: "Simple digital materials that look considered.",
    items: [
      "Presentation design",
      "Canva design",
      "Simple landing pages",
      "Basic website development",
      "Digital communication materials",
    ],
    icon: MonitorSmartphone,
  },
];

export type BusinessExample = {
  business: string;
  deliverables: string[];
  tone: "warm" | "cool" | "dark";
};

export const businessExamples: BusinessExample[] = [
  {
    business: "A local bakery",
    deliverables: ["Menu", "Instagram post", "Offer poster", "Product catalogue"],
    tone: "warm",
  },
  {
    business: "A clothing shop",
    deliverables: ["Festival promotion", "Product catalogue", "WhatsApp creative", "Shop banner"],
    tone: "dark",
  },
  {
    business: "A neighbourhood cafe",
    deliverables: ["Menu", "Offer poster", "Instagram campaign"],
    tone: "cool",
  },
];
