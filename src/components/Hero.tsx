"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { forwardRef, useRef } from "react";
import { marqueeItems, site, whatsappLink } from "@/data/site";
import { easeOut } from "@/lib/motion";
import MagneticButton from "./MagneticButton";
import Marquee from "./Marquee";

const labels = [
  { text: "Content", cls: "left-[2%] top-[4%]" },
  { text: "Design", cls: "right-[4%] top-[12%]" },
  { text: "Social", cls: "left-[6%] bottom-[10%]" },
  { text: "Digital", cls: "right-[2%] bottom-[24%]" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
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

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: easeOut, delay },
  });

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-44" onPointerMove={onMove} onPointerLeave={reset}>
      {/* fine dot grid, no gradients */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5]"
        style={{
          backgroundImage: "radial-gradient(rgba(6,43,99,0.16) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at 75% 35%, black 10%, transparent 65%)",
        }}
      />

      <div className="container-x">
        <motion.p {...rise(0)} className="label-blue flex items-center gap-3">
          <span className="h-px w-8 bg-blue" />
          {site.location} · Open to projects &amp; internships
        </motion.p>

        {/* Oversized name spans the full width; everything else sits beneath it. */}
        <h1 className="display text-navy">
          <motion.span
            {...rise(0.05)}
            className="block text-[clamp(4.6rem,15.5vw,15rem)] font-semibold leading-[0.82] tracking-[-0.05em]"
          >
            SUSHMA
          </motion.span>
          <motion.span
            {...rise(0.18)}
            className="mt-6 block text-[clamp(1.5rem,3.2vw,2.5rem)] font-normal leading-[1.08] text-ink/85"
          >
            Creative Communication
            <br />
            <span className="italic text-blue">&amp;</span> Digital Content Designer
          </motion.span>
        </h1>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <motion.p {...rise(0.3)} className="display max-w-2xl text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug text-ink">
              “{site.tagline}”
            </motion.p>

            <motion.div {...rise(0.42)} className="mt-10 flex flex-wrap items-center gap-3">
              <MagneticButton>
                <a href="#work" className="btn-primary">
                  Explore work <ArrowDown size={14} aria-hidden />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Work with me <ArrowUpRight size={14} aria-hidden />
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          <div className="lg:col-span-5 lg:-mt-32">
            <DesignDesk ref={deskRef} sx={sx} sy={sy} />
          </div>
        </div>
      </div>

      {/* Marquee system: two rows, opposite directions, one outlined */}
      <div className="mt-20 border-y border-navy/10 py-3 text-navy sm:mt-28">
        <Marquee items={marqueeItems} duration={55} />
        <Marquee items={[...marqueeItems].reverse()} reverse outline duration={70} className="mt-1" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

type DeskProps = { sx: MotionValue<number>; sy: MotionValue<number> };

const DesignDesk = forwardRef<HTMLDivElement, DeskProps>(function DesignDesk({ sx, sy }, ref) {
  const x1 = useTransform(sx, (v) => v * -14);
  const y1 = useTransform(sy, (v) => v * -10);
  const x2 = useTransform(sx, (v) => v * 18);
  const y2 = useTransform(sy, (v) => v * 14);
  const x3 = useTransform(sx, (v) => v * -24);
  const y3 = useTransform(sy, (v) => v * 18);
  const x4 = useTransform(sx, (v) => v * 8);
  const y4 = useTransform(sy, (v) => v * -20);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: easeOut, delay },
  });

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-[4/5] w-full max-w-[440px] lg:aspect-[5/4] lg:max-w-none"
      role="img"
      aria-label="Illustration: a poster, an Instagram post, a catalogue spread and a visiting card floating over a designer's desk, with the labels Content, Design, Social and Digital."
    >
      {/* Desk: flat navy block with a hairline grid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: easeOut }}
        className="absolute inset-x-[8%] bottom-[6%] top-[12%] bg-navy"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[10px] lg:block font-semibold uppercase tracking-[0.3em] text-white/50">
          Design desk · 2026
        </div>
      </motion.div>

      {/* Floating labels */}
      {labels.map((l, i) => (
        <motion.span
          key={l.text}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 + i * 0.1, duration: 0.6, ease: easeOut }}
          className={`absolute z-20 border border-navy bg-paper px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-navy ${l.cls} ${
            i % 2 ? "float-fast" : "float-slow"
          }`}
        >
          {l.text}
        </motion.span>
      ))}

      {/* Poster */}
      <motion.div {...enter(0.25)} style={{ x: x1, y: y1 }} className="absolute left-[12%] top-[6%] w-[44%] float-slow">
        <div className="sheet aspect-[3/4] -rotate-6 bg-white p-4">
          <div className="text-[8px] font-bold uppercase tracking-[0.28em] text-blue">Local Bakery</div>
          <div className="display mt-3 text-[clamp(1.4rem,3vw,2rem)] leading-[0.9] text-navy">
            Weekend
            <br />
            Offer
          </div>
          <div className="mt-4 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-navy/15" />
            <div className="h-1.5 w-4/5 rounded-full bg-navy/15" />
            <div className="h-1.5 w-3/5 rounded-full bg-navy/15" />
          </div>
          <div className="mt-4 inline-block bg-navy px-2.5 py-1 text-[9px] font-bold text-white">Sat – Sun</div>
        </div>
      </motion.div>

      {/* Instagram post */}
      <motion.div {...enter(0.4)} style={{ x: x2, y: y2 }} className="absolute right-[8%] top-[20%] w-[42%] float-fast">
        <div className="sheet aspect-square rotate-3 bg-white p-3">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-blue" />
            <div className="text-[7px] font-bold uppercase tracking-[0.2em] text-navy">Urban Boutique</div>
          </div>
          <div className="mt-3 aspect-[4/3] bg-blue-soft" />
          <div className="display mt-2 text-sm leading-none text-navy">New arrivals</div>
          <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-navy/15" />
        </div>
      </motion.div>

      {/* Catalogue */}
      <motion.div {...enter(0.55)} style={{ x: x3, y: y3 }} className="absolute bottom-[16%] left-[16%] w-[50%] float-slow">
        <div className="sheet grid aspect-[4/3] rotate-2 grid-cols-2 bg-paper">
          <div className="border-r border-navy/10 p-3">
            <div className="text-[7px] font-bold uppercase tracking-[0.25em] text-blue">Studio 27</div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-navy/10" />
              ))}
            </div>
          </div>
          <div className="p-3">
            <div className="aspect-[4/5] bg-sky/50" />
            <div className="mt-2 h-1 w-3/4 rounded-full bg-navy/20" />
          </div>
        </div>
      </motion.div>

      {/* Visiting card */}
      <motion.div {...enter(0.7)} style={{ x: x4, y: y4 }} className="absolute bottom-[10%] right-[10%] w-[36%] float-fast">
        <div className="sheet relative aspect-[7/4] -rotate-6 bg-blue p-3 text-white">
          <div className="display text-base leading-none">Neighbourhood Cafe</div>
          <div className="mt-1 text-[7px] uppercase tracking-[0.2em] opacity-80">Est. 2026</div>
          <div className="absolute bottom-3 right-3 h-3 w-3 rounded-full border border-white/70" />
        </div>
      </motion.div>
    </div>
  );
});
