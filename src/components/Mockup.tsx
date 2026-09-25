import type { MockupVariant } from "@/data/projects";

type Props = {
  variant: MockupVariant;
  palette: { bg: string; ink: string; accent: string };
  className?: string;
};

/**
 * Pure-CSS placeholder compositions that stand in for real artwork.
 * They are intentionally abstract (bars, blocks, frames) — not fake photographs.
 * Replace by setting `image` on a project in data/projects.ts.
 */
export default function Mockup({ variant, palette, className = "" }: Props) {
  const { bg, ink, accent } = palette;
  const style = { "--m-bg": bg, "--m-ink": ink, "--m-accent": accent } as React.CSSProperties;

  return (
    <div
      aria-hidden="true"
      style={style}
      className={`relative h-full w-full overflow-hidden bg-[var(--m-bg)] text-[var(--m-ink)] ${className}`}
    >
      {variant === "poster" && <Poster />}
      {variant === "catalogue" && <Catalogue />}
      {variant === "social" && <Social />}
      {variant === "menu" && <MenuSheet />}
      {variant === "banner" && <Banner />}
      {variant === "editorial" && <Editorial />}
    </div>
  );
}

const Bar = ({ w, h = "h-1.5", op = "opacity-30", extra = "" }: { w: string; h?: string; op?: string; extra?: string }) => (
  <div className={`${w} ${h} ${op} rounded-full bg-current ${extra}`} />
);

function Poster() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[9%]">
      <div className="paper-shadow relative aspect-[3/4] h-full max-h-full rotate-[-3deg] bg-white p-[7%] transition-transform duration-700 group-hover:rotate-[-1deg]">
        <div className="flex items-center justify-between">
          <Bar w="w-1/3" />
          <div className="h-3 w-3 rounded-full bg-[var(--m-accent)]" />
        </div>
        <div className="mt-[14%] font-[family-name:var(--font-display)] text-[clamp(1.6rem,7cqw,3.4rem)] leading-[0.9]">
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
          <div className="rounded-full bg-[var(--m-ink)] px-3 py-1 text-[10px] font-bold tracking-wide text-white">
            20% OFF
          </div>
          <Bar w="w-1/4" />
        </div>
      </div>
      <div className="paper-shadow absolute bottom-[8%] right-[8%] w-[38%] rotate-[8deg] rounded-[10px] bg-[var(--m-accent)] p-3 text-white transition-transform duration-700 group-hover:translate-y-[-6px] group-hover:rotate-[5deg]">
        <div className="text-[9px] font-bold uppercase tracking-widest opacity-80">WhatsApp</div>
        <div className="mt-1 h-1.5 w-3/4 rounded-full bg-white/60" />
        <div className="mt-1 h-1.5 w-1/2 rounded-full bg-white/60" />
      </div>
    </div>
  );
}

function Catalogue() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[8%]">
      <div className="paper-shadow grid h-full w-full max-w-[92%] grid-cols-2 bg-white">
        <div className="border-r border-black/8 p-[8%]">
          <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--m-accent)]">Catalogue</div>
          <div className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.2rem,5cqw,2.4rem)] leading-none">
            Home
            <br />
            Edit
          </div>
          <div className="mt-[10%] grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="aspect-square rounded-sm bg-[var(--m-bg)] transition-transform duration-500 group-hover:scale-[1.03]" />
            ))}
          </div>
        </div>
        <div className="p-[8%]">
          <div className="aspect-[4/5] w-full rounded-sm bg-[var(--m-accent)]/15" />
          <div className="mt-3 flex flex-col gap-1.5">
            <Bar w="w-3/4" op="opacity-60" />
            <Bar w="w-1/2" />
            <Bar w="w-1/3" op="opacity-90" extra="bg-[var(--m-accent)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Social() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[4%] p-[10%]">
      <div className="paper-shadow aspect-square w-[52%] rounded-[6px] bg-white p-[5%] transition-transform duration-700 group-hover:-translate-y-2">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[var(--m-accent)]" />
          <Bar w="w-1/3" h="h-1" />
        </div>
        <div className="mt-[6%] aspect-[4/3] w-full rounded-[4px] bg-[var(--m-bg)]" />
        <div className="mt-[5%] font-[family-name:var(--font-display)] text-[clamp(0.9rem,3.6cqw,1.6rem)] leading-tight">
          New arrivals
        </div>
        <div className="mt-2 flex gap-1.5">
          <Bar w="w-1/3" h="h-1" />
          <Bar w="w-1/4" h="h-1" />
        </div>
      </div>
      <div className="paper-shadow aspect-[9/16] w-[26%] rounded-[8px] bg-[var(--m-ink)] p-[3%] text-white transition-transform duration-700 group-hover:translate-y-2">
        <div className="h-1 w-3/4 rounded-full bg-white/40" />
        <div className="mt-[30%] font-[family-name:var(--font-display)] text-[clamp(0.7rem,2.6cqw,1.1rem)] leading-tight">
          Story
        </div>
        <div className="mt-2 h-1 w-1/2 rounded-full bg-[var(--m-accent)]" />
        <div className="mt-[40%] mx-auto h-5 w-5 rounded-full border border-white/40" />
      </div>
    </div>
  );
}

function MenuSheet() {
  const rows = [80, 60, 70, 55, 75, 65];
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[9%]">
      <div className="paper-shadow relative aspect-[3/4] h-full bg-white p-[8%] transition-transform duration-700 group-hover:rotate-[1.5deg]">
        <div className="text-center">
          <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-[var(--m-accent)]">Menu</div>
          <div className="mt-1 font-[family-name:var(--font-display)] text-[clamp(1.2rem,5cqw,2.2rem)] italic">
            Lunch
          </div>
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
      <div className="paper-shadow absolute left-[6%] top-[10%] w-[30%] rotate-[-7deg] bg-[var(--m-accent)] p-3 text-white transition-transform duration-700 group-hover:rotate-[-10deg]">
        <div className="font-[family-name:var(--font-display)] text-[clamp(0.9rem,3.6cqw,1.5rem)] leading-none">₹149</div>
        <div className="mt-1 text-[8px] font-bold uppercase tracking-widest opacity-80">Combo</div>
      </div>
    </div>
  );
}

function Banner() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-[6%] p-[8%]">
      <div className="paper-shadow relative aspect-[2/1] w-full overflow-hidden bg-[var(--m-ink)] p-[5%] text-[var(--m-bg)]">
        <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[var(--m-accent)] opacity-90 transition-transform duration-700 group-hover:scale-125" />
        <div className="absolute bottom-3 left-[40%] h-2 w-2 rotate-45 bg-[var(--m-accent)]" />
        <div className="absolute right-[28%] top-4 h-1.5 w-1.5 rounded-full bg-white/70" />
        <div className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-70">Festival sale</div>
        <div className="mt-1 font-[family-name:var(--font-display)] text-[clamp(1.3rem,6cqw,2.8rem)] leading-none">
          Up to <span className="text-[var(--m-accent)]">50%</span>
        </div>
        <div className="mt-3 h-1 w-1/3 rounded-full bg-white/40" />
      </div>
      <div className="flex w-full gap-[4%]">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="paper-shadow aspect-square flex-1 bg-[var(--m-ink)]/90 p-3 text-white transition-transform duration-500 group-hover:-translate-y-1"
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

function Editorial() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[9%]">
      <div className="paper-shadow relative aspect-[3/4] h-full bg-white p-[8%]">
        <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-[var(--m-accent)]">Essay · 01</div>
        <div className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.2rem,5.2cqw,2.5rem)] leading-[0.95]">
          Words
          <br />
          that show
        </div>
        <div className="mt-[8%] grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            {[100, 90, 95, 70, 100, 85, 60].map((w, i) => (
              <div key={i} className="h-1 rounded-full bg-current opacity-25" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="flex flex-col gap-1.5">
            {[95, 100, 80, 90, 65, 100, 75].map((w, i) => (
              <div key={i} className="h-1 rounded-full bg-current opacity-25" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
        <div className="absolute bottom-[8%] left-[8%] right-[8%] border-l-2 border-[var(--m-accent)] pl-3 font-[family-name:var(--font-display)] text-[clamp(0.7rem,2.6cqw,1rem)] italic leading-snug opacity-80 transition-transform duration-500 group-hover:translate-x-1">
          “The layout is the sentence.”
        </div>
      </div>
    </div>
  );
}
