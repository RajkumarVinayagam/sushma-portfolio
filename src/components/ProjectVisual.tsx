import Image from "next/image";
import type { MockupVariant, Project } from "@/data/projects";
import Mockup from "./Mockup";

type Props = {
  project: Project;
  /** Mockup to draw when no real image is supplied. Defaults to the project's main mockup. */
  variant?: MockupVariant;
  /** Real artwork, if available. */
  image?: { src: string; alt: string };
  sizes?: string;
  /** Load eagerly (use only for the first visual on a page). */
  priority?: boolean;
};

/**
 * One project visual. Uses real artwork when a path is set in data/projects.ts and falls back
 * to the CSS concept mockup otherwise. Must be placed in a sized, `relative` parent; add the
 * `group` class to that parent to enable the mockup's hover movement.
 */
export default function ProjectVisual({ project, variant, image, sizes = "100vw", priority = false }: Props) {
  const real = image ?? (!variant && project.image ? { src: project.image, alt: project.imageAlt ?? project.title } : undefined);
  if (real) {
    // next/image lazy-loads by default and serves resized, modern formats.
    return <Image src={real.src} alt={real.alt} fill sizes={sizes} priority={priority} className="object-cover" />;
  }
  return <Mockup variant={variant ?? project.mockup} palette={project.palette} />;
}
