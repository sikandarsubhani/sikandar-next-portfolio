import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function CaseStudies() {
  return (
    <section
      id="case-studies"
      aria-labelledby="cases-title"
      className="bg-ink pt-14 pb-10 text-paper md:pt-[110px] md:pb-[70px]"
    >
      <div className="px-page">
        <SectionHeading id="cases-title" title="Case studies" index="(04)" tone="dark" />
      </div>
      <ol className="border-b border-paper/25">
        {PROJECTS.map((project, i) => (
          <Reveal as="li" key={project.slug} variant="rule" delay={Math.min(i, 4) * 0.05}>
            <Link
              href={`/work/${project.slug}`}
              className="row-sweep px-page group flex items-center justify-between gap-4 py-5 transition-colors duration-200 hover:text-ink md:py-[22px]"
            >
              <span className="flex min-w-0 items-center gap-5 md:gap-10">
                <span className="font-mono text-sm text-paper/70 group-hover:text-ink/70 md:text-base">
                  0{i + 1}
                </span>
                <span className="font-display text-[clamp(1.6rem,4.7vw,4.25rem)] leading-[1.05] uppercase">
                  {project.title}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-6 md:gap-7">
                <span className="hidden font-mono text-[15px] text-paper/80 group-hover:text-ink/80 md:inline">
                  {project.indexStack}
                </span>
                <Icon
                  name="arrow-up-right"
                  className="text-2xl transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:-translate-y-1 md:text-3xl"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export default CaseStudies;
