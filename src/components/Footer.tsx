import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { mailtoLink, navLinks, site, telLink } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-x border-t border-ivory/15 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display text-5xl">{site.name}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/60">
              Words, visuals and digital communication. {site.location}.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="eyebrow-light">Portfolio</p>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <Link href={l.href} className="link-underline text-ivory/85">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="eyebrow-light">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/85">
              <li>
                <a href={mailtoLink} className="link-underline break-all">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={telLink} className="link-underline">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="text-ivory/60">{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/15 pt-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Projects shown are self-initiated concepts.
          </p>
          <a href="#top" className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/85">
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full border border-ivory/30 transition-colors duration-500 group-hover:bg-ivory group-hover:text-ink">
              <ArrowUp size={14} aria-hidden className="transition-transform duration-500 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
