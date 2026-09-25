"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { mailtoLink, site, whatsappLink } from "@/data/site";
import { fadeUp, viewportOnce } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

const things = ["A pamphlet.", "A catalogue.", "A campaign.", "A new product.", "A better Instagram presence."];

export default function Contact() {
  return (
    <section id="contact" className="bg-navy py-28 text-white sm:py-40" aria-labelledby="contact-heading">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="label text-sky">
            Start a project
          </motion.p>
          <motion.h2
            id="contact-heading"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="display mt-6 text-[clamp(2.6rem,7vw,6.5rem)] font-medium"
          >
            Have something that needs to be <span className="italic text-sky">seen?</span>
          </motion.h2>

          <ul className="mt-12 border-t border-white/15">
            {things.map((t, i) => (
              <motion.li
                key={t}
                variants={fadeUp}
                custom={i + 2}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="display border-b border-white/15 py-3 text-[clamp(1.4rem,3vw,2.4rem)] text-white/85"
              >
                {t}
              </motion.li>
            ))}
          </ul>
          <motion.p variants={fadeUp} custom={7} initial="hidden" whileInView="visible" viewport={viewportOnce} className="display mt-8 text-2xl text-sky sm:text-3xl">
            Let&apos;s make it happen.
          </motion.p>
        </div>

        <motion.div variants={fadeUp} custom={3} initial="hidden" whileInView="visible" viewport={viewportOnce} className="flex flex-col justify-end gap-8 lg:col-span-5">
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <MagneticButton>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-light w-full">
                <MessageCircle size={16} aria-hidden /> Start a project <ArrowUpRight size={14} aria-hidden />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href={mailtoLink} className="btn w-full border border-white/30 text-white hover:bg-white hover:text-navy">
                <Mail size={16} aria-hidden /> Email me
              </a>
            </MagneticButton>
          </div>

          <address className="not-italic">
            <dl className="divide-y divide-white/15 border-y border-white/15 text-sm">
              <div className="grid grid-cols-[6rem_1fr] gap-4 py-3">
                <dt className="text-white/50">WhatsApp</dt>
                <dd>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="link-underline">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-4 py-3">
                <dt className="text-white/50">Email</dt>
                <dd>
                  <a href={mailtoLink} className="link-underline break-all">
                    {site.email}
                  </a>
                </dd>
              </div>
              {site.instagram && (
                <div className="grid grid-cols-[6rem_1fr] gap-4 py-3">
                  <dt className="text-white/50">Instagram</dt>
                  <dd>
                    <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-underline">
                      {site.instagram.replace(/^https?:\/\/(www\.)?/, "")}
                    </a>
                  </dd>
                </div>
              )}
              <div className="grid grid-cols-[6rem_1fr] gap-4 py-3">
                <dt className="text-white/50">Based in</dt>
                <dd>{site.location}</dd>
              </div>
            </dl>
          </address>
          <p className="text-xs text-white/50">
            Usually replies within a day. Student rates for small businesses and creators.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
