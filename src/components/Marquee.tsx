type Props = {
  items: string[];
  reverse?: boolean;
  /** Seconds for one full loop. */
  duration?: number;
  outline?: boolean;
  className?: string;
};

/** Pure-CSS horizontal typography marquee. Decorative — hidden from assistive tech. */
export default function Marquee({ items, reverse = false, duration = 40, outline = false, className = "" }: Props) {
  return (
    <div aria-hidden="true" className={`overflow-hidden ${className}`}>
      <div
        className={`marquee-track flex w-max whitespace-nowrap ${reverse ? "reverse" : ""}`}
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center">
            {items.map((t) => (
              <span key={t} className="flex items-center">
                <span className={`display px-6 text-[clamp(2rem,5vw,4.5rem)] ${outline ? "outline-text" : ""}`}>
                  {t}
                </span>
                <span className="mx-2 h-2 w-2 rounded-full bg-blue" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
