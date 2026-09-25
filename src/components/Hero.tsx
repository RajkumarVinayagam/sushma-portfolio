"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site, whatsappLink } from "@/data/site";
import { easeOut } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

const words = ["WORDS", "IDEAS", "DESIGN", "IMPACT"];

export default function Hero() {
  const reduce = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setWordIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);

  // Cursor parallax for the "design desk".
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const deskRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = deskRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 sm:pt-36 lg:min-h-screen lg:pt-40"
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {/* soft background field */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-[32rem] w-[32rem] rounded-full bg-blue-soft/70 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-accent/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(11,31,63,0.14) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse at 70% 40%, black 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="eyebrow"
          >
            {site.location} · Available for projects & internships
          </motion.p>

          <h1 className="display mt-6 text-navy">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.05 }}
              className="block text-[clamp(4.2rem,14vw,11rem)] font-semibold leading-[0.85] tracking-[-0.04em]"
            >
              SUSHMA
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.2 }}
              className="mt-5 block text-[clamp(1.5rem,3.4vw,2.6rem)] font-normal leading-[1.1] text-ink/85"
            >
              Creative Communication
              <br />
              <span className="italic">&amp;</span> Digital Content Designer
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.35 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink sm:text-xl"
          >
            “{site.tagline}”
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.45 }}
            className="mt-4 max-w-lg text-base text-muted"
          >
            {site.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <a href="#work" className="btn-primary">
                View My Work <ArrowDown size={16} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Work With Me <ArrowUpRight size={16} />
              </a>
            </MagneticButton>
            <a href={site.resumeUrl} download className="btn-ghost ml-1">
              <Download size={15} /> Download Resume
            </a>
          </motion.div>

          {/* WORDS → IDEAS → DESIGN → IMPACT */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-14 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted"
            aria-live="polite"
          >
            <span>From</span>
            <span className="inline-grid h-6 w-[8.5ch] overflow-hidden" aria-label={words.join(" to ")}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={words[wordIndex]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: easeOut }}
                  className="col-start-1 row-start-1 text-sm leading-6 tracking-[0.24em] text-blue"
                >
                  {words[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span>to something people notice.</span>
          </motion.div>
        </div>

        {/* Design desk */}
        <div className="lg:col-span-5">
          <DesignDesk ref={deskRef} sx={sx} sy={sy} />
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-20 border-y border-navy/10 py-4 sm:mt-28" aria-hidden="true">
        <div className="flex w-max gap-12 whitespace-nowrap marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-12 text-sm font-medium uppercase tracking-[0.2em] text-navy/60">
              {[
                "Pamphlets",
                "Catalogues",
                "Instagram creatives",
                "Menus",
                "Shop banners",
                "Captions",
                "Presentations",
                "Landing pages",
                "Visiting cards",
                "WhatsApp creatives",
              ].map((t) => (
                <span key={t} className="flex items-center gap-12">
                  {t} <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

import { forwardRef } from "react";
import type { MotionValue } from "framer-motion";

type DeskProps = { sx: MotionValue<number>; sy: MotionValue<number> };

const DesignDesk = forwardRef<HTMLDivElement, DeskProps>(function DesignDesk({ sx, sy }, ref) {
  // Each layer moves a different amount for depth.
  const x1 = useTransform(sx, (v) => v * -14);
  const y1 = useTransform(sy, (v) => v * -10);
  const x2 = useTransform(sx, (v) => v * 18);
  const y2 = useTransform(sy, (v) => v * 14);
  const x3 = useTransform(sx, (v) => v * -26);
  const y3 = useTransform(sy, (v) => v * 20);
  const x4 = useTransform(sx, (v) => v * 10);
  const y4 = useTransform(sy, (v) => v * -22);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 40, rotate: 0 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: easeOut, delay },
  });

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-[4/5] w-full max-w-[420px] lg:max-w-none"
      role="img"
      aria-label="Illustration: a designer's desk with a poster, an Instagram post, a product catalogue and a visiting card floating above it."
    >
      {/* Desk surface */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: easeOut }}
        className="absolute inset-x-[6%] bottom-[4%] top-[10%] rounded-[28px] bg-navy"
      >
        <div className="absolute inset-0 rounded-[28px] bg-[radial-gradient(circle_at_30%_20%,rgba(47,123,255,0.45),transparent_55%)]" />
        <div className="absolute bottom-6 left-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50">
          Design desk
        </div>
        <div className="absolute right-6 top-6 h-2.5 w-2.5 rounded-full bg-accent" />
      </motion.div>

      {/* Poster */}
      <motion.div
        {...enter(0.25)}
        style={{ x: x1, y: y1 }}
        className="absolute left-[10%] top-[6%] w-[46%] float-slow"
      >
        <div className="paper-shadow aspect-[3/4] -rotate-6 bg-white p-4">
          <div className="text-[9px] font-bold uppercase tracking-[0.25em] text-accent">Poster</div>
          <div className="display mt-3 text-[clamp(1.4rem,3vw,2rem)] leading-[0.9] text-navy">
            Big
            <br />
            Sale
          </div>
          <div className="mt-4 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-navy/15" />
            <div className="h-1.5 w-4/5 rounded-full bg-navy/15" />
            <div className="h-1.5 w-3/5 rounded-full bg-navy/15" />
          </div>
          <div className="mt-4 inline-block rounded-full bg-navy px-2.5 py-1 text-[9px] font-bold text-white">
            This weekend
          </div>
        </div>
      </motion.div>

      {/* Instagram post */}
      <motion.div
        {...enter(0.4)}
        style={{ x: x2, y: y2 }}
        className="absolute right-[6%] top-[18%] w-[42%] float-fast"
      >
        <div className="paper-shadow aspect-square rotate-3 rounded-lg bg-white p-3">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-blue" />
            <div className="h-1.5 w-1/2 rounded-full bg-navy/15" />
          </div>
          <div className="mt-3 aspect-[4/3] rounded-md bg-blue-soft" />
          <div className="mt-3 h-1.5 w-3/4 rounded-full bg-navy/20" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-navy/15" />
        </div>
      </motion.div>

      {/* Catalogue */}
      <motion.div
        {...enter(0.55)}
        style={{ x: x3, y: y3 }}
        className="absolute bottom-[14%] left-[14%] w-[50%] float-slow"
      >
        <div className="paper-shadow grid aspect-[4/3] rotate-2 grid-cols-2 bg-paper">
          <div className="border-r border-navy/10 p-3">
            <div className="text-[8px] font-bold uppercase tracking-[0.25em] text-blue">Catalogue</div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="aspect-square rounded-sm bg-navy/10" />
              ))}
            </div>
          </div>
          <div className="p-3">
            <div className="aspect-[4/5] rounded-sm bg-accent/25" />
            <div className="mt-2 h-1 w-3/4 rounded-full bg-navy/20" />
          </div>
        </div>
      </motion.div>

      {/* Visiting card */}
      <motion.div
        {...enter(0.7)}
        style={{ x: x4, y: y4 }}
        className="absolute bottom-[8%] right-[8%] w-[38%] float-fast"
      >
        <div className="paper-shadow aspect-[7/4] -rotate-6 rounded-md bg-accent p-3 text-white">
          <div className="display text-base leading-none">Sushma</div>
          <div className="mt-1 text-[8px] uppercase tracking-[0.2em] opacity-80">Content · Design</div>
          <div className="absolute bottom-3 right-3 h-3 w-3 rounded-full border border-white/70" />
        </div>
      </motion.div>
    </div>
  );
});
