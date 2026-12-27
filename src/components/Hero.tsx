import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import ArcCarousel from "./ArcCarousel";
import { Reveal, RevealLines } from "./Reveal";

const facts = [
  { k: "Based in", v: site.location },
  { k: "Studying", v: `${site.degree}, ${site.university}` },
  { k: "Languages", v: site.languages.join(", ") },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip pb-24 pt-28 sm:pt-32 lg:pb-28 lg:pt-36 lg:[@media(max-height:820px)]:pt-28" aria-labelledby="hero-heading">
      <div className="container-x">
        <Reveal immediate>
          <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-ink/10 bg-card py-1 pl-1 pr-4 text-[13px] leading-tight text-ink/75">
            <span className="shrink-0 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-ivory">Open to</span>
            <span className="sm:hidden">Internships, freelance, collaborations</span>
            <span className="hidden sm:inline">Internships, freelance projects and collaborations</span>
          </p>
        </Reveal>

        <h1 id="hero-heading" className="headline mt-6 text-[clamp(3rem,7.5vw,7.1rem)] lg:mt-8 lg:[@media(max-height:820px)]:mt-5 lg:[@media(max-height:820px)]:text-[clamp(3rem,6.3vw,5.6rem)]">
          <RevealLines immediate delay={0.1} lines={[
            <span key="l">
              Ideas deserve <br className="sm:hidden" />
              to be seen.
            </span>,
          ]} />
          <RevealLines
            immediate
            delay={0.2}
            lineClassName="text-ink/50"
            lines={[
              <span key="l">
                Stories deserve <br className="sm:hidden" />
                <em className="serif text-clay">to be felt.</em>
              </span>,
            ]}
          />
        </h1>

        <div className="mt-8 grid gap-x-8 gap-y-6 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <Reveal immediate delay={0.4} className="lg:col-span-5">
            <p className="eyebrow">{site.eyebrow}</p>
          </Reveal>
          <Reveal immediate delay={0.45} className="lg:col-span-6 lg:col-start-7">
            <p className="max-w-xl text-[17px] leading-relaxed text-ink/75 sm:text-lg">{site.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Link href="/#work" className="btn-dark">
                Explore Selected Work
                <span className="btn-dot">
                  <ArrowDown size={15} aria-hidden />
                </span>
              </Link>
              <Link href="/#contact" className="btn-line">
                Let&apos;s Connect
                <span className="btn-dot turn">
                  <ArrowUpRight size={15} aria-hidden />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal immediate delay={0.6} className="mt-8 lg:mt-6">
        <ArcCarousel />
      </Reveal>

      <div className="container-x">
        <Reveal immediate delay={0.75}>
          <dl className="grid gap-x-8 gap-y-5 border-t border-ink/12 pt-6 text-sm sm:grid-cols-2 lg:grid-cols-12">
            {facts.map((f) => (
              <div key={f.k} className="lg:col-span-3">
                <dt className="eyebrow">{f.k}</dt>
                <dd className="mt-1.5 text-[15px] text-ink">{f.v}</dd>
              </div>
            ))}
            <div className="lg:col-span-3">
              <dt className="eyebrow">On the wall above</dt>
              <dd className="mt-1.5 text-[15px] text-ink">Self-initiated concept pieces. Drag to look around.</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
