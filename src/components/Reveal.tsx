"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easeOut, viewportOnce } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in seconds. */
  delay?: number;
  /** Animate on mount instead of when scrolled into view (for above-the-fold content). */
  immediate?: boolean;
};

/** Fade-and-rise used for text blocks. */
export function Reveal({ children, className = "", delay = 0, immediate = false }: RevealProps) {
  const target = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      {...(immediate ? { animate: target } : { whileInView: target, viewport: viewportOnce })}
      transition={{ duration: 0.9, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Image mask: the visual is uncovered from the bottom while it settles from a slight zoom. */
export function MaskReveal({ children, className = "", delay = 0, immediate = false }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  const shown = { clipPath: "inset(0% 0% 0% 0%)" };
  const inner = { scale: 1 };
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      {...(immediate ? { animate: shown } : { whileInView: shown, viewport: viewportOnce })}
      transition={{ duration: 1.2, ease: easeOut, delay }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.15 }}
        {...(immediate ? { animate: inner } : { whileInView: inner, viewport: viewportOnce })}
        transition={{ duration: 1.6, ease: easeOut, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

type LinesProps = {
  /** Each entry is one visual line of the headline. */
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  immediate?: boolean;
};

/** Staggered headline: every line slides up from behind its own mask. */
export function RevealLines({ lines, className = "", lineClassName = "", delay = 0, immediate = false }: LinesProps) {
  return (
    <span className={`block ${className}`}>
      {lines.map((line, i) => {
        const target = { y: "0%" };
        return (
          // Padding/negative margin keeps descenders and italics from being clipped by the mask.
          <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em] pr-[0.08em]">
            <motion.span
              className={`block ${lineClassName}`}
              initial={{ y: "110%" }}
              {...(immediate ? { animate: target } : { whileInView: target, viewport: viewportOnce })}
              transition={{ duration: 1.1, ease: easeOut, delay: delay + i * 0.09 }}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
