import { navLinks, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep pb-24 pt-10 text-sm text-white/60">
      <div className="container-x flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="display text-lg text-white">
            {site.name}
            <span className="text-blue">.</span>
          </span>{" "}
          · {site.role}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] font-semibold uppercase tracking-[0.18em]">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          © {new Date().getFullYear()} {site.name} · All projects shown are concepts.
        </p>
      </div>
    </footer>
  );
}
