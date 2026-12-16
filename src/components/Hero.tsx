"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { easeOut } from "@/lib/motion";
import ProjectVisual from "./ProjectVisual";
import { MaskReveal, Reveal, RevealLines } from "./Reveal";

const featured = projects[0];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Subtle parallax: the arch drifts slower than the page, the preview slightly faster.
  const archY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-24 lg:pt-32" aria-labelledby="hero-heading">
      <div className="container-x">
        <Reveal immediate className="flex items-center justify-between gap-6">
          <p className="eyebrow-clay">{site.eyebrow}</p>
          <p className="eyebrow hidden sm:block">Portfolio — {new Date().getFullYear()}</p>
        </Reveal>

        <div className="relative mt-8 grid gap-y-12 lg:mt-10 lg:grid-cols-12 lg:gap-x-8">
          {/* Headline: overlaps the visual column on large screens */}
          <div className="relative z-10 lg:col-span-9 lg:row-start-1 lg:col-start-1">
            <h1 id="hero-heading" className="display text-[clamp(2.9rem,9.4vw,9.75rem)] leading-[0.92]">
              <RevealLines immediate delay={0.15} lines={["Ideas deserve", "to be seen."]} />
              <RevealLines
                immediate
                delay={0.4}
                className="lg:pl-[8%]"
                lineClassName="italic text-clay"
                lines={["Stories deserve", "to be felt."]}
              />
            </h1>

            <div className="mt-10 grid gap-8 sm:grid-cols-12 lg:mt-14">
              <Reveal immediate delay={0.75} className="sm:col-span-8 lg:col-span-6 lg:col-start-2">
                <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">{site.intro}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/#work" className="btn-dark">
                    Explore Selected Work <ArrowDown size={14} aria-hidden />
                  </Link>
                  <Link href="/#contact" className="btn-line">
                    Let&apos;s Connect <ArrowUpRight size={14} aria-hidden />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Editorial composition: arch, accent disc and a project preview */}
          <div className="relative lg:col-span-4 lg:col-start-9 lg:row-start-1" aria-hidden="true">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm lg:ml-auto lg:mr-0 lg:max-w-none">
              <motion.div style={{ y: archY }} className="absolute inset-y-0 right-0 w-[78%]">
                <MaskReveal immediate delay={0.3} className="h-full w-full rounded-t-full">
                  <div className="h-full w-full rounded-t-full bg-beige" />
                </MaskReveal>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.1, ease: easeOut, delay: 0.9 }}
                className="absolute right-[10%] top-[16%] h-[26%] w-[32%] rounded-full bg-clay"
              />

              {/* Rotating typographic seal */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.3 }}
                className="absolute -right-2 bottom-[6%] h-24 w-24 sm:h-28 sm:w-28 lg:-right-4"
              >
                <svg viewBox="0 0 100 100" className="spin-slow h-full w-full text-ink">
                  <defs>
                    <path id="seal" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                  </defs>
                  <text fontSize="8.4" letterSpacing="2.6" fill="currentColor" style={{ fontFamily: "var(--font-sans)", textTransform: "uppercase" }}>
                    <textPath href="#seal">Words · Visuals · Digital · Words · Visuals ·</textPath>
                  </text>
                </svg>
              </motion.div>

              <motion.div style={{ y: cardY }} className="absolute bottom-[9%] left-0 w-[62%]">
                <MaskReveal immediate delay={0.7} className="group relative aspect-[4/5] w-full shadow-[0_30px_60px_-30px_rgba(34,33,31,0.45)]">
                  <ProjectVisual project={featured} sizes="(min-width: 1024px) 20vw, 60vw" priority />
                </MaskReveal>
                <p className="eyebrow mt-3">
                  Fig. 01 — {featured.title}
                  <br />
                  Self-initiated concept
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Metadata strip */}
        <Reveal immediate delay={1} className="mt-16 lg:mt-24">
          <dl className="grid gap-x-8 gap-y-5 border-t border-ink/15 py-6 text-sm sm:grid-cols-3 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <dt className="eyebrow">Based in</dt>
              <dd className="mt-1.5 text-ink">{site.location}</dd>
            </div>
            <div className="lg:col-span-4">
              <dt className="eyebrow">Studying</dt>
              <dd className="mt-1.5 text-ink">
                {site.degree}, {site.university}
              </dd>
            </div>
            <div className="lg:col-span-4">
              <dt className="eyebrow">Open to</dt>
              <dd className="mt-1.5 text-ink">Internships, freelance projects and collaborations</dd>
            </div>
            <div className="hidden items-end justify-end lg:col-span-1 lg:flex">
              <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
