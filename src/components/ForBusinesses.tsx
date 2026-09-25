"use client";

import { motion } from "framer-motion";
import { MessageCircle, Check } from "lucide-react";
import { businessExamples } from "@/data/services";
import { whatsappLink } from "@/data/site";
import { fadeUp, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

const toneClasses = {
  warm: "bg-[#FFF3E8] text-[#3B1F0E]",
  cool: "bg-blue-soft text-navy",
  dark: "bg-navy text-white",
};

export default function ForBusinesses() {
  return (
    <section
      id="for-businesses"
      className="relative overflow-hidden bg-navy py-24 text-white sm:py-32"
      aria-labelledby="business-heading"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue/30 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="container-x relative">
        <SectionHeading
          tone="dark"
          eyebrow="For small businesses"
          title={
            <span id="business-heading">
              Your business doesn&apos;t need a huge agency to look{" "}
              <span className="italic text-sky">professional.</span>
            </span>
          }
          intro="I help small shops and growing businesses create simple, attractive and useful promotional materials — the kind you can print tomorrow or post tonight."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {businessExamples.map((b, i) => (
            <motion.article
              key={b.business}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className={`relative flex min-h-[320px] flex-col justify-between rounded-2xl p-7 ${toneClasses[b.tone]} ${
                b.tone === "dark" ? "border border-white/15" : ""
              }`}
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] opacity-60">
                  Sample concept
                </span>
                <h3 className="display mt-3 text-3xl font-medium leading-none">{b.business}</h3>
                <p className="mt-3 text-sm opacity-70">What I could create for them:</p>
              </div>
              <ul className="mt-6 space-y-2.5">
                {b.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-3 text-sm font-medium">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-current/10">
                      <Check size={12} aria-hidden />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-lg text-sm text-white/60">
            These are concept examples, not client work — they show the kind of materials I can
            put together for a business like yours.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-white text-navy hover:bg-sky"
          >
            <MessageCircle size={16} aria-hidden /> Tell me about your shop
          </a>
        </motion.div>
      </div>
    </section>
  );
}
