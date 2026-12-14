import { FACTS } from "@/data/site";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

function Stats() {
  return (
    <ul className="mt-20 grid border-y-2 border-ink md:mt-28 md:grid-cols-2">
      {FACTS.map((fact, i) => (
        <Reveal
          as="li"
          key={fact.label}
          delay={i * 0.12}
          variant="up"
          className="flex flex-col justify-between gap-10 border-b border-ink/25 py-8 last:border-b-0 md:gap-16 md:border-b-0 md:border-l md:border-ink/25 md:px-8 md:py-10 md:first:border-l-0 md:first:pl-0"
        >
          <span className="font-mono text-xs tracking-[0.2em] text-ink/60 uppercase">
            0{i + 1}
          </span>
          <div className="flex flex-col gap-3">
            <CountUp
              figure={fact.figure}
              className="font-display text-[clamp(4.5rem,10vw,10rem)] leading-[0.85]"
            />
            <span className="text-lg font-medium md:text-xl">{fact.label}</span>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export default Stats;
