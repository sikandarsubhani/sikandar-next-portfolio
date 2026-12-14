import Link from "next/link";
import FlipWord from "./FlipWord";
import Parallax from "./Parallax";

const SUB =
  "Architecture, security, performance and release engineering. Bring me the platform that has to scale and I will own it end to end.";

const HOOKS: Array<string> = [
  "Whole platforms.",
  "Secure systems.",
  "Scale that holds.",
  "Lasting software.",
  "Clean handovers.",
];

function delay(value: string): React.CSSProperties {
  return { "--d": value } as React.CSSProperties;
}

function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="px-page relative flex md:min-h-[calc(100svh-var(--marquee-h))] flex-col justify-between overflow-hidden pt-24 md:pt-[clamp(6.25rem,14svh,8.5rem)] pb-8 md:pb-[clamp(0.75rem,3svh,3rem)]"
    >
      <Parallax speed={0.22} fade>
        <p
          className="enter flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b-2 border-ink pb-3 font-display text-[clamp(1.6rem,min(4.2vw,6svh),4.5rem)] leading-none uppercase"
          style={delay("0s")}
        >
          <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span>
              Muhammad <span className="text-signal">Sikandar</span> Subhani
            </span>
            <span className="font-mono text-[clamp(0.7rem,1.1vw,0.8125rem)] tracking-[0.14em] text-ink/70">
              Full-stack engineer
            </span>
          </span>
          <span className="font-mono text-[clamp(0.7rem,1.1vw,0.8125rem)] tracking-[0.14em] text-ink/70">
            Lahore, Pakistan
          </span>
        </p>
        <h1
          id="hero-title"
          className="mt-[clamp(0.75rem,3svh,2rem)] font-display text-[clamp(2.4rem,min(12.5vw,19svh),12rem)] leading-[0.9] uppercase"
        >
          <span className="line-mask" style={delay("0.1s")}>
            <span>I build</span>
          </span>
          <span className="line-mask text-signal" style={delay("0.25s")}>
            <span>
              <FlipWord words={HOOKS} interval={2600} />
            </span>
          </span>
        </h1>
      </Parallax>

      <Parallax speed={0.1} className="mt-[clamp(1rem,4svh,3rem)]">
        <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
          <p
            className="enter max-w-[40ch] text-base leading-[1.4] md:text-lg [@media(max-height:700px)]:text-sm"
            style={delay("0.7s")}
          >
            {SUB}
          </p>
          <div className="enter flex flex-wrap gap-3" style={delay("0.85s")}>
            <Link
              href="/#work"
              className="rounded-full bg-signal px-6 py-3.5 text-base font-semibold text-ink transition-transform duration-150 hover:scale-[1.04] active:scale-[0.97] md:px-8 md:py-4 md:text-lg"
            >
              View my work
            </Link>
            <Link
              href="/#contact"
              className="rounded-full border-[1.5px] border-ink px-6 py-3.5 text-base font-semibold transition-colors duration-150 hover:bg-ink hover:text-paper active:scale-[0.97] md:px-8 md:py-4 md:text-lg"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </Parallax>
    </section>
  );
}

export default Hero;
