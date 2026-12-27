"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/data/skills";
import { Reveal, RevealLines } from "./Reveal";

/** Creative process: a timeline whose line is drawn as the panel scrolls through view. */
export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="process" className="pb-24 sm:pb-32 lg:pb-40" aria-labelledby="process-heading">
      <div className="container-x">
        <div className="rounded-[28px] bg-beige px-5 py-12 sm:rounded-[40px] sm:px-10 sm:py-16 lg:px-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="eyebrow-clay">(03) Creative process</p>
              </Reveal>
              <h2 id="process-heading" className="h-section mt-5">
                <RevealLines
                  lines={[
                    "From an idea",
                    <em key="a" className="serif text-clay">
                      to an experience.
                    </em>,
                  ]}
                />
              </h2>
            </div>
            <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
              <p className="text-base leading-relaxed text-ink/75">
                Five steps I follow on every project, whether it is a single poster or a full set.
              </p>
            </Reveal>
          </div>

          <ol ref={ref} className="relative mt-12 grid gap-y-10 pl-8 lg:mt-20 lg:grid-cols-5 lg:gap-x-6 lg:pl-0 lg:pt-10">
            {/* Timeline track: vertical on small screens, horizontal on large */}
            <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-ink/15 lg:bottom-auto lg:right-0 lg:h-px lg:w-auto" />
            <motion.span aria-hidden style={{ scaleY: progress }} className="absolute bottom-0 left-0 top-0 w-px origin-top bg-ink lg:hidden" />
            <motion.span aria-hidden style={{ scaleX: progress }} className="absolute left-0 right-0 top-0 hidden h-px origin-left bg-ink lg:block" />

            {processSteps.map((s, i) => (
              <li key={s.title} className="relative">
                <span aria-hidden className="absolute -left-8 top-2 h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-clay ring-4 ring-beige lg:-top-10 lg:left-0 lg:-translate-y-1/2 lg:translate-x-0" />
                <Reveal delay={i * 0.08}>
                  <p className="eyebrow tabular-nums">Step 0{i + 1}</p>
                  <h3 className="mt-3 text-[clamp(1.6rem,2.1vw,2rem)] font-medium leading-none tracking-[-0.04em]">{s.title}</h3>
                  <p className="mt-4 text-[15px] font-medium leading-snug text-ink">{s.summary}</p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
