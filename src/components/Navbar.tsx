"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { mailtoLink, navLinks, site, whatsappLink } from "@/data/site";
import { easeOut } from "@/lib/motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <div
        className={`transition-[background-color,backdrop-filter,box-shadow] duration-500 ${
          scrolled && !open ? "bg-paper/80 shadow-[0_1px_0_0_rgba(6,43,99,0.08)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav
          className={`container-x flex items-center justify-between transition-[height] duration-500 ${
            scrolled ? "h-14 sm:h-16" : "h-20 sm:h-24"
          }`}
          aria-label="Primary"
        >
          <a href="#top" className="display text-xl font-semibold tracking-tight text-navy">
            Sushma<span className="text-blue">.</span>
          </a>

          <ul className="hidden items-center gap-10 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-underline text-[12px] font-semibold uppercase tracking-[0.18em] text-ink/80 hover:text-navy">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hidden items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-navy sm:inline-flex"
            >
              Let&apos;s talk <ArrowUpRight size={14} aria-hidden />
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-11 w-11 place-items-center text-navy lg:hidden"
            >
              <span className={`absolute h-px w-6 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-px w-6 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </nav>
      </div>

      {/* Fullscreen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 z-[-1] flex flex-col bg-navy pt-24 text-white lg:hidden"
          >
            <ul className="container-x flex flex-1 flex-col justify-center gap-2">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + 0.06 * i, duration: 0.6, ease: easeOut }}
                  className="overflow-hidden"
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline gap-4 py-2 text-[clamp(2.8rem,12vw,4.5rem)] font-medium"
                  >
                    <span className="font-sans text-xs tracking-[0.2em] text-sky">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="container-x border-t border-white/15 py-6 text-sm text-white/70"
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-light w-full" onClick={() => setOpen(false)}>
                Let&apos;s talk on WhatsApp <ArrowUpRight size={14} aria-hidden />
              </a>
              <div className="mt-5 flex flex-wrap justify-between gap-2">
                <a href={mailtoLink} className="hover:text-white">
                  {site.email}
                </a>
                <span>{site.location}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
