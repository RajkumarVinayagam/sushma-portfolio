"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { processStages } from "@/data/skills";
import { easeOut, fadeUp, viewportOnce } from "@/lib/motion";

/** "From idea to design" — a scroll-driven stage list with a sticky, changing headline. */
export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="bg-white py-24 sm:py-36" aria-labelledby="process-heading">
      <div className="container-x">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <p className="label-blue">How a piece comes together</p>
          <h2 id="process-heading" className="display mt-5 text-[clamp(2.4rem,6vw,5.5rem)] font-medium text-navy">
            From idea <span className="italic text-blue">to design.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {/* Sticky current stage */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-32">
              <p className="label">Stage {String(active + 1).padStart(2, "0")} / 05</p>
              <div className="relative mt-4 h-[1.1em] overflow-hidden text-[clamp(4rem,8vw,8rem)]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={processStages[active].word}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: easeOut }}
                    className="display absolute inset-0 font-semibold uppercase leading-none tracking-[-0.04em] text-navy"
                  >
                    {processStages[active].word}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="mt-8 flex gap-1.5">
                {processStages.map((s, i) => (
                  <span key={s.word} className={`h-1 flex-1 transition-colors duration-500 ${i <= active ? "bg-blue" : "bg-navy/10"}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Stages */}
          <ol className="relative border-l border-navy/15 lg:col-span-7">
            {processStages.map((s, i) => (
              <Stage key={s.word} index={i} word={s.word} text={s.text} onActive={() => setActive(i)} active={i === active} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Stage({
  index,
  word,
  text,
  active,
  onActive,
}: {
  index: number;
  word: string;
  text: string;
  active: boolean;
  onActive: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  if (inView && !active) onActive();

  return (
    <motion.li
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative py-10 pl-10 sm:py-14 sm:pl-14"
    >
      <span
        aria-hidden
        className={`absolute -left-[5px] top-[3.1rem] h-[9px] w-[9px] rounded-full transition-colors duration-500 sm:top-[4.1rem] ${
          active ? "bg-blue" : "bg-navy/25"
        }`}
      />
      <div className="flex items-baseline gap-4">
        <span className={`label transition-colors ${active ? "text-blue" : ""}`}>0{index + 1}</span>
        <h3 className={`display text-[clamp(2rem,4vw,3.4rem)] font-medium uppercase tracking-tight transition-colors duration-500 ${active ? "text-navy" : "text-navy/45"}`}>
          {word}
        </h3>
      </div>
      <p className={`mt-3 max-w-md text-base leading-relaxed transition-colors duration-500 ${active ? "text-ink/80" : "text-muted/70"}`}>{text}</p>
      {index < processStages.length - 1 && (
        <span aria-hidden className="mt-6 block text-blue">
          ↓
        </span>
      )}
    </motion.li>
  );
}
