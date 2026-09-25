"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

const steps = ["Writing", "Communicating", "Designing"];

/** Personality section — what makes an English student different from a template designer. */
export default function Words() {
  return (
    <section className="py-24 sm:py-36" aria-labelledby="words-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:col-span-3">
          <p className="label-blue">Where it started</p>
          <ol className="mt-8 space-y-0 border-t border-navy/15">
            {steps.map((s, i) => (
              <motion.li
                key={s}
                variants={fadeUp}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="flex items-baseline justify-between border-b border-navy/15 py-4"
              >
                <span className="display text-2xl text-navy">{s}</span>
                <span className="label">0{i + 1}</span>
              </motion.li>
            ))}
          </ol>
        </motion.div>

        <div className="lg:col-span-9">
          <motion.h2
            id="words-heading"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="display text-[clamp(2.4rem,6vw,5.5rem)] font-medium text-navy"
          >
            Words are where <span className="italic text-blue">I started.</span>
          </motion.h2>
          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 grid gap-8 text-lg leading-relaxed text-ink/80 md:grid-cols-2 md:text-xl"
          >
            <p>
              I started with words — writing, communicating and understanding how people interpret
              information. Studying English is really a study of how a message lands: what to say
              first, what to leave out, what tone makes someone trust you.
            </p>
            <p>
              Design became another way of telling the same story. A pamphlet, a menu or an
              Instagram post is a piece of writing with a shape — and the shape only works when the
              words underneath it are clear.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
