"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Project } from "@/data/projects";
import Mockup from "./Mockup";

export type CardLayout = "wide" | "wide-reverse" | "tall" | "standard";

type Props = {
  project: Project;
  index: number;
  layout: CardLayout;
  onOpen: (project: Project) => void;
};

const aspect: Record<CardLayout, string> = {
  wide: "aspect-[4/3] lg:aspect-[16/11]",
  "wide-reverse": "aspect-[4/3] lg:aspect-[16/11]",
  tall: "aspect-[4/5]",
  standard: "aspect-[4/3]",
};

export default function ProjectCard({ project, index, layout, onOpen }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);

  // "View" chip that follows the cursor over the visual.
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const sx = useSpring(cx, { stiffness: 300, damping: 30 });
  const sy = useSpring(cy, { stiffness: 300, damping: 30 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
  };

  const isWide = layout === "wide" || layout === "wide-reverse";
  const number = String(index + 1).padStart(2, "0");

  const visual = (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      className={`group relative w-full overflow-hidden bg-paper-2 ${aspect[layout]}`}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.title}
          fill
          sizes={isWide ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 45vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
          <Mockup variant={project.mockup} palette={project.palette} business={project.business} />
        </div>
      )}
      <motion.span
        aria-hidden
        style={{ x: sx, y: sy }}
        animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute left-0 top-0 z-10 -translate-x-1/2 -translate-y-1/2 bg-navy px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
      >
        View
      </motion.span>
    </div>
  );

  const text = (
    <div className={`flex flex-col ${isWide ? "justify-end lg:pb-2" : "mt-5"}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="label-blue whitespace-nowrap">Project {number}</span>
        <span className="h-px w-8 bg-navy/20" />
        <span className="label whitespace-nowrap">{project.categories.join(" · ")}</span>
      </div>
      <h3 className={`display mt-3 font-medium text-navy ${isWide ? "text-[clamp(2.2rem,4.5vw,4rem)]" : "text-3xl sm:text-4xl"}`}>
        {project.title}
      </h3>
      <p className="mt-2 text-sm text-muted">
        {project.business} · {project.summary}
      </p>
      {isWide && (
        <ul className="mt-6 hidden flex-wrap gap-x-5 gap-y-1 lg:flex">
          {project.deliverables.map((d) => (
            <li key={d} className="text-sm text-navy">
              <span className="mr-2 text-blue">—</span>
              {d}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`Open case study: ${project.title}`}
      className={`block w-full text-left ${isWide ? "grid gap-6 lg:grid-cols-12 lg:gap-10" : ""}`}
    >
      {layout === "wide-reverse" ? (
        <>
          <div className="lg:col-span-4 lg:order-1">{text}</div>
          <div className="lg:col-span-8 lg:order-2">{visual}</div>
        </>
      ) : layout === "wide" ? (
        <>
          <div className="lg:col-span-8">{visual}</div>
          <div className="lg:col-span-4">{text}</div>
        </>
      ) : (
        <>
          {visual}
          {text}
        </>
      )}
    </button>
  );
}
