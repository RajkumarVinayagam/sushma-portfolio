export type Level = "Comfortable with" | "Working knowledge" | "Developing";

export type SkillGroup = {
  title: string;
  skills: { name: string; level: Level }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Content",
    skills: [
      { name: "Creative Writing", level: "Comfortable with" },
      { name: "Content Writing", level: "Comfortable with" },
      { name: "Caption Writing", level: "Comfortable with" },
      { name: "Copywriting Fundamentals", level: "Working knowledge" },
      { name: "Storytelling", level: "Comfortable with" },
      { name: "Research & Information Gathering", level: "Comfortable with" },
      { name: "Editing & Proofreading", level: "Comfortable with" },
    ],
  },
  {
    title: "Design",
    skills: [
      { name: "Canva", level: "Comfortable with" },
      { name: "Poster Design", level: "Working knowledge" },
      { name: "Pamphlet Design", level: "Working knowledge" },
      { name: "Catalogue Design", level: "Developing" },
      { name: "Social Media Design", level: "Working knowledge" },
      { name: "Presentation Design", level: "Comfortable with" },
      { name: "Layout Design", level: "Working knowledge" },
      { name: "Typography Fundamentals", level: "Developing" },
      { name: "Visual Communication", level: "Working knowledge" },
    ],
  },
  {
    title: "Digital",
    skills: [
      { name: "Digital Content Management", level: "Comfortable with" },
      { name: "Social Media Content Creation", level: "Comfortable with" },
      { name: "Basic Website Development", level: "Developing" },
      { name: "Landing Page Concepts", level: "Developing" },
      { name: "Microsoft Word", level: "Comfortable with" },
      { name: "Digital Communication", level: "Comfortable with" },
    ],
  },
  {
    title: "Creative",
    skills: [
      { name: "Creative Thinking", level: "Comfortable with" },
      { name: "Concept Development", level: "Working knowledge" },
      { name: "Photography", level: "Working knowledge" },
      { name: "Visual Storytelling", level: "Working knowledge" },
      { name: "Audience-focused Communication", level: "Comfortable with" },
    ],
  },
  {
    title: "Professional",
    skills: [
      { name: "Communication", level: "Comfortable with" },
      { name: "Teamwork", level: "Comfortable with" },
      { name: "Collaboration", level: "Comfortable with" },
      { name: "Time Management", level: "Comfortable with" },
      { name: "Adaptability", level: "Comfortable with" },
      { name: "Problem Solving", level: "Comfortable with" },
    ],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Understand",
    text: "Understand the business, the audience and what the piece has to achieve.",
  },
  {
    number: "02",
    title: "Explore",
    text: "Research ideas, references and visual directions before committing to one.",
  },
  {
    number: "03",
    title: "Create",
    text: "Write the content and design the visual communication around it.",
  },
  {
    number: "04",
    title: "Refine",
    text: "Improve with feedback and prepare clean, ready-to-use final files.",
  },
];
