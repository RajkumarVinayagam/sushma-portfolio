"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X, MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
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

  // Escape to close, lock body scroll, move focus in, restore focus on close.
  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.dataset.modalOpen = "true";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        // Minimal focus trap.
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
          <button
            type="button"
            aria-label="Close project"
            onClick={onClose}
            className="absolute inset-0 bg-navy/70 backdrop-blur-sm"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: easeOut }}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-paper sm:rounded-3xl"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow transition-colors hover:bg-navy hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="grid overflow-y-auto md:grid-cols-12">
              {/* Visual */}
              <div className="md:sticky md:top-0 md:col-span-5 md:h-full [container-type:inline-size]">
                <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[520px]">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="group absolute inset-0">
                      <Mockup variant={project.mockup} palette={project.palette} />
                    </div>
                  )}
                </div>
              </div>

              {/* Case study */}
              <div className="p-6 sm:p-10 md:col-span-7">
                <ul className="flex flex-wrap gap-1.5" aria-label="Categories">
                  {project.categories.map((c) => (
                    <li key={c} className="rounded-full bg-navy/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy">
                      {c}
                    </li>
                  ))}
                  <li className="rounded-full border border-accent/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                    Concept project
                  </li>
                </ul>
                <h2 id="project-title" className="display mt-5 text-4xl font-medium text-navy sm:text-5xl">
                  {project.title}
                </h2>
                <p className="mt-2 text-muted">{project.summary}</p>

                <dl className="mt-10 space-y-8">
                  <Block label="Objective">{project.objective}</Block>
                  <Block label="Creative direction">{project.direction}</Block>
                  <Block label="Deliverables">
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {project.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2 rounded-lg border border-navy/10 bg-white px-3 py-2 text-sm font-medium text-navy">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </Block>
                  <Block label="Design process">
                    <ol className="space-y-3">
                      {project.process.map((step, i) => (
                        <li key={step} className="flex gap-4 text-sm leading-relaxed">
                          <span className="display shrink-0 text-lg text-blue">0{i + 1}</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </Block>
                  <Block label="Final concept">
                    <p className="display text-xl leading-snug text-navy sm:text-2xl">{project.concept}</p>
                  </Block>
                </dl>

                <div className="mt-10 border-t border-navy/10 pt-6">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <MessageCircle size={16} aria-hidden /> Want something like this?
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue">{label}</dt>
      <dd className="mt-3 text-base leading-relaxed text-ink/85">{children}</dd>
    </div>
  );
}
