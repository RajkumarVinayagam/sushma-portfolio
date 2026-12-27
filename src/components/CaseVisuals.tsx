"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { artLabels, type MockupVariant, type Project } from "@/data/projects";
import { easeOut } from "@/lib/motion";
import ProjectVisual from "./ProjectVisual";
import { MaskReveal, Reveal } from "./Reveal";

type Item = { key: string; caption: string; variant?: MockupVariant; image?: { src: string; alt: string } };

/** Real images replace the CSS mockups as soon as they are added in data/projects.ts. */
function buildItems(p: Project): Item[] {
  if (p.images?.length) return p.images.map((img) => ({ key: img.src, caption: img.alt, image: img }));
  const main: Item = p.image
    ? { key: p.image, caption: p.imageAlt ?? p.title, image: { src: p.image, alt: p.imageAlt ?? p.title } }
    : { key: "main", caption: artLabels[p.mockup], variant: p.mockup };
  return [main, ...p.gallery.map((v, i) => ({ key: `${v}-${i}`, caption: artLabels[v], variant: v }))];
}

/** "Final designs" and "Supporting applications" with a shared lightbox. */
export default function CaseVisuals({ project }: { project: Project }) {
  const items = buildItems(project);
  const count = items.length;
  const [first, ...rest] = items;
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)), [count]);

  const tile = (item: Item, index: number, ratio: string, sizes: string) => (
    <figure>
      <MaskReveal className={`relative w-full rounded-[24px] ${ratio}`}>
        <button
          type="button"
          onClick={() => setOpen(index)}
          aria-label={`Enlarge: ${item.caption}`}
          className="group absolute inset-0 block cursor-zoom-in overflow-hidden"
        >
          <span className="absolute inset-0 block transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
            <ProjectVisual project={project} variant={item.variant} image={item.image} sizes={sizes} />
          </span>
          <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-card text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Expand size={15} aria-hidden />
          </span>
        </button>
      </MaskReveal>
      <figcaption className="eyebrow mt-3 flex justify-between gap-4">
        <span>
          Fig. {String(index + 1).padStart(2, "0")} — {item.caption}
        </span>
        <span>Concept</span>
      </figcaption>
    </figure>
  );

  return (
    <>
      <section className="container-x py-16 lg:py-24" aria-labelledby="final-heading">
        <Reveal className="mb-8 flex items-baseline justify-between gap-6 border-t border-ink/12 pt-5">
          <h2 id="final-heading" className="eyebrow-clay">
            (07) Final designs
          </h2>
          <p className="eyebrow">Select an image to enlarge</p>
        </Reveal>
        {tile(first, 0, "aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9]", "100vw")}
      </section>

      <section className="container-x pb-16 lg:pb-24" aria-labelledby="applications-heading">
        <Reveal className="mb-8 border-t border-ink/12 pt-5">
          <h2 id="applications-heading" className="eyebrow-clay">
            (08) Supporting applications
          </h2>
        </Reveal>
        <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          {rest.map((item, i) => (
            <div key={item.key} className={i % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-20"}>
              {tile(item, i + 1, i % 2 === 0 ? "aspect-[4/3]" : "aspect-[4/5]", "(min-width: 1024px) 55vw, 100vw")}
            </div>
          ))}
        </div>

        <Reveal className="mt-16 grid gap-x-8 gap-y-6 lg:mt-24 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-4">What the set includes</p>
          <ul className="border-t border-ink/12 lg:col-span-7 lg:col-start-6">
            {project.deliverables.map((d, i) => (
              <li key={d} className="flex items-baseline gap-6 border-b border-ink/12 py-4">
                <span className="eyebrow w-5 shrink-0">0{i + 1}</span>
                <span className="text-[clamp(1.25rem,2vw,1.7rem)] font-medium leading-tight tracking-[-0.03em]">{d}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Lightbox project={project} items={items} index={open} onClose={close} onStep={step} />
    </>
  );
}

function Lightbox({
  project,
  items,
  index,
  onClose,
  onStep,
}: {
  project: Project;
  items: Item[];
  index: number | null;
  onClose: () => void;
  onStep: (d: number) => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.dataset.modalOpen = "true";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "Tab" && panel.current) {
        // Keep focus inside the dialog.
        const f = panel.current.querySelectorAll<HTMLElement>("button");
        const firstEl = f[0];
        const lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      delete document.body.dataset.modalOpen;
      previous?.focus();
    };
  }, [isOpen, onClose, onStep]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title}: ${item.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[80] flex flex-col bg-ink/[0.98] text-ivory"
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="eyebrow-light">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} — {item.caption}
            </p>
            <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30 transition-colors duration-300 hover:bg-ivory hover:text-ink">
              <X size={18} aria-hidden />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center px-4 sm:px-8" onClick={onClose}>
            <AnimatePresence mode="wait">
              <motion.div
                key={item.key}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: easeOut }}
                onClick={(e) => e.stopPropagation()}
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-[18px] max-w-[min(100%,calc((100dvh-11rem)*0.8))] sm:aspect-[4/3] sm:max-w-[min(100%,calc((100dvh-11rem)*1.333))]"
              >
                <ProjectVisual project={project} variant={item.variant} image={item.image} sizes="100vw" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-3 px-5 py-5">
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous image" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30 transition-colors duration-300 hover:bg-ivory hover:text-ink">
              <ArrowLeft size={16} aria-hidden />
            </button>
            <button type="button" onClick={() => onStep(1)} aria-label="Next image" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30 transition-colors duration-300 hover:bg-ivory hover:text-ink">
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
