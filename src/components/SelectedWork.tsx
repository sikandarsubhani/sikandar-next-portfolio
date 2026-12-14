import Link from "next/link";
import { FEATURED } from "@/data/projects";
import Parallax from "./Parallax";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const PANELS: Array<string> = [
  "bg-signal text-ink",
  "bg-ink text-paper",
  "bg-tile text-ink",
];

function SelectedWork() {
  const total = FEATURED.length;
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="px-page pt-14 pb-14 md:pt-[130px] md:pb-[150px]"
    >
      <SectionHeading id="work-title" title="Selected work" index="(03)" />

      <ol className="flex flex-col gap-6 md:gap-[14vh]">
        {FEATURED.map((project, i) => (
          <li
            key={project.slug}
            className="md:sticky"
            style={{ top: `calc(5.5rem + ${i} * 1.1rem)` }}
          >
            <article className="group grid overflow-hidden border-2 border-ink bg-paper md:min-h-[min(640px,calc(100svh-9rem))] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <div className="flex flex-col gap-8 p-6 md:justify-between md:p-10">
                <Reveal className="flex items-center justify-between font-mono text-xs tracking-[0.18em] text-ink/60 uppercase">
                  <span>
                    0{i + 1} / 0{total}
                  </span>
                  <span>{project.period}</span>
                </Reveal>

                <div className="flex flex-col gap-5">
                  <Reveal delay={0.05}>
                    <h3 className="font-display text-[clamp(2.4rem,4.4vw,4.75rem)] leading-[0.95] uppercase">
                      {project.title}
                    </h3>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <p className="max-w-[38ch] text-[17px] leading-[1.45] text-ink/80">
                      {project.summary}
                    </p>
                  </Reveal>
                  <Reveal delay={0.15}>
                    <p className="font-mono text-sm">
                      <span className="text-ink/55">Role </span>
                      {project.role}
                    </p>
                  </Reveal>
                </div>

                <div className="flex flex-col gap-6">
                  <Reveal delay={0.2}>
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.slice(0, 8).map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-ink/40 px-3 py-1 font-mono text-[12px]"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex w-fit items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-paper transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                  >
                    Read the case study
                    <Icon
                      name="arrow-right"
                      className="text-xl transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1.5"
                    />
                  </Link>
                </div>
              </div>

              <Reveal variant="clip" delay={0.1} className="min-h-[320px] md:min-h-0">
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`${project.title} case study`}
                  className={`relative flex h-full min-h-[inherit] overflow-hidden ${PANELS[i]}`}
                >
                  <Parallax speed={-0.1} className="absolute inset-0" innerClassName="h-full w-full">
                    <span
                      aria-hidden
                      className="absolute -top-[0.12em] right-[-0.04em] font-display text-[clamp(14rem,26vw,28rem)] leading-none opacity-[0.12]"
                    >
                      0{i + 1}
                    </span>
                  </Parallax>
                  <Parallax speed={0.08} className="relative mt-auto w-full" innerClassName="p-6 md:p-10">
                    <span className="block font-display text-[clamp(2.6rem,5vw,5.5rem)] leading-[0.9] uppercase transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03] origin-bottom-left">
                      {project.caption}
                    </span>
                  </Parallax>
                </Link>
              </Reveal>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default SelectedWork;
