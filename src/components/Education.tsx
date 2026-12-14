import { EDUCATION } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="px-page pt-14 pb-14 md:pt-[120px] md:pb-[120px]"
    >
      <SectionHeading id="education-title" title="Education" index="(06)" />
      <ul className="border-b border-ink/25">
        {EDUCATION.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            variant="rule"
            delay={i * 0.05}
            className="grid gap-4 py-8 md:grid-cols-[420px_1fr] md:gap-10"
          >
            <div>
              <h3 className="text-[1.6rem] leading-[1.1] font-semibold md:text-[2.125rem]">
                {item.title}
              </h3>
              <p className="mt-3 font-mono text-sm tracking-[0.14em] text-ink/60 uppercase">
                {item.place} / {item.period}
              </p>
            </div>
            <p className="max-w-[56ch] text-[1.1875rem] leading-[1.55]">{item.detail}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export default Education;
