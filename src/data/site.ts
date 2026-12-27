/**
 * Central place for contact details, links and identity copy.
 * Edit this file to change contact information anywhere on the site.
 */
export const site = {
  name: "Sushma",
  role: "Creative Communication & Visual Storytelling",
  eyebrow: "Creative Communication · Visual Storytelling",
  intro:
    "I'm Sushma, an emerging creative professional in Pondicherry. I write and design posters, social media posts, menus and simple websites that help a small business say one thing clearly.",
  description:
    "Portfolio of Sushma, an emerging creative professional in Pondicherry. Writing, print and social media design, and simple websites for small businesses.",
  location: "Pondicherry, India",
  university: "Pondicherry University",
  degree: "BA.B.Ed English",
  graduation: "2028",
  languages: ["English", "Tamil", "French"],
  interests: ["Reading", "Photography", "Content creation", "Social media", "Digital communication"],

  // Contact — the WhatsApp number must be in international format without "+" or spaces.
  phoneDisplay: "+91 80720 87740",
  whatsappNumber: "918072087740",
  whatsappMessage:
    "Hi Sushma, I saw your portfolio and would like to talk about a design, content or website project.",
  email: "sushmavenmathi@gmail.com",

  // Optional. Leave empty to hide; nothing is shown until a genuine URL or file is added.
  instagram: "" as string, // e.g. "https://instagram.com/yourhandle"
  portrait: "" as string, // e.g. "/portrait.jpg" (place the file in /public)
  resumeUrl: "" as string, // e.g. "/resume/Sushma-Resume.pdf" (place the file in /public/resume)

  // Used for canonical URLs / OpenGraph.
  url: "https://sushma-portfolio-one.vercel.app",
} as const;

export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export const mailtoLink = `mailto:${site.email}?subject=${encodeURIComponent(
  "Enquiry from your portfolio",
)}`;

export const telLink = `tel:+${site.whatsappNumber}`;

/** `id` is the section observed for the active-link indicator on the home page. */
export const navLinks = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;
