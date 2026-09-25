"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { projects, type Project } from "@/data/projects";
import { whatsappLink } from "@/data/site";
import { easeOut } from "@/lib/motion";
import Mockup from "./Mockup";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.dataset.modalOpen = "true";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      delete document.body.dataset.modalOpen;
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  const number = project ? String(projects.indexOf(project) + 1).padStart(2, "0") : "";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button type="button" aria-label="Close case study" onClick={onClose} className="absolute inset-0 bg-navy-deep/80 backdrop-blur-sm" />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            initial={{ y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 32, opacity: 0 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="relative flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden bg-paper sm:max-h-[90dvh]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center bg-navy text-white transition-colors hover:bg-blue"
            >
              <X size={20} />
            </button>

            <div className="overflow-y-auto">
              {/* Header */}
              <header className="container-x !max-w-none border-b border-navy/10 pb-8 pt-8 sm:pt-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="label-blue">Project {number}</span>
                  <span className="h-px w-8 bg-navy/20" />
                  <span className="label">{project.categories.join(" · ")}</span>
                  <span className="border border-navy/30 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-navy">
                    Concept project
                  </span>
                </div>
                <h2 id="project-title" className="display mt-5 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] font-medium text-navy">
                  {project.title}
                </h2>
                <p className="mt-3 text-muted">
                  For {project.business} — {project.summary}
                </p>
              </header>

              {/* Main visual */}
              <div className="group relative aspect-[16/10] w-full sm:aspect-[21/9]">
                {project.image ? (
                  <Image src={project.image} alt={project.imageAlt ?? project.title} fill sizes="100vw" className="object-cover" priority />
                ) : (
                  <Mockup variant={project.mockup} palette={project.palette} business={project.business} />
                )}
              </div>

              {/* Brief / Idea */}
              <div className="container-x !max-w-none grid gap-10 py-10 md:grid-cols-12 sm:py-14">
                <div className="md:col-span-5">
                  <p className="label-blue">The brief</p>
                  <p className="mt-4 text-lg leading-relaxed text-ink/85">{project.brief}</p>
                </div>
                <div className="md:col-span-7">
                  <p className="label-blue">The idea</p>
                  <p className="display mt-4 text-[clamp(1.4rem,2.6vw,2.1rem)] leading-snug text-navy">{project.idea}</p>
                </div>
              </div>

              {/* Deliverables */}
              <div className="container-x !max-w-none border-t border-navy/10 py-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-baseline">
                  <p className="label-blue md:w-40 md:shrink-0">Deliverables</p>
                  <ul className="flex flex-wrap gap-x-8 gap-y-2">
                    {project.deliverables.map((d) => (
                      <li key={d} className="text-sm font-medium text-navy">
                        <span className="mr-2 text-blue">—</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Design gallery */}
              <div className="container-x !max-w-none border-t border-navy/10 py-10">
                <p className="label-blue">Design</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.images?.length
                    ? project.images.map((img) => (
                        <div key={img.src} className="relative aspect-[4/3] overflow-hidden bg-paper-2">
                          <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                        </div>
                      ))
                    : project.gallery.map((v, i) => (
                        <div key={`${v}-${i}`} className="group relative aspect-[4/3] overflow-hidden">
                          <Mockup variant={v} palette={project.palette} business={project.business} />
                        </div>
                      ))}
                </div>
              </div>

              <div className="container-x !max-w-none flex flex-col gap-4 border-t border-navy/10 py-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted">Need something like this for your business?</p>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Start a project <ArrowUpRight size={14} aria-hidden />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
