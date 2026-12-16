"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mailtoLink, navLinks, site } from "@/data/site";
import { easeOut } from "@/lib/motion";

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string>("top");
  // On case-study pages the "Work" link is the active one.
  const active = onHome ? section : "work";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section indicator (home page only).
  useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSection(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const l of navLinks) {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [onHome]);

  // Mobile menu: lock scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    document.body.dataset.modalOpen = "true";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      delete document.body.dataset.modalOpen;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled && !open ? "border-b border-ink/10 bg-ivory/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between lg:h-[4.5rem]">
          <Link href="/#top" onClick={() => setOpen(false)} className="flex items-baseline gap-2 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-ink sm:text-[12px] sm:tracking-[0.2em]">
            {site.name}
            <span className="text-stone">/ Personal Portfolio</span>
          </Link>

          <div className="hidden items-center gap-9 lg:flex">
            <ul className="flex items-center gap-8">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <Link
                    href={l.href}
                    aria-current={active === l.id ? "true" : undefined}
                    className={`relative py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                      active === l.id ? "text-ink" : "text-stone hover:text-ink"
                    }`}
                  >
                    {l.label}
                    {active === l.id && (
                      <motion.span layoutId="nav-active" className="absolute inset-x-0 -bottom-0.5 h-px bg-clay" transition={{ duration: 0.5, ease: easeOut }} />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/#contact" className="flex items-center gap-2.5 rounded-full border border-ink/20 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-ivory">
              <span className="h-1.5 w-1.5 rounded-full bg-clay" aria-hidden />
              Open to projects
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative -mr-2 grid h-11 w-11 place-items-center lg:hidden"
          >
            <span className={`absolute h-px w-6 bg-ink transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-px w-6 bg-ink transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="fixed inset-0 z-40 flex flex-col bg-beige px-5 pb-8 pt-24 sm:px-8 lg:hidden"
          >
            <ul className="flex flex-1 flex-col justify-center">
              {navLinks.map((l, i) => (
                <li key={l.id} className="overflow-hidden border-b border-ink/15">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: easeOut, delay: 0.15 + i * 0.06 }}
                  >
                    <Link href={l.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-3">
                      <span className={`display text-[clamp(2.6rem,13vw,4rem)] ${active === l.id ? "italic text-clay-deep" : "text-ink"}`}>{l.label}</span>
                      <span className="eyebrow">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-1 text-sm text-ink">
              <a href={mailtoLink} className="break-all underline underline-offset-4">
                {site.email}
              </a>
              <span className="text-stone">{site.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
