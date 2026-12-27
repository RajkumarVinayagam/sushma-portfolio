import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { services, websiteService } from "@/data/services";
import { skillGroups } from "@/data/skills";
import { Reveal, RevealLines } from "./Reveal";

/** Typography-led service list with a compact skills strip. No icons. */
export default function Services() {
  return (
    <section id="services" className="rounded-t-[32px] bg-ink pb-36 pt-24 text-ivory sm:rounded-t-[40px] sm:pt-32 lg:pb-48 lg:pt-40" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-clay-soft">(04) Services</p>
            </Reveal>
            <h2 id="services-heading" className="h-section mt-5">
              <RevealLines
                lines={[
                  "What I can bring",
                  <em key="a" className="serif text-clay-soft">
                    to the table.
                  </em>,
                ]}
              />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
            <p className="text-base leading-relaxed text-ivory/70">
              Five areas where I can be useful to a small business, a creator or a team that needs an
              extra pair of hands. Each one starts with the same question: what should people know?
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 border-t border-ivory/12 lg:mt-20">
          {services.map((s, i) => (
            <li key={s.number} className="group border-b border-ivory/12">
              <Reveal delay={i * 0.04} className="grid gap-x-8 gap-y-5 py-8 lg:grid-cols-12 lg:items-start lg:py-11">
                <p className="eyebrow-light tabular-nums transition-colors duration-300 group-hover:text-clay-soft lg:col-span-1 lg:pt-3">{s.number}</p>
                <h3 className="text-[clamp(2rem,4.2vw,3.9rem)] font-medium leading-[0.98] tracking-[-0.045em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 lg:col-span-6">
                  {s.title} <em className="serif text-clay-soft">{s.accent}</em>
                </h3>
                <div className="lg:col-span-4 lg:col-start-9 lg:pt-2">
                  <p className="text-[15px] leading-relaxed text-ivory/70">{s.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li key={item} className="chip-light">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Website service in more detail */}
        <Reveal className="mt-14 rounded-[28px] bg-ivory p-6 text-ink sm:p-10 lg:mt-20 lg:p-14">
          <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow-clay">Websites for small businesses</p>
              <h3 className="mt-4 text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1] tracking-[-0.045em]">
                A website for <em className="serif text-clay">your business.</em>
              </h3>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink/75 sm:text-[17px]">{websiteService.intro}</p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">{websiteService.note}</p>
              <Link href="/#contact" className="btn-dark mt-8">
                Ask about a website
                <span className="btn-dot turn">
                  <ArrowUpRight size={15} aria-hidden />
                </span>
              </Link>
            </div>

            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7">
              <div>
                <h4 className="eyebrow">What you get</h4>
                <ul className="mt-4 border-t border-ink/12">
                  {websiteService.includes.map((item) => (
                    <li key={item} className="flex gap-3 border-b border-ink/12 py-3 text-[15px] leading-snug text-ink">
                      <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="eyebrow">How it works</h4>
                <ol className="mt-4 border-t border-ink/12">
                  {websiteService.steps.map((step, i) => (
                    <li key={step.title} className="flex gap-4 border-b border-ink/12 py-4">
                      <span className="eyebrow pt-0.5 tabular-nums">0{i + 1}</span>
                      <span>
                        <span className="block text-[15px] font-medium leading-snug text-ink">{step.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-stone">{step.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Skills: plain grouped labels, no levels or percentages */}
        <div className="mt-20 lg:mt-28">
          <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="eyebrow text-clay-soft">The skills behind it</h3>
            <p className="text-sm text-ivory/60">Most of my design work is made in Canva. Websites are kept simple: a few clear pages.</p>
          </Reveal>
          <div className="mt-6 grid gap-3 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.08} className="rounded-[24px] border border-ivory/10 bg-ivory/[0.045] p-6 sm:p-7">
                <p className="serif text-[2rem] leading-none text-clay-soft">{g.title}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.skills.map((skill) => (
                    <li key={skill} className="chip-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-14 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-[15px] leading-relaxed text-ivory/60">
            Not sure which of these you need? Tell me what you want people to know and where they will
            see it.
          </p>
          <Link href="/#contact" className="btn-ivory self-start">
            Start a conversation
            <span className="btn-dot turn">
              <ArrowUpRight size={15} aria-hidden />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
