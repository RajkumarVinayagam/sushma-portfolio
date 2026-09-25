"use client";

import { motion } from "framer-motion";
import { skillGroups, type Level } from "@/data/skills";
import { fadeUp, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

const levelStyle: Record<Level, string> = {
  "Comfortable with": "bg-navy text-white border-navy",
  "Working knowledge": "bg-white text-navy border-navy/25",
  Developing: "bg-transparent text-muted border-dashed border-navy/30",
};

export default function Skills() {
  return (
    <section id="skills" className="bg-white py-24 sm:py-32" aria-labelledby="skills-heading">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Skills"
              title={
                <span id="skills-heading">
                  What I <span className="italic text-blue">bring.</span>
                </span>
              }
              intro="An honest map of where I am today — the labels say how far along each skill is."
            />
            <motion.ul
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-8 space-y-2 text-xs"
              aria-label="Legend"
            >
              {(Object.keys(levelStyle) as Level[]).map((l) => (
                <li key={l} className="flex items-center gap-3 text-muted">
                  <span className={`inline-block h-4 w-8 rounded-full border ${levelStyle[l]}`} />
                  {l}
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-navy/10 border-y border-navy/10">
              {skillGroups.map((g, gi) => (
                <motion.div
                  key={g.title}
                  variants={fadeUp}
                  custom={gi}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="grid gap-4 py-7 sm:grid-cols-12"
                >
                  <h3 className="display text-2xl font-medium text-navy sm:col-span-3">{g.title}</h3>
                  <ul className="flex flex-wrap gap-2 sm:col-span-9">
                    {g.skills.map((s) => (
                      <li
                        key={s.name}
                        className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5 ${levelStyle[s.level]}`}
                        title={s.level}
                      >
                        {s.name}
                        <span className="sr-only"> — {s.level}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
