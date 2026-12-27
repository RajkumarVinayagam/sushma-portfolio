import type { CSSProperties, ReactNode } from "react";
import type { MockupVariant, Palette } from "@/data/projects";

type Props = {
  variant: MockupVariant;
  palette: Palette;
  className?: string;
};

/**
 * Concept artwork drawn in HTML/CSS. Every piece is a finished layout with real wording for a
 * fictional business: no stock photos, no invented logos. Each frame carries a "Concept" mark.
 * Replace any of them with exported artwork by setting `image` / `images` in data/projects.ts.
 *
 * Sizing: the frame is a size container. A <Sheet> takes its width from the frame
 * (`min(cqw, cqh)`), then lays its content out at a fixed 600px and scales it, so everything inside is set in `cqw` of that 600px
 * and scales with the sheet in any frame, from a phone card to a 21:9 cover.
 */
export default function Mockup({ variant, palette, className = "" }: Props) {
  const style = {
    "--m-bg": palette.bg,
    "--m-ink": palette.ink,
    "--m-accent": palette.accent,
    "--m-paper": "#fffdf9",
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      style={style}
      className={`relative h-full w-full overflow-hidden bg-[var(--m-bg)] text-left text-[var(--m-ink)] [container-type:size] ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center gap-[3.5cqw]">{art[variant]}</div>
      <span className="absolute bottom-2 right-3 text-[8px] font-semibold uppercase tracking-[0.25em] opacity-40">Concept</span>
    </div>
  );
}

/* ---------- building blocks ---------- */

type SheetProps = {
  /** Width ÷ height of the piece. */
  r: number;
  /** Maximum width as a percentage of the frame width. */
  w: number;
  /** Maximum height as a percentage of the frame height. */
  h: number;
  className?: string;
  children: ReactNode;
};

/** Width every sheet is drawn at before it is scaled to fit its frame. */
const BASE = 600;

function Sheet({ r, w, h, className = "", children }: SheetProps) {
  return (
    <div
      className={`sheet relative shrink-0 overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [container-type:inline-size] ${className}`}
      style={{ width: `min(${w}cqw, ${(h * r).toFixed(2)}cqh)`, aspectRatio: String(r) }}
    >
      {/* The piece is laid out at a fixed 600px width and scaled down as a whole. Setting the
          type directly in container units made small frames hit the browser's minimum font
          size, which pushed the last lines off the sheet. tan(atan2(a, b)) is a / b. */}
      <div
        className="absolute left-0 top-0 origin-top-left [container-type:inline-size]"
        style={{ width: BASE, height: Math.round(BASE / r), transform: `scale(tan(atan2(100cqw, ${BASE}px)))` }}
      >
        {children}
      </div>
    </div>
  );
}

const caps = "font-semibold uppercase tracking-[0.2em]";
const paper = "bg-[var(--m-paper)]";
const accentBg = "bg-[var(--m-accent)] text-white";
const inkBg = "bg-[var(--m-ink)] text-[var(--m-paper)]";
const accentText = "text-[var(--m-accent)]";

/** Four buns, drawn as simple shapes. */
function Buns({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-end gap-[2.5cqw] ${className}`}>
      {[0.95, 0.7, 0.85, 0.6].map((o, i) => (
        <div key={i} className="relative h-[12cqw] flex-1 rounded-b-[2cqw] rounded-t-[999px] bg-[var(--m-accent)]" style={{ opacity: o }}>
          <span className="absolute left-[20%] top-[24%] h-[1cqw] w-[30%] rounded-full bg-white/60" />
        </div>
      ))}
    </div>
  );
}

/** A coffee cup with steam, drawn as simple shapes in the current text colour. */
function Cup({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-[26cqw] ${className}`}>
      <div className="ml-[7cqw] flex gap-[2.4cqw]">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-[7cqw] w-[1.1cqw] rounded-full bg-current opacity-50 ${i === 1 ? "-translate-y-[1.6cqw]" : ""}`} />
        ))}
      </div>
      <div className="relative mt-[1.6cqw]">
        <div className="ml-[3cqw] h-[13cqw] w-[18cqw] rounded-b-[8cqw] rounded-t-[1cqw] bg-current" />
        <div className="absolute left-[19cqw] top-[2cqw] h-[7.5cqw] w-[7.5cqw] rounded-full border-[1.5cqw] border-current" />
      </div>
      <div className="mt-[1.2cqw] h-[1.5cqw] w-[24cqw] rounded-full bg-current" />
    </div>
  );
}

/** Photo frame used in the social templates: where the shop owner drops a picture. */
function PhotoSlot({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[var(--m-bg)] ${className}`}>
      <div className="absolute -bottom-[18%] left-1/2 h-[82%] w-[46%] -translate-x-1/2 rounded-t-full bg-[var(--m-accent)] opacity-25" />
      <div className="absolute left-1/2 top-[16%] h-[20%] w-[18%] -translate-x-1/2 rounded-full bg-[var(--m-accent)] opacity-40" />
      <span className={`absolute bottom-[5%] right-[5%] text-[2.4cqw] ${caps} opacity-50`}>Your photo</span>
    </div>
  );
}

function MenuRow({ name, note, price }: { name: string; note: string; price: string }) {
  return (
    <div className="flex items-baseline gap-[1.6cqw]">
      <div className="min-w-0">
        <span className="text-[3.1cqw] font-medium">{name}</span>
        <span className="ml-[1.4cqw] text-[2.3cqw] opacity-60">{note}</span>
      </div>
      <span className="flex-1 translate-y-[-0.6cqw] border-b border-dotted border-current opacity-30" />
      <span className="w-[8cqw] text-right text-[3.1cqw] font-semibold tabular-nums">{price}</span>
    </div>
  );
}

function MenuSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className={`display border-b border-current/25 pb-[0.8cqw] text-[4.6cqw] italic ${accentText}`}>{title}</p>
      <div className="mt-[1.6cqw] flex flex-col gap-[1.2cqw]">{children}</div>
    </div>
  );
}

/** One square post from the boutique template kit. */
function TemplatePost({ kicker, title, foot, dark = false }: { kicker: string; title: ReactNode; foot: string; dark?: boolean }) {
  return (
    <div className={`sheet flex aspect-square flex-col justify-between p-[7%] [container-type:inline-size] ${dark ? inkBg : paper}`}>
      <div className={`flex items-center justify-between text-[4.6cqw] ${caps}`}>
        <span>Urban Boutique</span>
        <span className="h-[4cqw] w-[4cqw] rounded-full bg-[var(--m-accent)]" />
      </div>
      <div>
        <p className={`text-[4.6cqw] ${caps} ${dark ? "opacity-70" : accentText}`}>{kicker}</p>
        <p className="display mt-[3cqw] text-[19cqw] leading-[0.9]">{title}</p>
      </div>
      <p className="border-t border-current/25 pt-[3cqw] text-[5cqw]">{foot}</p>
    </div>
  );
}

const essay =
  "We tend to treat writing and design as two jobs. One person finds the words; another makes them look good. But a reader never meets them separately. The size of a headline tells you what matters before you have read it. The space around a paragraph tells you when to stop. A page is punctuated long before the first comma.";

/* ---------- the pieces ---------- */

const art: Record<MockupVariant, ReactNode> = {
  /* Local Bakery — A3 window poster. The price is the largest element. */
  "bakery-poster": (
    <Sheet r={0.707} w={78} h={88} className={`-rotate-[1.5deg] group-hover:rotate-0 ${paper}`}>
      <div className="flex h-full flex-col p-[8cqw]">
        <div className={`flex items-center justify-between text-[2.5cqw] ${caps} ${accentText}`}>
          <span>Local Bakery</span>
          <span>Baked this morning</span>
        </div>
        <p className="display mt-[7cqw] text-[13.5cqw] leading-[0.9]">
          The Weekend
          <br />
          <span className={`italic ${accentText}`}>Bun Box</span>
        </p>
        <div className="mt-[6cqw] flex items-end gap-[4cqw]">
          <p className="display text-[36cqw] leading-[0.78]">₹99</p>
          <p className={`mb-[3cqw] -rotate-[4deg] px-[3cqw] py-[1.6cqw] text-[2.9cqw] ${caps} ${accentBg}`}>Sat &amp; Sun only</p>
        </div>
        <p className="mt-[6cqw] max-w-[64cqw] text-[3.4cqw] leading-[1.45]">
          Any four buns, your choice, boxed and ready to take home. Ask at the counter.
        </p>
        <Buns className="mt-auto" />
        <div className={`mt-[4cqw] flex justify-between border-t border-current/25 pt-[2.5cqw] text-[2.3cqw] ${caps} opacity-70`}>
          <span>Open 7 am – 9 pm</span>
          <span>While stocks last</span>
        </div>
      </div>
    </Sheet>
  ),

  /* Local Bakery — A5 pamphlet, front and back */
  "bakery-pamphlet": (
    <>
      <Sheet r={0.707} w={40} h={78} className={`-rotate-[3deg] group-hover:-rotate-[5deg] ${accentBg}`}>
        <div className="flex h-full flex-col p-[9cqw]">
          <p className={`text-[3.2cqw] ${caps} opacity-85`}>Local Bakery</p>
          <p className="display mt-[8cqw] text-[16cqw] leading-[0.9]">
            The Weekend
            <br />
            <span className="italic">Bun Box</span>
          </p>
          <p className="display mt-auto text-[44cqw] leading-[0.8]">₹99</p>
          <p className={`mt-[5cqw] border-t border-white/40 pt-[3cqw] text-[3.2cqw] ${caps}`}>Sat &amp; Sun only</p>
        </div>
      </Sheet>
      <Sheet r={0.707} w={40} h={78} className={`rotate-[2deg] group-hover:rotate-[4deg] ${paper}`}>
        <div className="flex h-full flex-col p-[9cqw]">
          <p className={`text-[3.2cqw] ${caps} ${accentText}`}>What&apos;s in the box</p>
          <p className="display mt-[5cqw] text-[10cqw] leading-[0.95]">Pick any four.</p>
          <ul className="mt-[6cqw] flex flex-col text-[4.4cqw]">
            {["Milk bun", "Coconut bun", "Jam bun", "Butter bun", "Sweet bun"].map((b) => (
              <li key={b} className="flex items-center gap-[3cqw] border-b border-current/20 py-[2.4cqw]">
                <span className="h-[1.8cqw] w-[1.8cqw] rounded-full bg-[var(--m-accent)]" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <p className="text-[3.8cqw] leading-[1.45]">Want yours kept aside? Message us on WhatsApp before 10 am.</p>
            <p className={`mt-[4cqw] text-[3cqw] ${caps} opacity-70`}>Open 7 am – 9 pm</p>
          </div>
        </div>
      </Sheet>
    </>
  ),

  /* Local Bakery — WhatsApp status: the poster in a vertical crop */
  "bakery-status": (
    <Sheet r={0.5625} w={62} h={88} className={`group-hover:-translate-y-1.5 ${inkBg}`}>
      <div className="flex h-full flex-col p-[8cqw]">
        <div className="h-[0.9cqw] w-full rounded-full bg-white/25">
          <div className="h-full w-2/3 rounded-full bg-white/80" />
        </div>
        <div className={`mt-[5cqw] flex items-center gap-[3cqw] text-[3.6cqw] ${caps}`}>
          <span className="h-[7cqw] w-[7cqw] rounded-full bg-[var(--m-accent)]" />
          Local Bakery
        </div>
        <p className="display mt-[16cqw] text-[18cqw] leading-[0.9]">
          The Weekend
          <br />
          <span className="italic text-[var(--m-accent)]">Bun Box</span>
        </p>
        <p className="display mt-[8cqw] text-[50cqw] leading-[0.8]">₹99</p>
        <p className={`mt-[8cqw] self-start px-[4cqw] py-[2cqw] text-[3.8cqw] ${caps} ${accentBg}`}>Sat &amp; Sun only</p>
        <p className="mt-[6cqw] text-[4.6cqw] leading-[1.4] opacity-85">Any four buns, boxed and ready to take home.</p>
        <p className={`mt-auto border-t border-white/25 pt-[4cqw] text-center text-[3.4cqw] ${caps} opacity-80`}>Reply to keep a box aside</p>
      </div>
    </Sheet>
  ),

  /* Local Bakery — price tags */
  "bakery-tags": (
    <div className="grid w-[min(82cqw,110cqh)] grid-cols-2 gap-[3.5cqw]">
      {[
        { name: "Milk bun", price: "₹30", cls: `${paper} -rotate-[2deg]` },
        { name: "Coconut bun", price: "₹35", cls: `${paper} rotate-[1.5deg]` },
        { name: "Bun Box of four", price: "₹99", cls: `${accentBg} rotate-[1deg]` },
        { name: "Butter bun", price: "₹30", cls: `${paper} -rotate-[1.5deg]` },
      ].map((t) => (
        <div key={t.name} className={`sheet flex aspect-[1.55] flex-col justify-between p-[7%] [container-type:inline-size] ${t.cls}`}>
          <div className={`flex items-center justify-between text-[4.4cqw] ${caps} opacity-80`}>
            <span>Local Bakery</span>
            <span className="h-[5cqw] w-[5cqw] rounded-full border-[0.8cqw] border-current opacity-60" />
          </div>
          <div className="flex items-end justify-between gap-[3cqw]">
            <p className="display text-[11cqw] leading-[0.95]">{t.name}</p>
            <p className="display text-[26cqw] leading-[0.8]">{t.price}</p>
          </div>
        </div>
      ))}
    </div>
  ),

  /* Urban Boutique — feed post and story template */
  "boutique-feed": (
    <>
      <Sheet r={1} w={52} h={70} className={`group-hover:-translate-y-2 ${paper}`}>
        <div className="flex h-full flex-col p-[6cqw]">
          <div className={`flex items-center justify-between text-[2.6cqw] ${caps}`}>
            <span>Urban Boutique</span>
            <span className={accentText}>New in</span>
          </div>
          <PhotoSlot className="mt-[4cqw] flex-1" />
          <div className="mt-[4cqw] flex items-end justify-between">
            <p className="display text-[11cqw] leading-[0.9]">
              New <span className={`italic ${accentText}`}>arrivals</span>
            </p>
            <p className="text-right text-[2.8cqw] leading-[1.4]">
              The linen edit
              <br />
              In store now
            </p>
          </div>
        </div>
      </Sheet>
      <Sheet r={0.5625} w={27} h={70} className={`group-hover:translate-y-2 ${inkBg}`}>
        <div className="flex h-full flex-col p-[8cqw]">
          <div className="h-[1cqw] w-full rounded-full bg-white/25">
            <div className="h-full w-1/2 rounded-full bg-white/80" />
          </div>
          <p className={`mt-[6cqw] text-[4.4cqw] ${caps}`}>Urban Boutique</p>
          <PhotoSlot className="mt-[6cqw] flex-1 opacity-90" />
          <p className="display mt-[6cqw] text-[19cqw] leading-[0.9]">
            New <span className="italic text-[var(--m-accent)]">in</span>
          </p>
          <p className="mt-[3cqw] text-[5cqw] opacity-85">The linen edit</p>
          <p className={`mt-[6cqw] border-t border-white/25 pt-[4cqw] text-[4cqw] ${caps}`}>Visit the shop →</p>
        </div>
      </Sheet>
    </>
  ),

  /* Urban Boutique — restock post, with the caption formula it is written from */
  "boutique-restock": (
    <>
      <Sheet r={1} w={44} h={66} className={`-rotate-[2deg] group-hover:rotate-0 ${accentBg}`}>
        <div className="flex h-full flex-col justify-between p-[7cqw]">
          <div className={`flex items-center justify-between text-[2.8cqw] ${caps}`}>
            <span>Urban Boutique</span>
            <span>Restock</span>
          </div>
          <p className="display text-[21cqw] leading-[0.86]">
            Back
            <br />
            <span className="italic">in stock.</span>
          </p>
          <div className="flex items-end justify-between border-t border-white/40 pt-[3cqw] text-[3.4cqw]">
            <span>The white shirt · S to L</span>
            <span className={`text-[2.8cqw] ${caps}`}>Message us</span>
          </div>
        </div>
      </Sheet>
      <Sheet r={0.8} w={36} h={66} className={`rotate-[1.5deg] group-hover:rotate-[3deg] ${paper}`}>
        <div className="flex h-full flex-col p-[8cqw]">
          <p className={`text-[3.2cqw] ${caps} ${accentText}`}>Caption formula 02</p>
          <p className="display mt-[4cqw] text-[11cqw] leading-[0.95]">Restock</p>
          <ol className="mt-[6cqw] flex flex-col text-[4cqw]">
            {["What is back", "Sizes or colours", "How to get it"].map((t, i) => (
              <li key={t} className="flex gap-[4cqw] border-b border-current/20 py-[2.6cqw]">
                <span className={`font-semibold ${accentText}`}>0{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
          <p className={`mt-auto text-[3cqw] ${caps} opacity-60`}>Example</p>
          <p className="display mt-[2cqw] text-[6cqw] italic leading-[1.15]">
            “Back in stock: the white shirt, S to L. Message us to keep one aside.”
          </p>
        </div>
      </Sheet>
    </>
  ),

  /* Urban Boutique — four feed templates sharing one margin, type scale and accent */
  "boutique-templates": (
    <div className="grid w-[min(80cqw,80cqh)] grid-cols-2 gap-[3cqw]">
      <TemplatePost kicker="New in" title={<>New <span className={`italic ${accentText}`}>arrivals</span></>} foot="The linen edit" />
      <TemplatePost dark kicker="This week" title={<>10% <span className="italic text-[var(--m-accent)]">off</span></>} foot="On all dresses, until Sunday" />
      <TemplatePost dark kicker="Restock" title={<>Back <span className="italic text-[var(--m-accent)]">in stock</span></>} foot="The white shirt · S to L" />
      <TemplatePost kicker="Visit us" title={<>Open <span className={`italic ${accentText}`}>daily</span></>} foot="10 am – 8 pm" />
    </div>
  ),

  /* Neighbourhood Cafe — menu, page one. Prices in one aligned column. */
  "cafe-menu": (
    <Sheet r={0.707} w={78} h={88} className={`group-hover:rotate-[1deg] ${paper}`}>
      <div className="flex h-full flex-col p-[8cqw]">
        <div className="text-center">
          <p className={`text-[2.5cqw] ${caps} ${accentText}`}>Neighbourhood Cafe</p>
          <p className="display mt-[1cqw] text-[13cqw] italic leading-[0.9]">Menu</p>
        </div>
        <div className="mt-[4.5cqw] flex flex-col gap-[3.2cqw]">
          <MenuSection title="Coffee">
            <MenuRow name="Filter coffee" note="Strong, with milk" price="40" />
            <MenuRow name="Cappuccino" note="Double shot" price="90" />
            <MenuRow name="Cold coffee" note="Lightly sweet" price="110" />
          </MenuSection>
          <MenuSection title="Tea">
            <MenuRow name="Masala chai" note="Ginger, cardamom" price="30" />
            <MenuRow name="Lemon tea" note="Hot or iced" price="40" />
          </MenuSection>
          <MenuSection title="Bites">
            <MenuRow name="Butter toast" note="Two slices" price="50" />
            <MenuRow name="Veg sandwich" note="Grilled" price="90" />
            <MenuRow name="Banana cake" note="By the slice" price="70" />
          </MenuSection>
        </div>
        <div className={`mt-auto flex items-center justify-between px-[4cqw] py-[2.4cqw] ${accentBg}`}>
          <div>
            <p className={`text-[2.3cqw] ${caps} opacity-85`}>Opening combo</p>
            <p className="mt-[0.6cqw] text-[3.3cqw]">Any coffee + veg sandwich</p>
          </div>
          <p className="display text-[11cqw] leading-none">₹149</p>
        </div>
        <p className={`mt-[2.5cqw] text-center text-[2.1cqw] ${caps} opacity-60`}>Prices in rupees · Page 1 of 2</p>
      </div>
    </Sheet>
  ),

  /* Neighbourhood Cafe — Instagram launch post and story */
  "cafe-post": (
    <>
      <Sheet r={1} w={52} h={70} className={`group-hover:-translate-y-2 ${accentBg}`}>
        <div className="flex h-full flex-col justify-between p-[7cqw]">
          <div className={`flex items-center justify-between text-[2.6cqw] ${caps}`}>
            <span>Neighbourhood Cafe</span>
            <span>Opening week</span>
          </div>
          <div className="flex items-end justify-between">
            <p className="display text-[24cqw] leading-[0.84]">
              Now
              <br />
              <span className="italic">open.</span>
            </p>
            <Cup className="mb-[2cqw] opacity-90" />
          </div>
          <div className="flex items-end justify-between border-t border-white/40 pt-[3cqw]">
            <p className="text-[3.4cqw] leading-[1.4]">
              Opening combo
              <br />
              Any coffee + veg sandwich
            </p>
            <p className="display text-[13cqw] leading-none">₹149</p>
          </div>
        </div>
      </Sheet>
      <Sheet r={0.5625} w={27} h={70} className={`group-hover:translate-y-2 ${paper}`}>
        <div className="flex h-full flex-col p-[8cqw]">
          <div className="h-[1cqw] w-full rounded-full bg-black/15">
            <div className="h-full w-1/3 rounded-full bg-[var(--m-accent)]" />
          </div>
          <p className={`mt-[6cqw] text-[4.4cqw] ${caps} ${accentText}`}>Neighbourhood Cafe</p>
          <p className="display mt-[14cqw] text-[23cqw] leading-[0.88]">
            We&apos;re
            <br />
            <span className={`italic ${accentText}`}>open.</span>
          </p>
          <p className="mt-[7cqw] text-[5.4cqw] leading-[1.4]">Come and say hello this week.</p>
          <div className={`mt-auto px-[5cqw] py-[4cqw] ${accentBg}`}>
            <p className={`text-[3.8cqw] ${caps}`}>Opening combo</p>
            <p className="display mt-[1cqw] text-[17cqw] leading-none">₹149</p>
          </div>
        </div>
      </Sheet>
    </>
  ),

  /* Neighbourhood Cafe — table-top offer card (the same offer block as the menu and poster) */
  "cafe-card": (
    <>
      <Sheet r={0.72} w={46} h={78} className={`-rotate-[3deg] group-hover:-rotate-[5deg] ${paper}`}>
        <div className="flex h-full flex-col items-center p-[9cqw] text-center">
          <p className={`text-[3.2cqw] ${caps} ${accentText}`}>Neighbourhood Cafe</p>
          <p className="display mt-[10cqw] text-[17cqw] italic leading-[0.9]">
            Opening
            <br />
            combo
          </p>
          <p className={`display mt-[6cqw] text-[40cqw] leading-[0.8] ${accentText}`}>₹149</p>
          <p className="mt-[8cqw] text-[4.6cqw] leading-[1.4]">Any coffee + veg sandwich</p>
          <p className={`mt-auto w-full border-t border-current/25 pt-[4cqw] text-[3cqw] ${caps} opacity-70`}>This week only · Ask at the counter</p>
        </div>
      </Sheet>
      <Sheet r={0.72} w={32} h={56} className={`rotate-[4deg] group-hover:rotate-[6deg] ${accentBg}`}>
        <div className="flex h-full flex-col items-center justify-center p-[10cqw] text-center">
          <Cup className="opacity-95" />
          <p className="display mt-[10cqw] text-[13cqw] italic leading-[0.95]">Good morning, neighbour.</p>
          <p className={`mt-[8cqw] text-[3.8cqw] ${caps} opacity-85`}>Open 8 am – 9 pm</p>
        </div>
      </Sheet>
    </>
  ),

  /* Neighbourhood Cafe — launch poster */
  "cafe-poster": (
    <Sheet r={0.707} w={78} h={88} className={`rotate-[1.5deg] group-hover:rotate-0 ${accentBg}`}>
      <div className="flex h-full flex-col p-[8cqw]">
        <div className={`flex items-center justify-between text-[2.5cqw] ${caps}`}>
          <span>Neighbourhood Cafe</span>
          <span>Now open</span>
        </div>
        <p className="display mt-[9cqw] text-[18cqw] leading-[0.88]">
          A new cafe
          <br />
          <span className="italic">on your street.</span>
        </p>
        <p className="mt-[6cqw] max-w-[60cqw] text-[3.5cqw] leading-[1.45]">Coffee, chai and something to eat. Open every day from 8 am to 9 pm.</p>
        <Cup className="ml-auto mt-auto opacity-95" />
        <div className="mt-[6cqw] flex items-center justify-between bg-[var(--m-paper)] px-[4cqw] py-[3cqw] text-[var(--m-ink)]">
          <div>
            <p className={`text-[2.3cqw] ${caps} ${accentText}`}>Opening combo</p>
            <p className="mt-[0.6cqw] text-[3.3cqw]">Any coffee + veg sandwich</p>
          </div>
          <p className={`display text-[11cqw] leading-none ${accentText}`}>₹149</p>
        </div>
      </div>
    </Sheet>
  ),

  /* Personal project — editorial page. Type only. */
  "essay-page": (
    <Sheet r={0.707} w={78} h={88} className={`group-hover:-translate-y-1.5 ${paper}`}>
      <div className="flex h-full flex-col p-[9cqw]">
        <div className={`flex items-center justify-between border-b border-current/25 pb-[2.5cqw] text-[2.2cqw] ${caps}`}>
          <span className={accentText}>Essay</span>
          <span className="opacity-60">On reading and layout</span>
        </div>
        <p className="display mt-[8cqw] text-[19cqw] leading-[0.86]">
          Words
          <br />
          <span className="italic">that show.</span>
        </p>
        <p className="display mt-[5cqw] max-w-[62cqw] text-[5cqw] italic leading-[1.15] opacity-80">Why a layout is a kind of sentence, and how a page speaks before it is read.</p>
        <div className="mt-[6cqw] columns-2 gap-[5cqw] text-justify text-[2.45cqw] leading-[1.6]">
          <p>
            <span className={`display float-left mr-[1.2cqw] text-[11cqw] leading-[0.8] ${accentText}`}>W</span>
            {essay.slice(1)}
          </p>
        </div>
        <p className="display mt-auto border-l-[0.6cqw] border-[var(--m-accent)] pl-[3.5cqw] text-[7.4cqw] italic leading-[1.05]">“The layout is the sentence.”</p>
        <div className={`mt-[5cqw] flex justify-between text-[2.1cqw] ${caps} opacity-60`}>
          <span>Sushma</span>
          <span>01</span>
        </div>
      </div>
    </Sheet>
  ),

  /* Personal project — the same hierarchy in a single column for the web */
  "essay-web": (
    <Sheet r={1.42} w={88} h={84} className={`group-hover:-translate-y-1.5 ${paper}`}>
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-[0.8cqw] border-b border-black/10 px-[2cqw] py-[1.3cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[1cqw] w-[1cqw] rounded-full bg-black/15" />
          ))}
          <span className="ml-[1.5cqw] h-[1.4cqw] flex-1 rounded-full bg-black/[0.06]" />
        </div>
        <div className={`flex items-center justify-between px-[6cqw] pt-[2.6cqw] text-[1.25cqw] ${caps}`}>
          <span>Words that show</span>
          <span className="flex gap-[2.5cqw] opacity-60">
            <span>Essay</span>
            <span>About</span>
          </span>
        </div>
        <div className="mx-auto flex w-[54cqw] flex-1 flex-col justify-center pb-[3cqw]">
          <p className={`text-[1.25cqw] ${caps} ${accentText}`}>Essay · 3 minute read</p>
          <p className="display mt-[1.6cqw] text-[8.6cqw] leading-[0.88]">
            Words <span className="italic">that show.</span>
          </p>
          <p className="display mt-[1.8cqw] text-[2.5cqw] italic leading-[1.2] opacity-80">Why a layout is a kind of sentence, and how a page speaks before it is read.</p>
          <p className="mt-[2.2cqw] text-[1.45cqw] leading-[1.7]">{essay}</p>
          <p className="display mt-[2.4cqw] border-l-[0.3cqw] border-[var(--m-accent)] pl-[2cqw] text-[3.4cqw] italic leading-[1.1]">“The layout is the sentence.”</p>
        </div>
      </div>
    </Sheet>
  ),

  /* Personal project — pull quotes as a social series */
  "essay-quotes": (
    <div className="relative h-[min(84cqh,108cqw)] w-[min(82cqw,64cqh)]">
      {[
        { q: "The layout is the sentence.", cls: `${inkBg} left-0 top-0 -rotate-[2deg]`, n: "01" },
        { q: "White space is a pause.", cls: `${accentBg} right-0 top-[32.5%] rotate-[2deg]`, n: "02" },
        { q: "Hierarchy is emphasis you can see.", cls: `${paper} bottom-0 left-0 -rotate-[1.5deg]`, n: "03" },
      ].map((c) => (
        <div key={c.n} className={`sheet absolute aspect-square w-[47%] overflow-hidden transition-transform duration-700 [container-type:inline-size] group-hover:rotate-0 ${c.cls}`}>
          {/* Laid out at 300px and scaled to the card, for the same reason as <Sheet>. */}
          <div
            className="absolute left-0 top-0 flex h-[300px] w-[300px] origin-top-left flex-col justify-between p-[15px] [container-type:inline-size]"
            style={{ transform: "scale(tan(atan2(100cqw, 300px)))" }}
          >
            <div className={`flex justify-between text-[4cqw] ${caps} opacity-75`}>
              <span>Words that show</span>
              <span>{c.n} / 03</span>
            </div>
            <p className="display text-[15cqw] italic leading-[0.98]">“{c.q}”</p>
            <p className={`text-[4cqw] ${caps} opacity-75`}>From the essay</p>
          </div>
        </div>
      ))}
    </div>
  ),
};
