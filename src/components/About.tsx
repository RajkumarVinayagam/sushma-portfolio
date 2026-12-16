import { Download } from "lucide-react";
import Image from "next/image";
import { site } from "@/data/site";
import { MaskReveal, Reveal, RevealLines } from "./Reveal";

const facts = [
  { k: "Education", v: `${site.degree}, ${site.university}` },
  { k: "Graduating", v: `${site.graduation} (expected)` },
  { k: "Based in", v: site.location },
  { k: "Languages", v: site.languages.join(", ") },
  { k: "Interests", v: site.interests.join(", ") },
];

export default function About() {
  return (
    <section id="about" className="py-28 sm:py-36 lg:py-44" aria-labelledby="about-heading">
      <div className="container-x grid gap-x-8 gap-y-14 lg:grid-cols-12">
        {/* Left: personal visual */}
        <div className="lg:col-span-5">
          <MaskReveal className="relative aspect-[4/5] w-full bg-beige">
            {site.portrait ? (
              <Image src={site.portrait} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            ) : (
              // No portrait supplied: a typographic composition stands in. No photo is ever faked.
              <div className="absolute inset-0 flex flex-col justify-between p-7 sm:p-10" aria-hidden="true">
                <div className="flex items-start justify-between">
                  <span className="eyebrow">Sushma — Profile</span>
                  <span className="h-10 w-10 rounded-full bg-clay sm:h-14 sm:w-14" />
                </div>
                <p className="display text-[clamp(3.4rem,11vw,7.5rem)] leading-[0.86] text-ink">
                  Read.
                  <br />
                  <span className="italic text-clay">Write.</span>
                  <br />
                  Design.
                </p>
                <div className="flex items-end justify-between border-t border-ink/20 pt-4">
                  <span className="eyebrow">In that order</span>
                  <span className="display text-3xl italic text-ink/40">S.</span>
                </div>
              </div>
            )}
          </MaskReveal>
          <Reveal delay={0.1} className="mt-4 flex items-baseline justify-between gap-4">
            <p className="eyebrow">{site.location}</p>
            <p className="eyebrow">11.93° N · 79.83° E</p>
          </Reveal>
        </div>

        {/* Right: introduction */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Reveal>
            <p className="eyebrow-clay">(01) About</p>
          </Reveal>
          <h2 id="about-heading" className="h-section mt-6">
            <RevealLines lines={["A little", <span key="a" className="italic text-clay">about me.</span>]} />
          </h2>

          <Reveal delay={0.1} className="mt-10">
            <p className="display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.2] text-ink">
              I came to design through language. I study English at Pondicherry University, and most of
              that is reading, writing and working out why one sentence lands and another does not.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 space-y-5 text-base leading-relaxed text-ink/75 sm:text-[17px]">
            <p>
              The same questions followed me when I started making posters, presentations and social
              media posts. What does the reader need first? What can be taken away? Where should the
              eye go next? Storytelling, content development and layout turned out to be one skill
              seen from different sides.
            </p>
            <p>
              I&apos;m at the beginning of my career. The work on this site is a set of briefs I gave
              myself to practise, and I&apos;m looking for internships, small projects and
              collaborations in content, social media and communication design where I can keep
              learning by doing.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-12 border-t border-ink/15">
              {facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/15 py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="eyebrow pt-0.5">{f.k}</dt>
                  <dd className="text-[15px] leading-relaxed text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
            {site.resumeUrl && (
              <a href={site.resumeUrl} download className="btn-line mt-8">
                <Download size={14} aria-hidden /> Download resume
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
