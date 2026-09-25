import { site } from "@/data/site";
import Reveal from "./Reveal";

export default function Intro() {
  return (
    <section className="py-24 sm:py-32" aria-labelledby="intro-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Personal brand</p>
          <dl className="mt-8 space-y-5 text-sm">
            <div className="border-t border-navy/10 pt-4">
              <dt className="text-muted">Name</dt>
              <dd className="mt-1 font-semibold text-navy">{site.name}</dd>
            </div>
            <div className="border-t border-navy/10 pt-4">
              <dt className="text-muted">Studying</dt>
              <dd className="mt-1 font-semibold text-navy">
                {site.degree}, {site.university}
              </dd>
            </div>
            <div className="border-t border-navy/10 pt-4">
              <dt className="text-muted">Expected graduation</dt>
              <dd className="mt-1 font-semibold text-navy">{site.graduation}</dd>
            </div>
            <div className="border-t border-navy/10 pt-4">
              <dt className="text-muted">Based in</dt>
              <dd className="mt-1 font-semibold text-navy">{site.location}</dd>
            </div>
          </dl>
        </Reveal>

        <div className="lg:col-span-8">
          <Reveal index={1}>
            <h2 id="intro-heading" className="display text-[clamp(2rem,4.6vw,3.9rem)] font-medium leading-[1.02] text-navy">
              Words are my foundation. <span className="text-blue">Design</span> is how I make them
              visible.
            </h2>
          </Reveal>
          <Reveal index={2} className="mt-8 grid gap-6 text-base leading-relaxed text-ink/80 sm:text-lg md:grid-cols-2">
            <p>
              I&apos;m an English student who treats communication as a craft. Through my degree I&apos;ve
              been sharpening how to research, structure and write for a specific reader — and I
              quickly found that the same thinking shapes good design.
            </p>
            <p>
              Now I&apos;m building a practice around it: posters, pamphlets, catalogues, social media
              creatives and simple web pages for small businesses, creators and communities who need
              their message to look as clear as it sounds.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
