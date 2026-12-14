import Parallax from "./Parallax";
import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";

type SectionHeadingProps = {
  id: string;
  title: string;
  index: string;
  tone?: "light" | "dark";
};

function SectionHeading({ id, title, index, tone = "light" }: SectionHeadingProps) {
  return (
    <div className="flex items-end justify-between gap-4 pb-8 md:pb-12">
      <Parallax speed={-0.05} className="min-w-0">
        <SplitReveal
          id={id}
          text={title}
          className="font-display text-[clamp(3.6rem,12vw,11.5rem)] leading-[0.9] uppercase"
        />
      </Parallax>
      <Reveal delay={0.3}>
        <span
          aria-hidden
          className={`mb-2 block font-mono text-[13px] tracking-[0.18em] ${
            tone === "dark" ? "text-paper/60" : "text-ink/60"
          }`}
        >
          {index}
        </span>
      </Reveal>
    </div>
  );
}

export default SectionHeading;
