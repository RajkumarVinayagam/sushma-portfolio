"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { services } from "@/data/services";
import { whatsappLink } from "@/data/site";
import { easeOut, fadeUp, viewportOnce } from "@/lib/motion";
import Mockup from "./Mockup";

const previewPalette = { bg: "#EAF4FF", ink: "#062B63", accent: "#3B9FEF" };

export default function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="services" className="bg-white py-24 sm:py-36" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <p className="label-blue">Services</p>
            <h2 id="services-heading" className="display mt-5 text-[clamp(2.6rem,7vw,6.5rem)] font-medium text-navy">
              What I make
            </h2>
          </motion.div>
          <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={viewportOnce} className="max-w-sm text-base text-muted">
            Practical communication materials for small businesses — from the shop window to the
            phone screen. Hover a row to see the kind of piece it covers.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Rows */}
          <ul className="border-t border-navy/15 lg:col-span-7" onMouseLeave={() => undefined}>
            {services.map((s, i) => {
              const isActive = i === active;
              return (
                <motion.li
                  key={s.number}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="border-b border-navy/15"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    aria-controls={`service-${s.number}`}
                    className="group grid w-full grid-cols-[3rem_1fr] items-start gap-4 py-8 text-left sm:grid-cols-[4rem_1fr_auto] sm:py-10"
                  >
                    <span className={`display pt-2 text-xl transition-colors ${isActive ? "text-blue" : "text-navy/40"}`}>
                      {s.number}
                    </span>
                    <span>
                      <span
                        className={`display block text-[clamp(2.4rem,6vw,5rem)] font-medium leading-none transition-[transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive ? "translate-x-2 text-navy" : "text-navy/70"
                        }`}
                      >
                        {s.title}
                      </span>
                      <span className="mt-3 block max-w-md text-sm leading-relaxed text-muted">{s.description}</span>
                    </span>
                    <span className={`hidden pt-3 transition-all duration-500 sm:block ${isActive ? "rotate-45 text-blue" : "text-navy/30"}`}>
                      <ArrowUpRight size={22} aria-hidden />
                    </span>
                  </button>

                  <div
                    id={`service-${s.number}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pb-8 pl-12 sm:pl-16 md:grid-cols-[1fr_auto]">
                        <ul className="flex flex-wrap gap-x-6 gap-y-2">
                          {s.items.map((item) => (
                            <li key={item} className="text-sm font-medium text-navy">
                              <span className="mr-2 text-blue">—</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                        {/* Inline preview for touch / small screens */}
                        <div className="group relative aspect-[4/3] w-full max-w-[260px] lg:hidden">
                          <Mockup variant={s.preview} palette={previewPalette} business={s.business} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          {/* Sticky preview panel (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="group relative aspect-[4/5] w-full overflow-hidden bg-paper-2">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.number}
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: easeOut }}
                    className="absolute inset-0"
                  >
                    <Mockup variant={current.preview} palette={previewPalette} business={current.business} />
                  </motion.div>
                </AnimatePresence>
                <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2">
                  <span className="label bg-white/90 px-2 py-1 text-navy">
                    {current.number} · {current.title}
                  </span>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <p className="label">Concept preview · {current.business}</p>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="link-underline text-[12px] font-semibold uppercase tracking-[0.18em] text-navy">
                  Ask about {current.title.toLowerCase()} →
                </a>
              </div>
            </div>
          </div>
        </div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm text-muted">
            Not sure what you need? Send a photo of your shop or product and a line about what you
            want people to know — I&apos;ll suggest the simplest piece that works.
          </p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Message on WhatsApp <ArrowUpRight size={14} aria-hidden />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
