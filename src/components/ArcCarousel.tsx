"use client";

import { useAnimationFrame } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { artLabels, projects, type MockupVariant } from "@/data/projects";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import Mockup from "./Mockup";

/** Concept pieces shown in the hero, in order. Every one belongs to a project in data/projects.ts. */
const picks: MockupVariant[] = [
  "bakery-poster",
  "boutique-feed",
  "cafe-menu",
  "essay-page",
  "bakery-status",
  "cafe-poster",
  "boutique-restock",
  "essay-quotes",
  "cafe-post",
  "bakery-pamphlet",
];

const cards = picks.flatMap((variant) => {
  const project = projects.find((p) => p.mockup === variant || p.gallery.includes(variant));
  return project ? [{ variant, project }] : [];
});

const GAP = 18;
const DRIFT = -34; // px per second, right to left
const radiusFor = (width: number) => Math.min(1050, Math.max(560, width * 0.66));
// Used for the server render; measured values replace them on mount.
const START_PITCH = 232 + GAP;
const START_RADIUS = radiusFor(1440);

/** Where a card sits on the inside of a cylinder, given its distance along the arc. */
function place(offset: number, radius: number) {
  const a = offset / radius;
  const x = radius * Math.sin(a);
  const z = radius * (1 - Math.cos(a));
  return { transform: `translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${(-a).toFixed(4)}rad)`, hidden: Math.abs(a) > 1.25 };
}

function wrap(i: number, pitch: number, scroll: number) {
  const total = cards.length * pitch;
  let o = (((i * pitch + scroll) % total) + total) % total;
  if (o > total / 2) o -= total;
  return o;
}

/**
 * Hero signature: the concept pieces stand on a curved wall that drifts slowly and can be
 * dragged. Decorative: the same projects are listed, with full text, in the Work section.
 */
export default function ArcCarousel() {
  const stage = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLAnchorElement | null)[]>([]);
  const reduce = usePrefersReducedMotion();
  const s = useRef({ scroll: 0, velocity: 0, dragging: false, lastX: 0, lastT: 0, moved: 0, pitch: START_PITCH, radius: START_RADIUS });

  const layout = useCallback(() => {
    const { scroll, pitch, radius } = s.current;
    els.current.forEach((el, i) => {
      if (!el) return;
      const p = place(wrap(i, pitch, scroll), radius);
      el.style.transform = p.transform;
      el.style.visibility = p.hidden ? "hidden" : "visible";
    });
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const card = els.current[0];
      if (card) s.current.pitch = card.offsetWidth + GAP;
      s.current.radius = radiusFor(el.offsetWidth);
      layout();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    const onMove = (e: PointerEvent) => {
      const st = s.current;
      if (!st.dragging) return;
      const dx = e.clientX - st.lastX;
      const dt = Math.max(1, e.timeStamp - st.lastT) / 1000;
      st.scroll += dx;
      st.moved += Math.abs(dx);
      st.velocity = dx / dt;
      st.lastX = e.clientX;
      st.lastT = e.timeStamp;
      layout();
    };
    const onUp = () => {
      s.current.dragging = false;
      el.style.cursor = "grab";
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [layout]);

  useAnimationFrame((_, delta) => {
    const st = s.current;
    if (st.dragging) return;
    const dt = Math.min(delta, 50) / 1000;
    const drift = reduce ? 0 : DRIFT;
    if (!drift && Math.abs(st.velocity) < 1) return;
    st.scroll += (drift + st.velocity) * dt;
    st.velocity *= Math.pow(0.05, dt); // momentum fades by about 95% each second
    layout();
  });

  return (
    <div
      ref={stage}
      aria-hidden="true"
      onPointerDown={(e) => {
        const st = s.current;
        st.dragging = true;
        st.moved = 0;
        st.velocity = 0;
        st.lastX = e.clientX;
        st.lastT = e.timeStamp;
        e.currentTarget.style.cursor = "grabbing";
      }}
      // A drag must not open the project under the pointer.
      onClickCapture={(e) => {
        if (s.current.moved > 6) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onDragStart={(e) => e.preventDefault()}
      className="relative h-[calc(var(--cw)*2.05)] w-full cursor-grab touch-pan-y select-none [--cw:clamp(150px,16vw,232px)] [perspective:1200px]"
    >
      <div className="absolute inset-0 [transform-style:preserve-3d]">
        {cards.map((c, i) => {
          const p = place(wrap(i, START_PITCH, 0), START_RADIUS);
          return (
            <Link
              key={c.variant}
              ref={(el) => {
                els.current[i] = el;
              }}
              href={`/work/${c.project.slug}`}
              tabIndex={-1}
              draggable={false}
              title={`${artLabels[c.variant]} · ${c.project.title} (concept)`}
              style={{
                transform: p.transform,
                visibility: p.hidden ? "hidden" : "visible",
                marginLeft: "calc(var(--cw) / -2)",
                marginTop: "calc(var(--cw) * -0.7)",
              }}
              className="absolute left-1/2 top-1/2 block aspect-[5/7] w-[var(--cw)] overflow-hidden rounded-[18px] bg-card shadow-[0_0_0_1px_rgba(13,13,12,0.07),0_30px_50px_-34px_rgba(13,13,12,0.55)] will-change-transform [backface-visibility:hidden]"
            >
              <Mockup variant={c.variant} palette={c.project.palette} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
