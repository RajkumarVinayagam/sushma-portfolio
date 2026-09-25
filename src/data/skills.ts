export type Level = "Comfortable" | "Working knowledge" | "Developing";

export type SkillGroup = {
  title: string;
  note: string;
  skills: { name: string; level: Level }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Content",
    note: "Where I started",
    skills: [
      { name: "Creative Writing", level: "Comfortable" },
      { name: "Copywriting Fundamentals", level: "Working knowledge" },
      { name: "Caption Writing", level: "Comfortable" },
      { name: "Storytelling", level: "Comfortable" },
      { name: "Research", level: "Comfortable" },
      { name: "Editing", level: "Comfortable" },
    ],
  },
  {
    title: "Design",
    note: "Mostly in Canva",
    skills: [
      { name: "Canva", level: "Comfortable" },
      { name: "Poster Design", level: "Working knowledge" },
      { name: "Pamphlet Design", level: "Working knowledge" },
      { name: "Catalogue Design", level: "Developing" },
      { name: "Social Media Design", level: "Working knowledge" },
      { name: "Typography", level: "Developing" },
      { name: "Layout Design", level: "Working knowledge" },
    ],
  },
  {
    title: "Digital",
    note: "Learning by building",
    skills: [
      { name: "Digital Content", level: "Comfortable" },
      { name: "Presentations", level: "Comfortable" },
      { name: "Basic Websites", level: "Developing" },
      { name: "Landing Pages", level: "Developing" },
      { name: "Digital Communication", level: "Comfortable" },
    ],
  },
  {
    title: "Creative",
    note: "How I see things",
    skills: [
      { name: "Photography", level: "Working knowledge" },
      { name: "Visual Storytelling", level: "Working knowledge" },
      { name: "Concept Development", level: "Working knowledge" },
      { name: "Creative Thinking", level: "Comfortable" },
    ],
  },
];

export const processStages = [
  {
    word: "Idea",
    text: "What does the business need people to know, feel or do?",
  },
  {
    word: "Words",
    text: "Write the message first — headline, offer, the one line that matters.",
  },
  {
    word: "Visual",
    text: "Find the direction: references, colour, type, the mood of the piece.",
  },
  {
    word: "Design",
    text: "Build the layout around the words so nothing competes with the message.",
  },
  {
    word: "Delivery",
    text: "Refine with feedback and hand over clean, ready-to-print or ready-to-post files.",
  },
];
