"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { whatsappLink } from "@/data/site";
import { fadeUp, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="services" className="bg-white py-24 sm:py-32" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title={
              <span id="services-heading">
                What I can <span className="italic text-blue">create</span>
              </span>
            }
            intro="Practical, good-looking communication materials — from the shop front to the phone screen. Hover a service to see what it includes."
          />
          <motion.a
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline shrink-0"
          >
            Ask about a project <ArrowUpRight size={16} />
          </motion.a>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.li
                key={s.number}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="group relative bg-white p-8 transition-colors duration-500 hover:bg-navy sm:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="display text-4xl text-blue/70 transition-colors group-hover:text-sky">
                    {s.number}
                  </span>
                  <motion.span
                    className="grid h-12 w-12 place-items-center rounded-full border border-navy/10 text-navy transition-colors duration-500 group-hover:border-white/20 group-hover:text-white"
                    whileHover={{ rotate: 12, scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                  >
                    <Icon size={20} strokeWidth={1.6} aria-hidden />
                  </motion.span>
                </div>
                <h3 className="display mt-10 text-3xl font-medium text-navy transition-colors duration-500 group-hover:text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted transition-colors duration-500 group-hover:text-white/60">
                  {s.blurb}
                </p>

                {/* Deliverables reveal on hover / focus; always visible on touch (no hover) */}
                <ul className="mt-6 flex flex-wrap gap-2 [@media(hover:hover)]:max-h-0 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:transition-all [@media(hover:hover)]:duration-500 [@media(hover:hover)]:group-hover:max-h-40 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:max-h-40 [@media(hover:hover)]:group-focus-within:opacity-100">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-navy/15 px-3 py-1 text-xs font-medium text-navy transition-colors duration-500 group-hover:border-white/25 group-hover:text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:right-4 focus:rounded-full focus:bg-white focus:px-3 focus:py-1 focus:text-xs focus:text-navy"
                  aria-label={`Show deliverables for ${s.title}`}
                >
                  Show deliverables
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
