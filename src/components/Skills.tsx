"use client";

import { motion } from "framer-motion";
import { skillGroups, type Level } from "@/data/skills";
import { fadeUp, viewportOnce } from "@/lib/motion";

const dot: Record<Level, string> = {
  Comfortable: "bg-navy",
  "Working knowledge": "bg-blue",
  Developing: "border border-navy/50 bg-transparent",
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.6, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 18, delay: 0.05 * i },
  }),
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-36" aria-labelledby="skills-heading">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:col-span-7">
            <p className="label-blue">Skills</p>
            <h2 id="skills-heading" className="display mt-5 text-[clamp(2.4rem,6vw,5.5rem)] font-medium text-navy">
              What I work <span className="italic text-blue">with.</span>
            </h2>
          </motion.div>
          <motion.ul variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={viewportOnce} className="flex flex-wrap gap-x-6 gap-y-2 lg:col-span-5 lg:justify-end" aria-label="Legend">
            {(Object.keys(dot) as Level[]).map((l) => (
              <li key={l} className="flex items-center gap-2 text-xs text-muted">
                <span className={`h-2 w-2 rounded-full ${dot[l]}`} />
                {l}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="mt-16 grid border-t border-navy/15 md:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g, gi) => (
            <motion.div
              key={g.title}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className={`relative flex min-h-[320px] flex-col border-b border-navy/15 py-8 md:pr-8 ${
                gi % 2 === 1 ? "md:border-l md:pl-8" : ""
              } ${gi >= 2 ? "lg:border-l lg:pl-8" : ""} ${gi === 2 ? "lg:border-l" : ""}`}
            >
              <span aria-hidden className="display absolute right-2 top-4 text-[6rem] leading-none text-navy/[0.045] lg:text-[7rem]">
                0{gi + 1}
              </span>
              <h3 className="display relative text-3xl font-medium text-navy">{g.title}</h3>
              <p className="label relative mt-1">{g.note}</p>
              <ul className="relative mt-8 flex flex-wrap gap-2">
                {g.skills.map((s, i) => (
                  <motion.li
                    key={s.name}
                    variants={tagVariants}
                    custom={i}
                    whileHover={{ y: -3, rotate: i % 2 ? 1.5 : -1.5 }}
                    className="flex items-center gap-2 border border-navy/20 bg-paper px-3 py-1.5 text-sm text-navy"
                    title={s.level}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${dot[s.level]}`} />
                    {s.name}
                    <span className="sr-only"> — {s.level}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted">
          Honest labels: nothing here is claimed as expert-level. Most of the design work is done in Canva.
        </p>
      </div>
    </section>
  );
}
