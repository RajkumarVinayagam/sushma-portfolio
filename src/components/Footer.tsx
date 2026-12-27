import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { mailtoLink, navLinks, site, telLink } from "@/data/site";

export default function Footer() {
  return (
    <footer className="overflow-hidden rounded-t-[32px] bg-ink text-ivory sm:rounded-t-[40px]">
      <div className="container-x pt-14 lg:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-sm text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium leading-[1.15] tracking-[-0.035em]">
              Words, visuals and digital communication, <em className="serif text-clay-soft">made with care.</em>
            </p>
            <p className="mt-4 text-sm text-ivory/55">{site.location}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <p className="eyebrow-light">Portfolio</p>
            <ul className="mt-2 text-[15px]">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <Link href={l.href} className="inline-flex min-h-10 items-center text-ivory/85 transition-colors duration-300 hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow-light">Contact</p>
            <ul className="mt-2 text-[15px] text-ivory/85">
              <li>
                <a href={mailtoLink} className="inline-flex min-h-10 items-center break-all transition-colors duration-300 hover:text-ivory">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={telLink} className="inline-flex min-h-10 items-center transition-colors duration-300 hover:text-ivory">
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/12 pt-6 text-[13px] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Projects shown are self-initiated concepts.
          </p>
          <a href="#top" className="group inline-flex min-h-11 items-center gap-3 font-medium text-ivory/85">
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full border border-ivory/25 transition-colors duration-300 group-hover:bg-ivory group-hover:text-ink">
              <ArrowUp size={14} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Wordmark: set wider than the page and cut off by the footer's bottom edge */}
      <p aria-hidden="true" className="pointer-events-none mt-8 select-none whitespace-nowrap text-center display text-[29vw] leading-[0.74] tracking-[-0.04em] text-ivory/[0.09] [margin-bottom:-0.13em]">
        {site.name}
      </p>
    </footer>
  );
}
