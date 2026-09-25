"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { categories, projects, type Project } from "@/data/projects";
import { easeOut } from "@/lib/motion";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import SectionHeading from "./SectionHeading";

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="work" className="py-24 sm:py-32" aria-labelledby="work-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <span id="work-heading">
              Concept projects that show <span className="italic text-blue">how I think.</span>
            </span>
          }
          intro="Self-initiated concept projects for fictional businesses — built to demonstrate what I can create. Real client work will replace these as it comes in."
        />

        {/* Filters */}
        <LayoutGroup id="filters">
          <div role="tablist" aria-label="Filter projects" className="mt-12 flex flex-wrap gap-2">
            {categories.map((c) => {
              const selected = c === filter;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    selected ? "text-white" : "text-navy hover:bg-navy/5"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-navy"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative">{c}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Grid */}
        <motion.ul layout className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut, delay: i * 0.06 } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              >
                <ProjectCard project={p} onOpen={setActive} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProjectModal project={active} onClose={close} />
    </section>
  );
}
