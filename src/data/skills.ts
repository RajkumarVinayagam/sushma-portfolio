export type SkillGroup = {
  title: string;
  /** Not shown at present; kept as a short description of the group. */
  note: string;
  skills: string[];
};

/** Plain grouped labels. No percentages or levels: nothing here is claimed as expert-level. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Creative",
    note: "How I see",
    skills: ["Visual storytelling", "Typography", "Layout design", "Photography", "Creative exploration"],
  },
  {
    title: "Communication",
    note: "Where I started",
    skills: ["Creative writing", "Content writing", "Editing", "Research", "Storytelling"],
  },
  {
    title: "Digital",
    note: "What I work in",
    skills: ["Canva", "Social media design", "Presentation design", "Website development (simple sites)"],
  },
];

export const processSteps = [
  {
    title: "Discover",
    summary: "Understanding the brief and audience.",
    text: "What should someone know, feel or do after seeing this, and who are they? I write the answer down before anything else.",
  },
  {
    title: "Explore",
    summary: "Researching references and creative possibilities.",
    text: "I collect references, look at how similar messages are usually handled, and note what could be done differently.",
  },
  {
    title: "Conceptualise",
    summary: "Developing the message and visual direction.",
    text: "The headline and essential details are written first. Type, colour and composition are then chosen to support them.",
  },
  {
    title: "Create",
    summary: "Translating ideas into visual and written communication.",
    text: "The layout is built around the words. Hierarchy comes first and decoration comes last.",
  },
  {
    title: "Refine",
    summary: "Improving and presenting the final work.",
    text: "I check legibility at real size, apply feedback and prepare files that are ready to print or post.",
  },
];
