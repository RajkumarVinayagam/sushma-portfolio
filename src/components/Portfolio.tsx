"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { categories, projects, type Project } from "@/data/projects";
import { easeOut, fadeUp, viewportOnce } from "@/lib/motion";
import ProjectCard, { type CardLayout } from "./ProjectCard";
import ProjectModal from "./ProjectModal";

/**
 * Editorial rhythm: the layout of each slot depends on its position in the
 * visible list, so filtering keeps the asymmetry intact.
 */
const pattern: { layout: CardLayout; cls: string }[] = [
  { layout: "wide", cls: "lg:col-span-12" },
  { layout: "tall", cls: "lg:col-span-5" },
  { layout: "standard", cls: "lg:col-span-7 lg:mt-32" },
  { layout: "standard", cls: "lg:col-span-7" },
  { layout: "tall", cls: "lg:col-span-5 lg:mt-32" },
  { layout: "wide-reverse", cls: "lg:col-span-12" },
];

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="work" className="py-24 sm:py-36" aria-labelledby="work-heading">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:col-span-7">
            <p className="label-blue">Selected work</p>
            <h2 id="work-heading" className="display mt-5 text-[clamp(2.6rem,7vw,6.5rem)] font-medium text-navy">
              Concept projects,
              <br />
              <span className="italic text-blue">real</span> thinking.
            </h2>
          </motion.div>
          <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={viewportOnce} className="max-w-md text-base leading-relaxed text-muted lg:col-span-5">
            Self-initiated projects for fictional local businesses, built to show how I approach a
            brief. Every piece is labelled as a concept; client work will take its place as it comes
            in.
          </motion.p>
        </div>

        <LayoutGroup id="filters">
          <div role="tablist" aria-label="Filter projects" className="mt-12 flex gap-x-6 overflow-x-auto border-y border-navy/15 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((c) => {
              const selected = c === filter;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`relative shrink-0 py-1 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                    selected ? "text-navy" : "text-muted hover:text-navy"
                  }`}
                >
                  {c}
                  {selected && (
                    <motion.span
                      layoutId="filter-line"
                      className="absolute -bottom-[17px] left-0 right-0 h-px bg-navy"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <motion.ul layout className="mt-16 grid gap-x-10 gap-y-20 lg:grid-cols-12 lg:gap-y-28">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => {
              const slot = pattern[i % pattern.length];
              return (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut, delay: i * 0.05 } }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }}
                  className={slot.cls}
                >
                  <ProjectCard project={p} index={projects.indexOf(p)} layout={slot.layout} onOpen={setActive} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProjectModal project={active} onClose={close} />
    </section>
  );
}
