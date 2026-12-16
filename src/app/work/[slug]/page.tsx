import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseVisuals from "@/components/CaseVisuals";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectVisual from "@/components/ProjectVisual";
import { MaskReveal, Reveal, RevealLines } from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import { getProject, isFictional, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Only the projects in data/projects.ts exist; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title} (concept project)`;
  return {
    title,
    description: project.overview,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title, description: project.overview, url: `/work/${project.slug}`, type: "article" },
  };
}

const swatchNames = ["Background", "Text", "Accent"] as const;

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const number = String(index + 1).padStart(2, "0");
  const total = String(projects.length).padStart(2, "0");
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const fictional = isFictional(project);
  const swatches = [project.palette.bg, project.palette.ink, project.palette.accent];

  const meta = [
    { k: "Type", v: fictional ? "Self-initiated concept" : "Self-initiated personal project" },
    { k: "Made for", v: fictional ? `${project.business} (fictional business)` : "Personal practice" },
    { k: "Category", v: project.categories.join(", ") },
    { k: "Scope", v: project.summary },
  ];

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <article id="top">
          {/* 01 Cover */}
          <header className="container-x pt-28 lg:pt-36">
            <Reveal immediate className="flex flex-wrap items-center justify-between gap-4">
              <Link href="/#work" className="group inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-ink">
                <ArrowLeft size={14} aria-hidden className="transition-transform duration-500 group-hover:-translate-x-1" />
                All work
              </Link>
              <p className="eyebrow">
                Project {number} / {total}
              </p>
            </Reveal>

            <div className="mt-10 lg:mt-14">
              <Reveal immediate delay={0.1}>
                <p className="inline-block rounded-full border border-clay-deep/50 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-clay-deep">
                  {fictional ? "Self-initiated concept project" : "Self-initiated personal project"}
                </p>
              </Reveal>
              <h1 className="display mt-6 max-w-[14ch] text-[clamp(3rem,10vw,10rem)] leading-[0.9]">
                <RevealLines immediate delay={0.2} lines={[project.title]} />
              </h1>
            </div>

            <Reveal immediate delay={0.5}>
              <dl className="mt-12 grid gap-x-8 gap-y-5 border-t border-ink/15 py-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
                {meta.map((m) => (
                  <div key={m.k}>
                    <dt className="eyebrow">{m.k}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink">{m.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </header>

          <MaskReveal immediate delay={0.4} className="group relative mt-4 aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
            <ProjectVisual project={project} sizes="100vw" priority />
          </MaskReveal>

          {/* 02 Overview */}
          <section className="container-x grid gap-x-8 gap-y-6 py-20 lg:grid-cols-12 lg:py-32" aria-labelledby="overview-heading">
            <Reveal className="lg:col-span-3">
              <h2 id="overview-heading" className="eyebrow-clay">
                (01) Overview
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8 lg:col-start-5">
              <p className="display text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.08]">{project.overview}</p>
            </Reveal>
          </section>

          {/* 03–05 Brief, objective, audience */}
          <section className="container-x pb-20 lg:pb-32" aria-label="Brief, objective and audience">
            <div className="grid gap-x-8 gap-y-12 border-t border-ink/15 pt-10 lg:grid-cols-12">
              {[
                { n: "(02)", t: "Creative brief", body: project.brief, span: "lg:col-span-5" },
                { n: "(03)", t: "Objective", body: project.objective, span: "lg:col-span-3 lg:col-start-7" },
                { n: "(04)", t: "Target audience", body: project.audience, span: "lg:col-span-3" },
              ].map((b, i) => (
                <Reveal key={b.t} delay={i * 0.08} className={b.span}>
                  <h2 className="eyebrow-clay">
                    {b.n} {b.t}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-[17px]">{b.body}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 06 Creative concept */}
          <section className="bg-beige py-24 lg:py-36" aria-labelledby="concept-heading">
            <div className="container-x grid gap-x-8 gap-y-8 lg:grid-cols-12">
              <Reveal className="lg:col-span-3">
                <h2 id="concept-heading" className="eyebrow-clay">
                  (05) Creative concept
                </h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-9">
                <p className="display text-[clamp(2rem,4.6vw,4.2rem)] italic leading-[1.06]">{project.concept}</p>
              </Reveal>
            </div>
          </section>

          {/* 07 Design direction + 08 Typography and colours */}
          <section className="container-x py-20 lg:py-32" aria-labelledby="direction-heading">
            <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <h2 id="direction-heading" className="eyebrow-clay">
                  (06) Design direction
                </h2>
                <p className="display mt-6 text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.15]">{project.direction}</p>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pt-10">
                <p className="text-base leading-relaxed text-ink/80 sm:text-[17px]">{project.approach}</p>
              </Reveal>
            </div>

            <div className="mt-20 grid gap-x-8 gap-y-10 border-t border-ink/15 pt-10 lg:mt-28 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <h2 className="eyebrow-clay">Typography and colours</h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-ink/80 sm:text-[17px]">{project.typography}</p>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
                <ul className="grid grid-cols-3" aria-label="Colour palette">
                  {swatches.map((hex, i) => (
                    <li key={`${hex}-${i}`}>
                      <div className="aspect-square w-full border border-ink/10 sm:aspect-[4/3]" style={{ background: hex }} />
                      <p className="eyebrow mt-3">{swatchNames[i]}</p>
                      <p className="mt-0.5 text-sm text-ink">{hex.toUpperCase()}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 grid grid-cols-2 gap-8 border-t border-ink/15 pt-8" aria-hidden="true">
                  <div>
                    <p className="display text-7xl leading-none sm:text-8xl">Aa</p>
                    <p className="eyebrow mt-3">Serif — headlines</p>
                  </div>
                  <div>
                    <p className="text-7xl font-medium leading-none tracking-tight sm:text-8xl">Aa</p>
                    <p className="eyebrow mt-3">Sans-serif — details</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* 09 Final designs + 10 Supporting applications (with lightbox) */}
          <CaseVisuals project={project} />

          {/* 11 Closing summary */}
          <section className="bg-ink py-24 text-ivory lg:py-36" aria-labelledby="summary-heading">
            <div className="container-x grid gap-x-8 gap-y-8 lg:grid-cols-12">
              <Reveal className="lg:col-span-3">
                <h2 id="summary-heading" className="eyebrow text-clay-soft">
                  (09) Closing summary
                </h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-8 lg:col-start-5">
                <p className="display text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.1]">{project.outcome}</p>
                <p className="mt-8 max-w-xl text-sm leading-relaxed text-ivory/60">
                  {fictional
                    ? "This is a self-initiated concept. The business is fictional, the work was not commissioned, and no results are claimed for it."
                    : "This is self-initiated personal work. It was not commissioned and no results are claimed for it."}
                </p>
                <Link href="/#contact" className="btn-line-light mt-8">
                  Discuss a similar project <ArrowUpRight size={14} aria-hidden />
                </Link>
              </Reveal>
            </div>
          </section>

          {/* 12 Previous / next */}
          <nav aria-label="More projects" className="bg-ink text-ivory">
            <div className="container-x grid border-t border-ivory/15 sm:grid-cols-2">
              <Link href={`/work/${prev.slug}`} className="group flex flex-col gap-4 border-b border-ivory/15 py-10 sm:border-b-0 sm:border-r sm:pr-8 lg:py-16">
                <span className="eyebrow-light inline-flex items-center gap-2">
                  <ArrowLeft size={13} aria-hidden className="transition-transform duration-500 group-hover:-translate-x-1" /> Previous project
                </span>
                <span className="display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-none transition-colors duration-500 group-hover:text-clay-soft">{prev.title}</span>
              </Link>
              <Link href={`/work/${next.slug}`} className="group flex flex-col gap-4 py-10 sm:items-end sm:pl-8 sm:text-right lg:py-16">
                <span className="eyebrow-light inline-flex items-center gap-2">
                  Next project <ArrowRight size={13} aria-hidden className="transition-transform duration-500 group-hover:translate-x-1" />
                </span>
                <span className="display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-none transition-colors duration-500 group-hover:text-clay-soft">{next.title}</span>
              </Link>
            </div>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
