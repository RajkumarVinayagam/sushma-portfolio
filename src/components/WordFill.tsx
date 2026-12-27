"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/** A statement whose words fill from muted to full strength, in reading order, as it scrolls into view. */
export default function WordFill({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 48%"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) =>
          reduce ? (
            <span key={i}>{w} </span>
          ) : (
            // Each word overlaps the next three, which gives the fill a soft leading edge.
            <Word key={i} progress={scrollYProgress} from={i / words.length} to={Math.min(1, (i + 3) / words.length)}>
              {w}
            </Word>
          ),
        )}
      </span>
    </p>
  );
}

function Word({ children, progress, from, to }: { children: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, to], [0.26, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.24em] inline-block">
      {children}
    </motion.span>
  );
}
