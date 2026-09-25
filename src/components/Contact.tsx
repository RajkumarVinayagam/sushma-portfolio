"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import { mailtoLink, site, whatsappLink } from "@/data/site";
import { fadeUp, viewportOnce } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-28 text-white sm:py-40" aria-labelledby="contact-heading">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/25 blur-3xl" />
        <div className="absolute bottom-[-6rem] right-[-6rem] h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
      </div>

      <div className="container-x relative text-center">
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="eyebrow justify-center text-sky before:bg-sky">
          Let&apos;s work together
        </motion.p>
        <motion.h2
          id="contact-heading"
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="display mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,6.5vw,5.5rem)] font-medium"
        >
          Have something you want people to <span className="italic text-sky">notice?</span>
        </motion.h2>
        <motion.p
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
        >
          Let&apos;s turn your idea, product or business into something people can see, understand and
          remember.
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn bg-white text-navy hover:bg-sky">
              <MessageCircle size={16} aria-hidden /> WhatsApp Me
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href={mailtoLink} className="btn border border-white/30 text-white hover:bg-white hover:text-navy">
              <Mail size={16} aria-hidden /> Email Me
            </a>
          </MagneticButton>
          {site.instagram && (
            <MagneticButton>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn border border-white/30 text-white hover:bg-white hover:text-navy">
                <InstagramIcon /> Instagram
              </a>
            </MagneticButton>
          )}
        </motion.div>

        <motion.address
          variants={fadeUp}
          custom={4}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 flex flex-col items-center gap-2 text-sm not-italic text-white/60 sm:flex-row sm:justify-center sm:gap-8"
        >
          <a href={`tel:+${site.whatsappNumber}`} className="hover:text-white">
            {site.phoneDisplay}
          </a>
          <a href={mailtoLink} className="hover:text-white">
            {site.email}
          </a>
          <span>{site.location}</span>
        </motion.address>
      </div>
    </section>
  );
}

// lucide-react no longer ships brand icons, so this one is inline.
function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
