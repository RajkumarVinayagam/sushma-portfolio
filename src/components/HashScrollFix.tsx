"use client";

import { useEffect } from "react";

/**
 * Makes section links such as "/#contact" always land on their section from the home page.
 * The router alone misses two cases: it does nothing when the address already ends in that
 * hash (open Contact, scroll away, press Contact again), and its jump to "#top" can stop
 * part-way. The router still updates the address; this only finishes the scroll.
 */
export default function HashScrollFix() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="/#"]');
      if (!link || window.location.pathname !== "/") return;
      const target = document.getElementById(link.getAttribute("href")!.slice(2));
      if (!target) return;
      // Wait for the router's own handling of the click, then scroll.
      window.setTimeout(() => target.scrollIntoView(), 60);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
