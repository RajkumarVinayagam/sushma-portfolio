import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { services } from "@/data/services";
import { skillGroups } from "@/data/skills";
import { Reveal, RevealLines } from "./Reveal";

/** Typography-led service list with a compact skills strip. No icons, no cards. */
export default function Services() {
  return (
    <section id="services" className="bg-ink py-28 text-ivory sm:py-36 lg:py-44" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <Reveal>
              <p className="eyebrow text-clay-soft">(04) Services</p>
            </Reveal>
            <h2 id="services-heading" className="h-section mt-6">
              <RevealLines lines={["What I can bring", <span key="a" className="italic text-clay-soft">to the table.</span>]} />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-3 lg:pb-3">
            <p className="text-base leading-relaxed text-ivory/70">
              Four areas where I can be useful to a small business, a creator or a team that needs an
              extra pair of hands.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 border-t border-ivory/15 lg:mt-24">
          {services.map((s, i) => (
            <li key={s.number} className="group border-b border-ivory/15">
              <Reveal delay={i * 0.05} className="grid gap-x-8 gap-y-6 py-10 lg:grid-cols-12 lg:py-14">
                <p className="eyebrow-light lg:col-span-1 lg:pt-4">{s.number}</p>
                {/* Alternate rows are indented so the list reads as a composition, not a table */}
                <h3 className={`display text-[clamp(2.5rem,5.6vw,5.5rem)] leading-[0.95] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 lg:col-span-6 ${i % 2 ? "lg:pl-[12%]" : ""}`}>
                  {s.title} <span className="italic text-clay-soft">{s.accent}</span>
                </h3>
                <div className="lg:col-span-4 lg:col-start-9 lg:pt-3">
                  <p className="text-[15px] leading-relaxed text-ivory/70">{s.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-1 text-[15px] text-ivory">
                    {s.items.map((item, j) => (
                      <li key={item} className="flex items-center gap-2">
                        {item}
                        {j < s.items.length - 1 && <span aria-hidden className="text-clay-soft">/</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Skills: plain grouped labels, no levels or percentages */}
        <div className="mt-20 lg:mt-28">
          <Reveal className="flex flex-col gap-2 border-b border-ivory/15 pb-5 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="eyebrow text-clay-soft">The skills behind it</h3>
            <p className="text-sm text-ivory/60">Most of my design work is made in Canva. My web skills are basic.</p>
          </Reveal>
          <div className="grid gap-x-8 gap-y-8 pt-8 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.08}>
                <p className="display text-3xl italic text-clay-soft sm:text-4xl">{g.title}</p>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ivory/80">{g.skills.join(" · ")}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-16 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-ivory/60">
            Not sure which of these you need? Tell me what you want people to know and where they will
            see it.
          </p>
          <Link href="/#contact" className="btn-line-light self-start">
            Start a conversation <ArrowUpRight size={14} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
