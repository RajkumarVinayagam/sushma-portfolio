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
    description: "Printed pieces that have a few seconds to be understood: in a window, on a counter or in the hand.",
    items: ["Posters", "Brochures", "Pamphlets", "Menus", "Catalogues", "Banners"],
  },
  {
    number: "02",
    title: "Social Media",
    accent: "Design",
    description: "Posts for a launch or an offer, and templates you can keep reusing so the feed looks like one shop from week to week.",
    items: ["Instagram creatives", "Promotional posts", "Stories", "Campaign creatives", "WhatsApp creatives"],
  },
  {
    number: "03",
    title: "Content &",
    accent: "Communication",
    description: "The words that go on the design: short, plain and written for the person reading, not the person selling.",
    items: ["Headlines and short copy", "Captions", "Menu and product descriptions", "Content development", "Creative writing"],
  },
  {
    number: "04",
    title: "Digital",
    accent: "Design",
    description: "Presentations and other pieces made for a screen, with one idea per slide and the same care for hierarchy as print.",
    items: ["Presentations", "Slide templates", "Digital flyers and invitations"],
  },
  {
    number: "05",
    title: "Business",
    accent: "Websites",
    description:
      "Simple websites for small businesses that answer three questions: who you are, what you offer and how to reach you. A few well-made pages, not a complex web app.",
    items: ["Business websites", "Landing pages", "Portfolio sites", "Website content and copy", "Updates to existing pages"],
  },
];

/** Extra detail for the website service, shown as a panel under the service list. */
export const websiteService = {
  intro:
    "Many small shops are found on a phone before they are found on the street. A simple website gives people one place to see what you offer, when you are open and how to reach you.",
  includes: [
    "A home page that says what you do in one line",
    "Pages for your products, services or menu",
    "Contact details, a map and a WhatsApp button",
    "Layouts made for phones first",
    "The words written for you",
    "Page titles and descriptions for search results",
  ],
  steps: [
    { title: "You tell me about the business", text: "What you sell, who comes to you and the questions people ask most." },
    { title: "I write and design the pages", text: "You see a draft, and we change what is not right." },
    { title: "It goes online", text: "Published at a web address you own. I can update it when something changes." },
  ],
  note: "I keep to small sites of a few pages. Online payments, booking systems and apps are outside what I offer for now.",
};
