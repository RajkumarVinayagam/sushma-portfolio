/**
 * Central place for contact details, links and identity copy.
 * Edit this file to change contact information anywhere on the site.
 */
export const site = {
  name: "Sushma",
  role: "Creative Communication & Digital Content Designer",
  tagline: "I turn ideas, products and small businesses into content people notice.",
  description:
    "Content, design and digital communication for small businesses, creators and brands.",
  location: "Pondicherry, India",
  university: "Pondicherry University",
  degree: "BA.B.Ed English",
  graduation: "2028",
  languages: ["English", "Tamil", "French"],

  // Contact — the WhatsApp number must be in international format without "+" or spaces.
  phoneDisplay: "+91 80720 87740",
  whatsappNumber: "918072087740",
  whatsappMessage:
    "Hi Sushma, I found your portfolio and would like to discuss a design/content project.",
  email: "sushmavenmathi@gmail.com",
  instagram: "", // e.g. "https://instagram.com/yourhandle" — leave empty to hide the Instagram button.

  // Put the PDF at public/resume/Sushma-Resume.pdf (or change this path).
  resumeUrl: "/resume/Sushma-Resume.pdf",

  // Used for canonical URLs / OpenGraph. Update after deploying.
  url: "https://sushma-portfolio-one.vercel.app",
} as const;

export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export const mailtoLink = `mailto:${site.email}?subject=${encodeURIComponent(
  "Project enquiry from your portfolio",
)}`;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
