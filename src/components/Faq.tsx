"use client";

import { useEffect, useRef, useState } from "react";
import { FAQ } from "@/data/site";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const [minHeight, setMinHeight] = useState<number>(0);
  const listRef = useRef<HTMLDivElement>(null);
  const headRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const bodyRefs = useRef<Array<HTMLDivElement | null>>([]);

  function toggle(index: number) {
    setOpen((current) => (current === index ? null : index));
  }

  useEffect(() => {
    // Reserve the tallest state up front, so opening or closing never moves what is below.
    function measure() {
      const heads = headRefs.current.reduce((sum, el) => sum + (el?.offsetHeight ?? 0), 0);
      const tallest = bodyRefs.current.reduce((max, el) => Math.max(max, el?.scrollHeight ?? 0), 0);
      setMinHeight(heads + tallest + FAQ.length);
    }
    measure();
    const list = listRef.current;
    const observer = new ResizeObserver(measure);
    if (list) observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="px-page pt-14 pb-14 md:pt-[120px] md:pb-[120px]"
    >
      <SectionHeading id="faq-title" title="Questions" index="(08)" />
      <div
        ref={listRef}
        className="border-b border-ink/25"
        style={minHeight ? { minHeight } : undefined}
      >
        {FAQ.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={item.question} variant="rule" delay={Math.min(i, 4) * 0.05}>
              <button
                ref={(el) => {
                  headRefs.current[i] = el;
                }}
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => toggle(i)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left"
              >
                <span className="text-[1.5rem] leading-[1.15] font-semibold md:text-[2.25rem]">
                  {item.question}
                </span>
                <Icon
                  name="plus"
                  className={`text-4xl transition-[transform,color] duration-[500ms] ease-[cubic-bezier(0.4,0,0.2,1)] md:text-5xl ${isOpen ? "rotate-45 text-signal" : ""}`}
                />
              </button>
              <div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                className={`grid transition-[grid-template-rows,visibility] duration-[500ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    ref={(el) => {
                      bodyRefs.current[i] = el;
                    }}
                  >
                    <p
                      className={`max-w-[60ch] pb-8 text-lg leading-[1.5] text-ink/85 transition-opacity duration-[500ms] md:text-xl ${isOpen ? "opacity-100" : "opacity-0"}`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default Faq;
