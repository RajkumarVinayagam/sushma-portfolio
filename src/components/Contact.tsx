import { ArrowUpRight, Mail } from "lucide-react";
import { mailtoLink, site, telLink, whatsappLink } from "@/data/site";
import { Reveal, RevealLines } from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink pb-24 pt-28 text-ivory sm:pt-36 lg:pb-32 lg:pt-44" aria-labelledby="contact-heading">
      {/* Closing composition: the hero's arch and disc return, inverted */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-[18%] bottom-0 h-[72%] w-[62%] rounded-t-full bg-ivory/[0.045] sm:-right-[8%] sm:w-[42%]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[6%] top-[14%] h-20 w-20 rounded-full bg-clay sm:h-28 sm:w-28 lg:right-[14%] lg:h-36 lg:w-36" />

      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow text-clay-soft">(05) Contact</p>
        </Reveal>
        <h2 id="contact-heading" className="display mt-8 text-[clamp(2.9rem,9vw,9rem)] leading-[0.92]">
          <RevealLines lines={["Have something", "in mind?"]} />
          <RevealLines delay={0.2} lineClassName="italic text-clay-soft" lines={["Let’s make it", "meaningful."]} />
        </h2>

        <div className="mt-14 grid gap-x-8 gap-y-12 lg:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-ivory/75">
              Whether you are a recruiter, an agency, a small business or someone with an idea for a
              collaboration, I&apos;d be glad to hear from you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={mailtoLink} className="btn-ivory">
                <Mail size={15} aria-hidden /> Email me
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-line-light">
                WhatsApp <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <address className="not-italic">
              <dl className="border-t border-ivory/20">
                <div className="grid gap-1 border-b border-ivory/20 py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4">
                  <dt className="eyebrow-light">Email</dt>
                  <dd>
                    <a href={mailtoLink} className="link-underline display break-all text-[clamp(1.4rem,2.6vw,2.2rem)]">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div className="grid gap-1 border-b border-ivory/20 py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4">
                  <dt className="eyebrow-light">Phone</dt>
                  <dd>
                    <a href={telLink} className="link-underline display text-[clamp(1.4rem,2.6vw,2.2rem)]">
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
                {site.instagram && (
                  <div className="grid gap-1 border-b border-ivory/20 py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4">
                    <dt className="eyebrow-light">Instagram</dt>
                    <dd>
                      <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-underline display text-[clamp(1.4rem,2.6vw,2.2rem)]">
                        {site.instagram.replace(/^https?:\/\/(www\.)?/, "")}
                      </a>
                    </dd>
                  </div>
                )}
                <div className="grid gap-1 border-b border-ivory/20 py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4">
                  <dt className="eyebrow-light">Location</dt>
                  <dd className="display text-[clamp(1.4rem,2.6vw,2.2rem)]">{site.location}</dd>
                </div>
              </dl>
            </address>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
