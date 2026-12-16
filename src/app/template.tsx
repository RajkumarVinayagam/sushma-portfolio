"use client";

import { motion } from "framer-motion";

/**
 * Page transition. A template re-mounts on every navigation, so each page fades in.
 * Opacity only: a transform here would break the fixed navigation inside it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} className="flex flex-1 flex-col">
      {children}
    </motion.div>
  );
}
