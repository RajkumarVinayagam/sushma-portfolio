"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { businessExamples } from "@/data/services";
import { whatsappLink } from "@/data/site";
import { fadeUp, viewportOnce } from "@/lib/motion";
import Mockup from "./Mockup";

export default function ForBusinesses() {
  return (
    <section id="for-businesses" className="bg-navy py-24 text-white sm:py-36" aria-labelledby="business-heading">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:col-span-8">
            <p className="label text-sky">For small businesses</p>
            <h2 id="business-heading" className="display mt-5 text-[clamp(2.4rem,6vw,5.5rem)] font-medium">
              Made for businesses that are <span className="italic text-sky">still becoming.</span>
            </h2>
          </motion.div>
          <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={viewportOnce} className="max-w-sm self-end text-base leading-relaxed text-white/70 lg:col-span-4">
            Great visual communication shouldn&apos;t be limited to big brands. A shop, a cafe or a
            home business deserves materials that look as good as what it sells.
          </motion.p>
        </div>

        <div className="mt-20 grid gap-y-14 border-t border-white/15 md:grid-cols-3 md:gap-x-10">
          {businessExamples.map((b, i) => (
            <motion.article
              key={b.business}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="group pt-8"
            >
              <div className="flex items-center justify-between">
                <span className="label text-sky">0{i + 1}</span>
                <span className="border border-white/30 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Concept project
                </span>
              </div>
              <div className="relative mt-6 aspect-[4/5] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                  <Mockup variant={b.preview} palette={b.palette} business={b.business} />
                </div>
              </div>
              <h3 className="display mt-6 text-3xl font-medium uppercase tracking-tight">{b.business}</h3>
              <p className="mt-1 text-sm text-white/60">{b.kind}</p>
              <p className="label mt-6 text-white/50">Needs</p>
              <ul className="mt-2 divide-y divide-white/15 border-y border-white/15">
                {b.needs.map((n) => (
                  <li key={n} className="flex items-center justify-between py-2.5 text-sm">
                    {n}
                    <span className="h-1.5 w-1.5 rounded-full bg-sky" />
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mt-16 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-sm text-white/60">
            Concept examples, not client work — they show the kind of set I can put together for a
            business like yours.
          </p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-light">
            Tell me about your business <ArrowUpRight size={14} aria-hidden />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
