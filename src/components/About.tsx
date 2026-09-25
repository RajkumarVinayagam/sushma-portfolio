"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { site } from "@/data/site";
import { fadeUp, viewportOnce } from "@/lib/motion";

const facts = [
  { k: "Studying", v: `${site.degree}` },
  { k: "At", v: site.university },
  { k: "Graduating", v: site.graduation },
  { k: "Based in", v: site.location },
  { k: "Languages", v: site.languages.join(" · ") },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-36" aria-labelledby="about-heading">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        {/* Typographic profile block */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:col-span-5">
          <div className="relative overflow-hidden bg-navy p-8 text-white sm:p-10">
            <span aria-hidden className="display absolute -bottom-6 -right-4 text-[9rem] font-semibold leading-none text-white/[0.06] sm:text-[12rem]">
              S
            </span>
            <p className="label text-sky">Profile</p>
            <h2 id="about-heading" className="display mt-4 text-5xl font-medium sm:text-6xl">
              {site.name}
            </h2>
            <p className="mt-2 text-sm text-white/70">{site.role}</p>
            <dl className="mt-10 divide-y divide-white/15 border-y border-white/15">
              {facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 text-sm">
                  <dt className="text-white/50">{f.k}</dt>
                  <dd className="font-medium">{f.v}</dd>
                </div>
              ))}
            </dl>
            <a href={site.resumeUrl} download className="link-underline relative mt-8 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-white">
              <Download size={14} aria-hidden /> Download resume
            </a>
          </div>
        </motion.div>

        <div className="lg:col-span-7 lg:pl-6">
          <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={viewportOnce} className="display text-[clamp(1.6rem,3vw,2.6rem)] leading-snug text-navy">
            A second-year English student who would rather design the pamphlet than just proofread
            it.
          </motion.p>
          <motion.div variants={fadeUp} custom={2} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mt-8 space-y-5 text-lg leading-relaxed text-ink/80">
            <p>
              I&apos;m studying BA.B.Ed English at Pondicherry University, where most of my time goes
              into communication, writing and understanding how people read. Alongside that I make
              things: posters, presentations and social creatives in Canva, written pieces for
              academic and personal projects, and simple web pages built while learning how layout
              and content fit together.
            </p>
            <p>
              I&apos;m looking for internships and small projects in content, social media and
              creative communication — the kind of work where a clear message and a good-looking
              piece are the same job.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} custom={3} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mt-12">
            <p className="label">Interests</p>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {site.interests.map((i, idx) => (
                <li key={i} className="display text-2xl text-navy sm:text-3xl">
                  <span className="mr-2 font-sans text-[10px] tracking-[0.2em] text-blue align-middle">0{idx + 1}</span>
                  {i}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
