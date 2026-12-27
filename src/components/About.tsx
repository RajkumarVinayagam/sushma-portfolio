import { Download } from "lucide-react";
import Image from "next/image";
import { site } from "@/data/site";
import { Reveal, RevealLines } from "./Reveal";
import WordFill from "./WordFill";

const statement =
  "I came to design through language. I study English at Pondicherry University, and most of that is reading, writing and working out why one sentence lands and another does not.";

const card = "rounded-[24px] border border-ivory/10 bg-ivory/[0.045] p-6 sm:p-7";

export default function About() {
  return (
    <section id="about" className="relative z-10 -mt-10 rounded-t-[32px] bg-ink pb-36 pt-24 text-ivory sm:rounded-t-[40px] sm:pt-32 lg:pb-48 lg:pt-40" aria-labelledby="about-heading">
      <div className="container-x">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <p className="eyebrow text-clay-soft">(01) About</p>
            </Reveal>
            <h2 id="about-heading" className="h-section mt-5">
              <RevealLines
                lines={[
                  <span key="a">
                    A little <em className="serif text-clay-soft">about me.</em>
                  </span>,
                ]}
              />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="eyebrow-light">{site.location} · 11.93° N, 79.83° E</p>
          </Reveal>
        </div>

        <WordFill text={statement} className="mt-14 max-w-[1080px] text-[clamp(1.7rem,4vw,3.6rem)] font-medium leading-[1.14] tracking-[-0.035em] lg:mt-20" />

        <div className="mt-16 grid gap-x-8 gap-y-12 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            {site.portrait && (
              <div className="relative mb-8 aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[24px]">
                <Image src={site.portrait} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
              </div>
            )}
            <div className="space-y-5 text-base leading-relaxed text-ivory/70 sm:text-[17px]">
              <p>
                The same questions followed me when I started making posters, presentations and social
                media posts. What does the reader need first? What can be taken away? Where should the
                eye go next? Storytelling, content development and layout turned out to be one skill
                seen from different sides.
              </p>
              <p>
                I&apos;m at the beginning of my career. The work on this site is a set of briefs I gave
                myself to practise: nobody commissioned it. I&apos;m looking for internships, small
                projects and collaborations in content, social media, print and simple websites,
                where I can keep learning by doing.
              </p>
            </div>
            {site.resumeUrl && (
              <a href={site.resumeUrl} download className="btn-ivory mt-8">
                Download resume
                <span className="btn-dot">
                  <Download size={15} aria-hidden />
                </span>
              </a>
            )}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <dl className="grid gap-3 sm:grid-cols-2">
              <div className={`${card} sm:col-span-2`}>
                <dt className="eyebrow-light">Education</dt>
                <dd className="mt-8">
                  <span className="block text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.04em]">{site.degree}</span>
                  <span className="mt-2 block text-[15px] text-ivory/65">{site.university}</span>
                </dd>
              </div>
              <div className={card}>
                <dt className="eyebrow-light">Graduating</dt>
                <dd className="mt-8">
                  <span className="block text-[clamp(3rem,5vw,4.2rem)] font-light leading-none tracking-[-0.05em] tabular-nums">{site.graduation}</span>
                  <span className="mt-2 block text-[15px] text-ivory/65">Expected</span>
                </dd>
              </div>
              <div className={card}>
                <dt className="eyebrow-light">Languages</dt>
                <dd className="mt-8">
                  <span className="block text-[clamp(3rem,5vw,4.2rem)] font-light leading-none tracking-[-0.05em] tabular-nums">
                    {String(site.languages.length).padStart(2, "0")}
                  </span>
                  <span className="mt-2 block text-[15px] text-ivory/65">{site.languages.join(", ")}</span>
                </dd>
              </div>
              <div className={`${card} sm:col-span-2`}>
                <dt className="eyebrow-light">Interests</dt>
                <dd className="mt-5 flex flex-wrap gap-2">
                  {site.interests.map((i) => (
                    <span key={i} className="chip-light">
                      {i}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
