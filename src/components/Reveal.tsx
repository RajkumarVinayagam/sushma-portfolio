"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

type Props = HTMLMotionProps<"div"> & {
  /** Stagger index — multiplies the delay. */
  index?: number;
};

/** Fades and lifts children into view the first time they scroll on screen. */
export default function Reveal({ index = 0, children, ...rest }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
