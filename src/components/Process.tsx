"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/data/skills";
import { fadeUp, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 35%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="py-24 sm:py-32" aria-labelledby="process-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="How I work"
          align="center"
          title={
            <span id="process-heading">
              Four steps from brief to <span className="italic text-blue">finished.</span>
            </span>
          }
          intro="A simple process that keeps things clear for you and useful for your customers."
        />

        <ol ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* progress line (horizontal on desktop, vertical on mobile) */}
          <motion.div
            aria-hidden
            style={{ scaleX: lineScale }}
            className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-blue md:block"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-7 top-0 w-px origin-top bg-blue md:hidden"
          />
          <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-navy/10 md:block" />
          <div aria-hidden className="absolute bottom-0 left-7 top-0 w-px bg-navy/10 md:hidden" />

          {processSteps.map((s, i) => (
            <motion.li
              key={s.number}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="relative flex gap-6 md:block"
            >
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-blue bg-paper font-semibold text-blue">
                {s.number}
              </span>
              <div className="md:mt-8">
                <h3 className="display text-3xl font-medium text-navy">{s.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
