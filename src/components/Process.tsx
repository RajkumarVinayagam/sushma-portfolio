"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/data/skills";
import { Reveal, RevealLines } from "./Reveal";

/** Creative process: a timeline whose line is drawn as the section scrolls through view. */
export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="process" className="bg-beige py-28 sm:py-36 lg:py-44" aria-labelledby="process-heading">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <Reveal>
              <p className="eyebrow-clay">(03) Creative process</p>
            </Reveal>
            <h2 id="process-heading" className="h-section mt-6">
              <RevealLines lines={["From an idea", <span key="a" className="italic text-clay">to an experience.</span>]} />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-3 lg:pb-3">
            <p className="text-base leading-relaxed text-ink/75">
              Five steps I follow on every project, whether it is a single poster or a full set.
            </p>
          </Reveal>
        </div>

        <ol ref={ref} className="relative mt-16 grid gap-y-12 pl-8 lg:mt-24 lg:grid-cols-5 lg:gap-x-8 lg:pl-0 lg:pt-10">
          {/* Timeline track: vertical on small screens, horizontal on large */}
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-ink/15 lg:bottom-auto lg:right-0 lg:h-px lg:w-auto" />
          <motion.span aria-hidden style={{ scaleY: progress }} className="absolute bottom-0 left-0 top-0 w-px origin-top bg-clay lg:hidden" />
          <motion.span aria-hidden style={{ scaleX: progress }} className="absolute left-0 right-0 top-0 hidden h-px origin-left bg-clay lg:block" />

          {processSteps.map((s, i) => (
            <li key={s.title} className="relative">
              <span aria-hidden className="absolute -left-8 top-3 h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-clay lg:-top-10 lg:left-0 lg:-translate-y-1/2 lg:translate-x-0" />
              <Reveal delay={i * 0.08}>
                <p className="display text-[clamp(4rem,7vw,7rem)] leading-none text-ink/20">0{i + 1}</p>
                <h3 className="display mt-3 text-[clamp(1.9rem,2.6vw,2.6rem)]">{s.title}</h3>
                <p className="mt-3 text-[15px] font-medium leading-snug text-ink">{s.summary}</p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
