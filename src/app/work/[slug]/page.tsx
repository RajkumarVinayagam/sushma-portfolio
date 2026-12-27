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
          {/* Cover */}
          <header className="container-x pt-28 sm:pt-32 lg:pt-36">
            <Reveal immediate className="flex flex-wrap items-center justify-between gap-4">
              <Link href="/#work" className="group inline-flex h-10 items-center gap-2 rounded-full border border-ink/12 bg-card pl-3 pr-4 text-[14px] font-medium tracking-[-0.01em] text-ink transition-colors duration-300 hover:border-ink/40">
                <ArrowLeft size={15} aria-hidden className="transition-transform duration-300 group-hover:-translate-x-0.5" />
                All work
              </Link>
              <p className="eyebrow tabular-nums">
                Project {number} / {total}
              </p>
            </Reveal>

            <div className="mt-10 lg:mt-14">
              <Reveal immediate delay={0.1}>
                <p className="inline-flex items-center gap-2 rounded-full border border-clay-deep/40 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-clay-deep">
                  <span className="h-1.5 w-1.5 rounded-full bg-clay" aria-hidden />
                  {fictional ? "Self-initiated concept project" : "Self-initiated personal project"}
                </p>
              </Reveal>
              <h1 className="headline mt-5 max-w-[15ch] text-[clamp(2.7rem,8vw,7.4rem)]">
                <RevealLines immediate delay={0.2} lines={[project.title]} />
              </h1>
            </div>

            <Reveal immediate delay={0.45}>
              <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-ink/12 py-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
                {meta.map((m) => (
                  <div key={m.k}>
                    <dt className="eyebrow">{m.k}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-ink">{m.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </header>

          <div className="container-x mt-2">
            <MaskReveal immediate delay={0.35} className="group relative aspect-[4/5] w-full rounded-[24px] sm:aspect-[16/9] sm:rounded-[32px] lg:aspect-[21/9]">
              <ProjectVisual project={project} sizes="100vw" priority />
            </MaskReveal>
          </div>

          {/* Overview */}
          <section className="container-x grid gap-x-8 gap-y-6 py-16 lg:grid-cols-12 lg:py-28" aria-labelledby="overview-heading">
            <Reveal className="lg:col-span-3">
              <h2 id="overview-heading" className="eyebrow-clay">
                (01) Overview
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8 lg:col-start-5">
              <p className="text-[clamp(1.6rem,3.2vw,2.9rem)] font-medium leading-[1.14] tracking-[-0.035em]">{project.overview}</p>
            </Reveal>
          </section>

          {/* Brief, objective, audience */}
          <section className="container-x pb-16 lg:pb-28" aria-label="Brief, objective and audience">
            <div className="grid gap-3 lg:grid-cols-12">
              {[
                { n: "(02)", t: "Creative brief", body: project.brief, span: "lg:col-span-5" },
                { n: "(03)", t: "Objective", body: project.objective, span: "lg:col-span-4" },
                { n: "(04)", t: "Target audience", body: project.audience, span: "lg:col-span-3" },
              ].map((b, i) => (
                <Reveal key={b.t} delay={i * 0.08} className={`rounded-[24px] border border-ink/[0.08] bg-card p-6 sm:p-7 ${b.span}`}>
                  <h2 className="eyebrow-clay">
                    {b.n} {b.t}
                  </h2>
                  <p className="mt-8 text-base leading-relaxed text-ink/80">{b.body}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Creative concept */}
          <section className="container-x" aria-labelledby="concept-heading">
            <div className="grid gap-x-8 gap-y-8 rounded-[28px] bg-beige px-5 py-14 sm:rounded-[40px] sm:px-10 lg:grid-cols-12 lg:px-16 lg:py-24">
              <Reveal className="lg:col-span-3">
                <h2 id="concept-heading" className="eyebrow-clay">
                  (05) Creative concept
                </h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-9">
                <p className="serif text-[clamp(1.9rem,4.2vw,3.9rem)] leading-[1.06]">{project.concept}</p>
              </Reveal>
            </div>
          </section>

          {/* Design direction, typography and colours */}
          <section className="container-x py-16 lg:py-28" aria-labelledby="direction-heading">
            <div className="grid gap-x-8 gap-y-8 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <h2 id="direction-heading" className="eyebrow-clay">
                  (06) Design direction
                </h2>
                <p className="mt-5 text-[clamp(1.4rem,2.3vw,2rem)] font-medium leading-[1.2] tracking-[-0.03em]">{project.direction}</p>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pt-9">
                <p className="text-base leading-relaxed text-ink/80 sm:text-[17px]">{project.approach}</p>
              </Reveal>
            </div>

            <div className="mt-16 grid gap-x-8 gap-y-8 border-t border-ink/12 pt-10 lg:mt-24 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <h2 className="eyebrow-clay">Typography and colours</h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-ink/80 sm:text-[17px]">{project.typography}</p>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
                <ul className="grid grid-cols-3 gap-3" aria-label="Colour palette">
                  {swatches.map((hex, i) => (
                    <li key={`${hex}-${i}`}>
                      <div className="aspect-square w-full rounded-[18px] border border-ink/10 sm:aspect-[4/3]" style={{ background: hex }} />
                      <p className="eyebrow mt-3">{swatchNames[i]}</p>
                      <p className="mt-0.5 text-sm tabular-nums text-ink">{hex.toUpperCase()}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 grid grid-cols-2 gap-3" aria-hidden="true">
                  <div className="rounded-[18px] border border-ink/[0.08] bg-card p-5 sm:p-6">
                    <p className="display text-7xl leading-none sm:text-8xl">Aa</p>
                    <p className="eyebrow mt-4">Serif — headlines</p>
                  </div>
                  <div className="rounded-[18px] border border-ink/[0.08] bg-card p-5 sm:p-6">
                    <p className="text-7xl font-medium leading-none tracking-[-0.05em] sm:text-8xl">Aa</p>
                    <p className="eyebrow mt-4">Sans-serif — details</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Final designs and supporting applications (with lightbox) */}
          <CaseVisuals project={project} />

          {/* Closing summary */}
          <section className="container-x" aria-labelledby="summary-heading">
            <div className="grid gap-x-8 gap-y-8 rounded-[28px] bg-ink px-5 py-14 text-ivory sm:rounded-[40px] sm:px-10 lg:grid-cols-12 lg:px-16 lg:py-24">
              <Reveal className="lg:col-span-3">
                <h2 id="summary-heading" className="eyebrow text-clay-soft">
                  (09) Closing summary
                </h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-8 lg:col-start-5">
                <p className="text-[clamp(1.5rem,3vw,2.7rem)] font-medium leading-[1.14] tracking-[-0.035em]">{project.outcome}</p>
                <p className="mt-7 max-w-xl text-sm leading-relaxed text-ivory/60">
                  {fictional
                    ? "This is a self-initiated concept. The business is fictional, the work was not commissioned, and no results are claimed for it."
                    : "This is self-initiated personal work. It was not commissioned and no results are claimed for it."}
                </p>
                <Link href="/#contact" className="btn-ivory mt-8">
                  Discuss a similar project
                  <span className="btn-dot turn">
                    <ArrowUpRight size={15} aria-hidden />
                  </span>
                </Link>
              </Reveal>
            </div>
          </section>

          {/* Previous / next */}
          <nav aria-label="More projects" className="container-x grid gap-3 py-16 sm:grid-cols-2 lg:py-24">
            <Link href={`/work/${prev.slug}`} className="group flex flex-col gap-10 rounded-[24px] border border-ink/[0.08] bg-card p-6 transition-colors duration-300 hover:border-ink/30 sm:p-8">
              <span className="eyebrow inline-flex items-center gap-2">
                <ArrowLeft size={13} aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1" /> Previous project
              </span>
              <span className="text-[clamp(1.6rem,2.8vw,2.6rem)] font-medium leading-none tracking-[-0.04em]">{prev.title}</span>
            </Link>
            <Link href={`/work/${next.slug}`} className="group flex flex-col gap-10 rounded-[24px] border border-ink/[0.08] bg-card p-6 transition-colors duration-300 hover:border-ink/30 sm:items-end sm:p-8 sm:text-right">
              <span className="eyebrow inline-flex items-center gap-2">
                Next project <ArrowRight size={13} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="text-[clamp(1.6rem,2.8vw,2.6rem)] font-medium leading-none tracking-[-0.04em]">{next.title}</span>
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
