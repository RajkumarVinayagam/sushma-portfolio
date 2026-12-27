"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mailtoLink, navLinks, site } from "@/data/site";
import { easeOut } from "@/lib/motion";

/** Floating pill navigation. The dark pill slides to the section in view. */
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

  // Mobile menu: lock scroll, close on Escape and when the window grows to desktop width.
  useEffect(() => {
    if (!open) return;
    document.body.dataset.modalOpen = "true";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      // Keep keyboard focus on the menu button and the menu's links while it is open.
      const items = [...document.querySelectorAll<HTMLElement>('button[aria-controls="mobile-menu"], #mobile-menu a')];
      if (!items.length) return;
      const at = items.indexOf(document.activeElement as HTMLElement);
      const next = at === -1 ? 0 : (at + (e.shiftKey ? -1 : 1) + items.length) % items.length;
      e.preventDefault();
      items[next].focus();
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      delete document.body.dataset.modalOpen;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
        <div className="container-x">
          <nav
            aria-label="Primary"
            className={`pointer-events-auto flex h-14 items-center justify-between rounded-full border bg-card/80 pl-5 pr-2 backdrop-blur-xl transition-[box-shadow,border-color] duration-500 sm:pl-6 ${
              scrolled || open ? "border-ink/10 shadow-[0_10px_34px_-18px_rgba(13,13,12,0.4)]" : "border-ink/[0.07]"
            }`}
          >
            <Link href="/#top" onClick={() => setOpen(false)} className="flex h-11 items-center gap-2 whitespace-nowrap text-[15px] font-semibold tracking-[-0.03em] text-ink">
              {site.name}
              <span className="text-[13px] font-normal tracking-[-0.01em] text-stone">/ Personal Portfolio</span>
            </Link>

            <ul className="hidden items-center lg:flex">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <Link
                    href={l.href}
                    aria-current={active === l.id ? "true" : undefined}
                    className={`relative block rounded-full px-4 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                      active === l.id ? "text-ivory" : "text-ink/65 hover:text-ink"
                    }`}
                  >
                    {active === l.id && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.5, ease: easeOut }} />
                    )}
                    <span className="relative">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-1.5">
              <Link href="/#contact" onClick={() => setOpen(false)} className="hidden h-10 items-center gap-2.5 rounded-full bg-ink pl-4 pr-1.5 text-[14px] font-medium tracking-[-0.01em] text-ivory transition-colors duration-300 hover:bg-ink-soft sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-clay-soft" aria-hidden />
                Open to projects
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ivory text-ink">
                  <ArrowUpRight size={14} aria-hidden />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative grid h-11 w-11 place-items-center rounded-full bg-ink/[0.06] lg:hidden"
              >
                <span className={`absolute h-[1.5px] w-[18px] bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3.5px]"}`} />
                <span className={`absolute h-[1.5px] w-[18px] bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3.5px]"}`} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-ink/35 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="fixed inset-x-3 top-[4.75rem] z-40 origin-top rounded-[28px] border border-ink/10 bg-card p-3 shadow-[0_30px_60px_-30px_rgba(13,13,12,0.5)] sm:inset-x-8 sm:top-[5.25rem] lg:hidden"
            >
              <ul>
                {navLinks.map((l, i) => (
                  <li key={l.id}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active === l.id ? "true" : undefined}
                      className={`flex items-center justify-between rounded-[18px] px-4 py-3.5 ${active === l.id ? "bg-ink text-ivory" : "text-ink"}`}
                    >
                      <span className="text-[1.6rem] font-medium leading-none tracking-[-0.04em]">{l.label}</span>
                      <span className={`text-[11px] font-medium tracking-[0.18em] ${active === l.id ? "text-ivory/60" : "text-stone"}`}>0{i + 1}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex flex-col gap-1 rounded-[18px] bg-ivory px-4 py-4 text-sm text-ink">
                <a href={mailtoLink} className="break-all underline underline-offset-4">
                  {site.email}
                </a>
                <span className="text-stone">{site.location}</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
