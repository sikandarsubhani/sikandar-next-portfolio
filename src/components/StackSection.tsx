import { STACK } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="px-page pt-14 pb-14 md:pt-[120px] md:pb-[120px]"
    >
      <SectionHeading id="stack-title" title="Depth" index="(05)" />
      <ul className="border-b border-ink/25">
        {STACK.map((group, i) => (
          <Reveal
            as="li"
            key={group.group}
            variant="rule"
            delay={Math.min(i, 4) * 0.05}
            className="grid gap-4 py-7 md:grid-cols-[420px_1fr] md:gap-10"
          >
            <h3 className="text-[1.6rem] leading-[1.1] font-semibold md:text-[2.125rem]">
              {group.group}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-ink/50 px-4 py-2 font-mono text-[15px] transition-colors duration-150 hover:bg-ink hover:text-paper"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export default StackSection;
