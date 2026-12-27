import { ArrowUpRight, Mail } from "lucide-react";
import { mailtoLink, site, telLink, whatsappLink } from "@/data/site";
import { Reveal, RevealLines } from "./Reveal";

const row = "group flex items-center justify-between gap-6 border-b border-ink/10 px-5 py-5 last:border-b-0 sm:px-7";
const value = "block break-all text-[clamp(1.15rem,1.9vw,1.6rem)] font-medium leading-tight tracking-[-0.03em]";
const disc = "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink/[0.06] text-ink transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-ink group-hover:text-ivory";

export default function Contact() {
  const links = [
    { k: "Email", v: site.email, href: mailtoLink, external: false },
    { k: "Phone", v: site.phoneDisplay, href: telLink, external: false },
    ...(site.instagram ? [{ k: "Instagram", v: site.instagram.replace(/^https?:\/\/(www\.)?/, ""), href: site.instagram as string, external: true }] : []),
  ];

  return (
    <section id="contact" className="relative z-10 -mt-10 rounded-t-[32px] bg-ivory py-24 sm:rounded-t-[40px] sm:py-32 lg:py-40" aria-labelledby="contact-heading">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow-clay">(05) Contact</p>
        </Reveal>
        <h2 id="contact-heading" className="headline mt-6 text-[clamp(2.5rem,7.6vw,7.2rem)]">
          <RevealLines
            lines={[
              <span key="l">
                Have something <br className="sm:hidden" />
                in mind?
              </span>,
            ]}
          />
          <RevealLines
            delay={0.1}
            lineClassName="text-ink/50"
            lines={[
              <span key="l">
                Let’s make it <br className="sm:hidden" />
                <em className="serif text-clay">meaningful.</em>
              </span>,
            ]}
          />
        </h2>

        <div className="mt-12 grid gap-x-8 gap-y-10 lg:mt-16 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-[17px] leading-relaxed text-ink/75 sm:text-lg">
              Whether you are a recruiter, an agency, a small business or someone with an idea for a
              collaboration, I&apos;d be glad to hear from you. A line or two about what you need is
              enough to start.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a href={mailtoLink} className="btn-dark">
                Email me
                <span className="btn-dot">
                  <Mail size={15} aria-hidden />
                </span>
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-line">
                WhatsApp
                <span className="btn-dot turn">
                  <ArrowUpRight size={15} aria-hidden />
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <address className="overflow-hidden rounded-[28px] border border-ink/[0.08] bg-card not-italic">
              {links.map((l) => (
                <a key={l.k} href={l.href} className={row} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span>
                    <span className="eyebrow block">{l.k}</span>
                    <span className={`${value} mt-1.5`}>{l.v}</span>
                  </span>
                  <span className={disc}>
                    <ArrowUpRight size={16} aria-hidden />
                  </span>
                </a>
              ))}
              <div className={row}>
                <span>
                  <span className="eyebrow block">Location</span>
                  <span className={`${value} mt-1.5`}>{site.location}</span>
                </span>
              </div>
            </address>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
