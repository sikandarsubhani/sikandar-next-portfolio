import { CARE_TAGS } from "@/data/site";
import Parallax from "./Parallax";
import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";
import Stats from "./Stats";

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-page pt-16 md:pt-[130px]"
    >
      <div className="grid gap-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-14">
        <Reveal>
          <h2
            id="about-title"
            className="font-mono text-sm tracking-[0.18em] text-ink/60 uppercase"
          >
            (02) About
          </h2>
        </Reveal>

        <div className="flex flex-col gap-10 md:gap-14">
          <Reveal delay={0.05}>
            <p className="max-w-[34ch] text-[clamp(1.5rem,2.8vw,2.75rem)] leading-[1.25] font-medium">
              I am Sikandar, a software engineer from Lahore. I started in 2019 by automating a
              chore, and I have been building things that remove work ever since.{" "}
              <span className="text-ink/45">
                Today I lead the frontend and architecture at APIFreaks. I built its PDF product
                from nothing, took its tools from a handful to the full catalogue, and look after
                the shared library and the API specs behind 100+ APIs. Before that I built a UK
                studio’s whole business system on my own. I pick the simplest design that holds up
                as things grow, and I stay to answer for it in production.
              </span>
            </p>
          </Reveal>

          <Parallax speed={-0.06}>
            <SplitReveal
              as="p"
              text="Fast to load. Hard to abuse. Easy to hand over."
              className="font-display text-[clamp(2.6rem,6.4vw,7rem)] leading-[0.92] text-signal uppercase"
            />
          </Parallax>

          <Reveal delay={0.1}>
            <ul className="flex flex-wrap gap-3">
              {CARE_TAGS.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-ink/40 px-4 py-2 text-[15px] font-medium transition-colors duration-150 hover:bg-ink hover:text-paper"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <Stats />
    </section>
  );
}

export default About;
