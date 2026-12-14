import { MARQUEE_ITEMS } from "@/data/site";

function MarqueeRow({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-[0.3em] pr-[0.3em] font-display text-[length:var(--marquee-font)] leading-none uppercase"
    >
      {MARQUEE_ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-[0.3em]">
          {item}
          <span className="text-signal">/</span>
        </li>
      ))}
    </ul>
  );
}

function Marquee() {
  return (
    <section
      aria-label="Core stack"
      className="group flex h-[var(--marquee-h)] items-center overflow-hidden bg-ink text-paper"
    >
      <div className="marquee-track flex group-hover:[animation-play-state:paused]">
        <MarqueeRow />
        <MarqueeRow hidden />
      </div>
    </section>
  );
}

export default Marquee;
