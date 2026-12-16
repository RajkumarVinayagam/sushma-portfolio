"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { isFictional, projects, type Project } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";
import { MaskReveal, Reveal, RevealLines } from "./Reveal";

/**
 * Editorial layout: each slot places a project differently so the gallery never reads as
 * a grid of identical cards. Slots repeat if more than six projects are added.
 */
type Slot = { wrap: string; ratio: string; layout: "feature" | "feature-reverse" | "stack" | "wide"; sizes: string };
const slots: Slot[] = [
  { wrap: "lg:col-span-12", ratio: "aspect-[4/5] sm:aspect-[16/10]", layout: "feature", sizes: "(min-width: 1024px) 62vw, 100vw" },
  { wrap: "lg:col-span-5", ratio: "aspect-[4/5]", layout: "stack", sizes: "(min-width: 1024px) 38vw, 100vw" },
  { wrap: "lg:col-span-6 lg:col-start-7 lg:mt-40", ratio: "aspect-square", layout: "stack", sizes: "(min-width: 1024px) 46vw, 100vw" },
  { wrap: "lg:col-span-12 lg:mt-8", ratio: "aspect-[4/5] sm:aspect-[4/3]", layout: "feature-reverse", sizes: "(min-width: 1024px) 55vw, 100vw" },
  { wrap: "lg:col-span-12", ratio: "aspect-[4/3] sm:aspect-[21/9]", layout: "wide", sizes: "100vw" },
  { wrap: "lg:col-span-6 lg:mt-24", ratio: "aspect-[4/3]", layout: "stack", sizes: "(min-width: 1024px) 46vw, 100vw" },
  { wrap: "lg:col-span-5 lg:col-start-8", ratio: "aspect-[3/4]", layout: "stack", sizes: "(min-width: 1024px) 38vw, 100vw" },
];

export default function Work() {
  // Cursor feedback: a "View" chip follows the pointer over project visuals (mouse only).
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 28, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 300, damping: 28, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <section id="work" className="py-28 sm:py-36 lg:py-44" aria-labelledby="work-heading" onPointerMove={onMove}>
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow-clay">(02) Selected work</p>
            </Reveal>
            <h2 id="work-heading" className="h-section mt-6">
              <RevealLines lines={["A selection of things", <span key="a" className="italic text-clay">I&apos;ve created.</span>]} />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:pb-3">
            <p className="text-base leading-relaxed text-ink/75">
              Experiments, concepts and creative explorations across visual communication and digital
              content.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone">
              These are self-initiated concept projects. The businesses are fictional and none of the
              work was commissioned by a client.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-x-8 gap-y-20 lg:mt-24 lg:grid-cols-12 lg:gap-y-28">
          {projects.map((p, i) => (
            <li key={p.slug} className={slots[i % slots.length].wrap}>
              <ProjectItem project={p} index={i} slot={slots[i % slots.length]} onHover={setHovering} />
            </li>
          ))}
        </ol>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        animate={{ scale: hovering ? 1 : 0, opacity: hovering ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block"
      >
        <span className="-ml-10 -mt-10 grid h-20 w-20 place-items-center rounded-full bg-ink text-[10px] font-medium uppercase tracking-[0.2em] text-ivory">
          View
        </span>
      </motion.div>
    </section>
  );
}

function ProjectItem({ project, index, slot, onHover }: { project: Project; index: number; slot: Slot; onHover: (v: boolean) => void }) {
  const number = String(index + 1).padStart(2, "0");
  const meta = (
    <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-clay-deep">{number}</span>
      <span className="h-px w-6 bg-ink/25" aria-hidden />
      <span>{project.categories.join(" · ")}</span>
    </p>
  );
  const concept = (
    <p className="eyebrow mt-4">
      {isFictional(project) ? `Self-initiated concept · ${project.business} (fictional)` : "Self-initiated personal project"}
    </p>
  );
  const view = (
    <span className="link-line mt-6 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-ink">
      View project <ArrowUpRight size={14} aria-hidden className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </span>
  );
  const visual = (
    <MaskReveal className={`relative w-full ${slot.ratio}`}>
      <div
        className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
        onPointerLeave={() => onHover(false)}
      >
        <ProjectVisual project={project} sizes={slot.sizes} />
      </div>
    </MaskReveal>
  );
  const title = (size: string) => (
    <h3 className={`display ${size} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2`}>{project.title}</h3>
  );

  const body =
    slot.layout === "feature" ? (
      <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">{visual}</div>
        <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
          {meta}
          <div className="mt-4">{title("text-[clamp(2.4rem,4.6vw,4.5rem)]")}</div>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-ink/75">{project.overview}</p>
          {concept}
          {view}
        </Reveal>
      </div>
    ) : slot.layout === "feature-reverse" ? (
      <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:order-2 lg:col-span-7 lg:col-start-6">{visual}</div>
        <Reveal delay={0.1} className="lg:order-1 lg:col-span-4 lg:row-start-1 lg:pb-2">
          {meta}
          <div className="mt-4">{title("text-[clamp(2.4rem,4.6vw,4.5rem)]")}</div>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-ink/75">{project.overview}</p>
          {concept}
          {view}
        </Reveal>
      </div>
    ) : slot.layout === "wide" ? (
      <div>
        {visual}
        <Reveal delay={0.1} className="mt-6 grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {meta}
            <div className="mt-4">{title("text-[clamp(2.4rem,4.6vw,4.5rem)]")}</div>
          </div>
          <div className="lg:col-span-4 lg:col-start-8 lg:pt-8">
            <p className="text-base leading-relaxed text-ink/75">{project.overview}</p>
            {concept}
            {view}
          </div>
        </Reveal>
      </div>
    ) : (
      <div>
        {visual}
        <Reveal delay={0.1} className="mt-6">
          {meta}
          <div className="mt-4">{title("text-[clamp(2rem,3.4vw,3.2rem)]")}</div>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75">{project.overview}</p>
          {concept}
          {view}
        </Reveal>
      </div>
    );

  return (
    <Link href={`/work/${project.slug}`} className="group block" aria-label={`View project: ${project.title}`}>
      {body}
    </Link>
  );
}
