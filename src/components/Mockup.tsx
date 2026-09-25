import type { MockupVariant, Palette } from "@/data/projects";

type Props = {
  variant: MockupVariant;
  palette: Palette;
  /** Fictional business name shown inside the composition. */
  business?: string;
  className?: string;
};

/**
 * Pure-CSS concept mockups that stand in for real artwork.
 * They use neutral fictional business names and abstract text bars — never fake photos
 * or invented brands. Replace by setting `image` on a project in data/projects.ts.
 */
export default function Mockup({ variant, palette, business = "Concept", className = "" }: Props) {
  const style = {
    "--m-bg": palette.bg,
    "--m-ink": palette.ink,
    "--m-accent": palette.accent,
  } as React.CSSProperties;

  const Comp = variants[variant];
  return (
    <div
      aria-hidden="true"
      style={style}
      className={`relative h-full w-full overflow-hidden bg-[var(--m-bg)] text-[var(--m-ink)] [container-type:size] ${className}`}
    >
      <Comp business={business} />
      <span className="absolute bottom-2 right-3 text-[8px] font-semibold uppercase tracking-[0.25em] opacity-40">
        Concept
      </span>
    </div>
  );
}

type V = { business: string };

const Bar = ({ w, h = "h-1.5", op = "opacity-30", cls = "" }: { w: string; h?: string; op?: string; cls?: string }) => (
  <div className={`${w} ${h} ${op} rounded-full bg-current ${cls}`} />
);

const Brand = ({ business, light = false }: { business: string; light?: boolean }) => (
  <div className={`text-[8px] font-bold uppercase tracking-[0.28em] ${light ? "text-white/80" : "text-[var(--m-accent)]"}`}>
    {business}
  </div>
);

/* A3 poster leaning against a wall with a small price tag */
function Poster({ business }: V) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[8%]">
      <div className="sheet relative aspect-[3/4] h-full max-h-full rotate-[-2deg] bg-white p-[7%] transition-transform duration-700 group-hover:rotate-0">
        <div className="flex items-center justify-between">
          <Brand business={business} />
          <div className="h-2.5 w-2.5 rounded-full bg-[var(--m-accent)]" />
        </div>
        <div className="display mt-[12%] text-[clamp(1.4rem,13cqw,4rem)] leading-[0.9]">
          Weekend
          <br />
          <span className="text-[var(--m-accent)]">Offer</span>
        </div>
        <div className="mt-[8%] flex flex-col gap-2">
          <Bar w="w-full" />
          <Bar w="w-4/5" />
          <Bar w="w-3/5" />
        </div>
        <div className="absolute bottom-[7%] left-[7%] right-[7%] flex items-end justify-between">
          <div className="bg-[var(--m-ink)] px-3 py-1 text-[10px] font-bold tracking-wide text-white">20% OFF</div>
          <Bar w="w-1/4" />
        </div>
      </div>
      <div className="sheet absolute bottom-[10%] right-[8%] w-[34%] rotate-[6deg] bg-[var(--m-accent)] p-3 text-white transition-transform duration-700 group-hover:-translate-y-1.5 group-hover:rotate-[3deg]">
        <div className="text-[8px] font-bold uppercase tracking-widest opacity-80">Sat – Sun</div>
        <div className="display mt-1 text-[clamp(0.9rem,7cqw,1.6rem)] leading-none">₹99</div>
      </div>
    </div>
  );
}

/* Open catalogue spread */
function Catalogue({ business }: V) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[7%]">
      <div className="sheet grid h-full w-full grid-cols-2 bg-white">
        <div className="border-r border-black/8 p-[7%]">
          <Brand business={business} />
          <div className="display mt-2 text-[clamp(1rem,9cqw,2.6rem)] leading-none">
            Home
            <br />
            Edit
          </div>
          <div className="mt-[10%] grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="aspect-square bg-[var(--m-bg)] transition-transform duration-500 group-hover:scale-[1.03]" />
            ))}
          </div>
        </div>
        <div className="p-[7%]">
          <div className="aspect-[4/5] w-full bg-[var(--m-accent)]/15" />
          <div className="mt-3 flex flex-col gap-1.5">
            <Bar w="w-3/4" op="opacity-60" />
            <Bar w="w-1/2" />
            <div className="mt-1 text-[9px] font-bold text-[var(--m-accent)]">₹ 1,250 · No. 07</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Instagram post + story pair */
function Social({ business }: V) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[4%] p-[9%]">
      <div className="sheet aspect-square w-[54%] bg-white p-[4%] transition-transform duration-700 group-hover:-translate-y-2">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[var(--m-accent)]" />
          <span className="text-[7px] font-bold uppercase tracking-[0.2em]">{business}</span>
        </div>
        <div className="mt-[6%] aspect-[4/3] w-full bg-[var(--m-bg)]" />
        <div className="display mt-[5%] text-[clamp(0.8rem,7cqw,1.6rem)] leading-tight">New arrivals</div>
        <div className="mt-2 flex gap-1.5">
          <Bar w="w-1/3" h="h-1" />
          <Bar w="w-1/4" h="h-1" />
        </div>
      </div>
      <div className="sheet aspect-[9/16] w-[26%] bg-[var(--m-ink)] p-[3%] text-white transition-transform duration-700 group-hover:translate-y-2">
        <div className="h-1 w-3/4 rounded-full bg-white/40" />
        <div className="display mt-[30%] text-[clamp(0.7rem,5cqw,1.1rem)] leading-tight">
          Story
        </div>
        <div className="mt-2 h-1 w-1/2 rounded-full bg-[var(--m-accent)]" />
        <div className="mx-auto mt-[40%] h-5 w-5 rounded-full border border-white/40" />
      </div>
    </div>
  );
}

/* Menu sheet with a combo tag */
function MenuSheet({ business }: V) {
  const rows = [80, 60, 70, 55, 75, 65];
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[8%]">
      <div className="sheet relative aspect-[3/4] h-full bg-white p-[8%] transition-transform duration-700 group-hover:rotate-[1deg]">
        <div className="text-center">
          <Brand business={business} />
          <div className="display mt-1 text-[clamp(1rem,10cqw,2.4rem)] italic">Menu</div>
        </div>
        <div className="mt-[10%] flex flex-col gap-[7%]">
          {rows.map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-1.5 rounded-full bg-current opacity-40" style={{ width: `${w}%` }} />
              <div className="flex-1 border-b border-dotted border-current opacity-25" />
              <div className="h-1.5 w-[10%] rounded-full bg-[var(--m-accent)]" />
            </div>
          ))}
        </div>
      </div>
      <div className="sheet absolute left-[6%] top-[10%] w-[30%] rotate-[-6deg] bg-[var(--m-accent)] p-3 text-white transition-transform duration-700 group-hover:rotate-[-9deg]">
        <div className="display text-[clamp(0.9rem,8cqw,1.6rem)] leading-none">₹149</div>
        <div className="mt-1 text-[8px] font-bold uppercase tracking-widest opacity-80">Combo</div>
      </div>
    </div>
  );
}

/* Wide shop banner with three social tiles */
function Banner({ business }: V) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-[6%] p-[8%]">
      <div className="sheet relative aspect-[2/1] w-full overflow-hidden bg-[var(--m-ink)] p-[5%] text-[var(--m-bg)]">
        <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[var(--m-accent)] opacity-90 transition-transform duration-700 group-hover:scale-125" />
        <div className="absolute bottom-3 left-[40%] h-2 w-2 rotate-45 bg-[var(--m-accent)]" />
        <div className="absolute right-[28%] top-4 h-1.5 w-1.5 rounded-full bg-white/70" />
        <Brand business={business} light />
        <div className="display mt-1 text-[clamp(1.1rem,12cqw,3rem)] leading-none">
          Festival <span className="text-[var(--m-accent)]">Sale</span>
        </div>
        <div className="mt-3 h-1 w-1/3 rounded-full bg-white/40" />
      </div>
      <div className="flex w-full gap-[4%]">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="sheet aspect-square flex-1 bg-[var(--m-ink)]/90 p-3 text-white transition-transform duration-500 group-hover:-translate-y-1"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="h-2.5 w-2.5 rounded-full bg-[var(--m-accent)]" />
            <div className="mt-2 h-1 w-3/4 rounded-full bg-white/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Typographic editorial page */
function Editorial({ business }: V) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[8%]">
      <div className="sheet relative aspect-[3/4] h-full bg-white p-[8%]">
        <Brand business={business} />
        <div className="display mt-3 text-[clamp(1rem,10cqw,2.6rem)] leading-[0.95]">
          Words
          <br />
          that show
        </div>
        <div className="mt-[8%] grid grid-cols-2 gap-3">
          {[
            [100, 90, 95, 70, 100, 85, 60],
            [95, 100, 80, 90, 65, 100, 75],
          ].map((col, c) => (
            <div key={c} className="flex flex-col gap-1.5">
              {col.map((w, i) => (
                <div key={i} className="h-1 rounded-full bg-current opacity-25" style={{ width: `${w}%` }} />
              ))}
            </div>
          ))}
        </div>
        <div className="display absolute bottom-[8%] left-[8%] right-[8%] border-l-2 border-[var(--m-accent)] pl-3 text-[clamp(0.6rem,5cqw,1rem)] italic leading-snug opacity-80 transition-transform duration-500 group-hover:translate-x-1">
          “The layout is the sentence.”
        </div>
      </div>
    </div>
  );
}

/* Phone screen showing a WhatsApp/Instagram creative */
function Phone({ business }: V) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[8%]">
      <div className="sheet relative aspect-[9/18] h-full rounded-[12%/6%] border-[6px] border-[var(--m-ink)] bg-white p-[5%] transition-transform duration-700 group-hover:-translate-y-1.5">
        <div className="mx-auto h-1 w-1/3 rounded-full bg-black/20" />
        <div className="mt-[10%] flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-[var(--m-accent)]" />
          <span className="text-[7px] font-bold uppercase tracking-[0.2em]">{business}</span>
        </div>
        <div className="mt-[6%] aspect-square w-full bg-[var(--m-bg)] p-[8%]">
          <div className="display text-[clamp(0.8rem,8cqw,1.6rem)] leading-[0.95]">
            Now
            <br />
            open
          </div>
          <div className="mt-2 inline-block bg-[var(--m-accent)] px-2 py-0.5 text-[7px] font-bold uppercase tracking-wider text-white">
            Offer
          </div>
        </div>
        <div className="mt-[6%] flex flex-col gap-1.5">
          <Bar w="w-4/5" h="h-1" />
          <Bar w="w-1/2" h="h-1" />
        </div>
        <div className="absolute bottom-[4%] left-[10%] right-[10%] flex justify-between">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-2 w-2 rounded-full bg-current opacity-25" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Business card front and back */
function Card({ business }: V) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[10%]">
      <div className="sheet absolute left-[12%] top-[18%] aspect-[7/4] w-[62%] rotate-[-8deg] bg-[var(--m-ink)] p-[5%] text-white transition-transform duration-700 group-hover:rotate-[-11deg]">
        <div className="h-3 w-3 rounded-full bg-[var(--m-accent)]" />
        <div className="absolute bottom-[10%] left-[8%] text-[7px] font-bold uppercase tracking-[0.28em] text-white/70">
          {business}
        </div>
      </div>
      <div className="sheet absolute bottom-[16%] right-[10%] aspect-[7/4] w-[62%] rotate-[4deg] bg-white p-[5%] transition-transform duration-700 group-hover:translate-y-[-4px] group-hover:rotate-[2deg]">
        <div className="display text-[clamp(0.8rem,7cqw,1.4rem)] leading-none">{business}</div>
        <div className="mt-1 text-[6px] uppercase tracking-[0.25em] opacity-60">Est. 2026 · Pondicherry</div>
        <div className="absolute bottom-[10%] left-[8%] right-[8%] flex flex-col gap-1">
          <Bar w="w-1/2" h="h-1" />
          <Bar w="w-1/3" h="h-1" />
        </div>
      </div>
    </div>
  );
}

/* One-page website in a browser frame */
function Web({ business }: V) {
  return (
    <div className="absolute inset-0 flex items-end justify-center px-[8%] pt-[10%]">
      <div className="sheet relative h-full w-full bg-white transition-transform duration-700 group-hover:-translate-y-1.5">
        <div className="flex items-center gap-1.5 border-b border-black/8 px-3 py-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-1.5 w-1.5 rounded-full bg-black/15" />
          ))}
          <div className="ml-2 h-1.5 flex-1 rounded-full bg-black/8" />
        </div>
        <div className="p-[6%]">
          <div className="flex items-center justify-between">
            <Brand business={business} />
            <div className="flex gap-2">
              <Bar w="w-6" h="h-1" />
              <Bar w="w-6" h="h-1" />
            </div>
          </div>
          <div className="display mt-[8%] max-w-[70%] text-[clamp(1rem,9cqw,2.4rem)] leading-[0.95]">
            Good things, made nearby.
          </div>
          <div className="mt-3 flex gap-2">
            <div className="bg-[var(--m-ink)] px-3 py-1 text-[7px] font-bold uppercase tracking-wider text-white">Order</div>
            <div className="border border-current px-3 py-1 text-[7px] font-bold uppercase tracking-wider opacity-60">Menu</div>
          </div>
          <div className="mt-[8%] grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-[4/3] bg-[var(--m-bg)]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const variants: Record<MockupVariant, (p: V) => React.ReactElement> = {
  poster: Poster,
  catalogue: Catalogue,
  social: Social,
  menu: MenuSheet,
  banner: Banner,
  editorial: Editorial,
  phone: Phone,
  card: Card,
  web: Web,
};
