import { SERVICES, STEPS } from "@/data/site";
import Parallax from "./Parallax";
import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";
import SectionHeading from "./SectionHeading";

function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-signal px-page pt-14 pb-14 text-ink md:pt-[110px] md:pb-[110px]"
    >
      <SectionHeading id="services-title" title="What I take on" index="(07)" />

      <ol className="border-b border-ink/50">
        {SERVICES.map((service, i) => (
          <Reveal
            as="li"
            key={service.title}
            variant="rule"
            delay={Math.min(i, 4) * 0.05}
            className="grid items-center gap-2 py-6 md:grid-cols-[80px_minmax(0,520px)_1fr] md:gap-10"
          >
            <span className="font-mono text-base">0{i + 1}</span>
            <h3 className="text-[1.75rem] leading-[1.1] font-semibold md:text-[2.5rem]">
              {service.title}
            </h3>
            <p className="max-w-[44ch] text-lg leading-[1.4] md:text-xl">{service.text}</p>
          </Reveal>
        ))}
      </ol>

      <div className="mt-20 md:mt-24">
        <Parallax speed={-0.05}>
          <SplitReveal
            as="h3"
            text="How I work"
            className="font-display text-[clamp(3rem,8.3vw,7.5rem)] leading-[0.9] uppercase"
          />
        </Parallax>
        <ol className="mt-10 grid gap-8 md:grid-cols-5 md:gap-6">
          {STEPS.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 0.1}
              className="group flex flex-col gap-3 border-t-2 border-ink pt-4"
            >
              <span aria-hidden className="font-display text-[5rem] leading-[0.9] transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-2 md:text-[6.9rem]">
                {i + 1}
              </span>
              <h4 className="text-[1.375rem] font-semibold">{step.title}</h4>
              <p className="text-base leading-[1.4]">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Services;
