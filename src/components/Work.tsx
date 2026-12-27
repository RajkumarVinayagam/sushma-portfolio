import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { isFictional, projects, type Project } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";
import { Reveal, RevealLines } from "./Reveal";

/** Bento rhythm: wide, narrow / narrow, wide. Repeats if more projects are added. */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
const sizes = ["(min-width: 1024px) 56vw, 100vw", "(min-width: 1024px) 40vw, 100vw", "(min-width: 1024px) 40vw, 100vw", "(min-width: 1024px) 56vw, 100vw"];

export default function Work() {
  return (
    <section id="work" className="relative z-10 -mt-10 rounded-t-[32px] bg-ivory py-24 sm:rounded-t-[40px] sm:py-32 lg:py-40" aria-labelledby="work-heading">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow-clay">(02) Selected work</p>
            </Reveal>
            <h2 id="work-heading" className="h-section mt-5">
              <RevealLines
                lines={[
                  "A selection of things",
                  <em key="a" className="serif text-clay">
                    I&apos;ve created.
                  </em>,
                ]}
              />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
            <p className="text-base leading-relaxed text-ink/75">
              Practice briefs in print, social media and editorial layout. Each one starts from a
              one-line problem and ends in a finished set of pieces.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone">
              These are self-initiated concept projects. The businesses are fictional and none of the
              work was commissioned by a client.
            </p>
          </Reveal>
        </div>

        <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {projects.map((p, i) => (
            <li key={p.slug} className={spans[i % spans.length]}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <ProjectCard project={p} index={i} sizes={sizes[i % sizes.length]} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, sizes }: { project: Project; index: number; sizes: string }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      aria-label={`View project: ${project.title}`}
      className="group flex h-full flex-col rounded-[28px] border border-ink/[0.08] bg-card p-2 transition-shadow duration-500 hover:shadow-[0_30px_60px_-36px_rgba(13,13,12,0.45)]"
    >
      <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[22px] sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(320px,31vw,440px)]">
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
          <ProjectVisual project={project} sizes={sizes} />
        </div>
        <span className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-card text-ink shadow-[0_4px_14px_rgba(13,13,12,0.14)] transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight size={17} aria-hidden />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-5 pt-5 sm:px-6 sm:pb-6">
        <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-clay-deep">{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-5 bg-ink/25" aria-hidden />
          <span>{project.categories.join(" · ")}</span>
        </p>
        <h3 className="mt-3 text-[clamp(1.7rem,2.5vw,2.3rem)] font-medium leading-[1.02] tracking-[-0.04em]">{project.title}</h3>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">{project.overview}</p>
        <p className="mt-auto pt-6">
          <span className="chip">
            {isFictional(project) ? `Self-initiated concept · ${project.business} (fictional)` : "Self-initiated personal project"}
          </span>
        </p>
      </div>
    </Link>
  );
}
