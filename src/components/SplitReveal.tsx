"use client";

import { useEffect, useRef } from "react";

type SplitRevealProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
  className?: string;
  delay?: number;
};

function SplitReveal({ text, as = "h2", id, className = "", delay = 0 }: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as "h2";
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.in = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      id={id}
      data-split
      className={className}
      style={{ "--d": `${delay}s` } as React.CSSProperties}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="split-word">
              <span style={{ "--i": i } as React.CSSProperties}>{word}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export default SplitReveal;
