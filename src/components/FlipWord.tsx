"use client";

import { useEffect, useState } from "react";

type FlipWordProps = {
  words: Array<string>;
  interval?: number;
  className?: string;
};

function FlipWord({ words, interval = 2200, className = "" }: FlipWordProps) {
  const [index, setIndex] = useState<number>(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  const previous = (index - 1 + words.length) % words.length;

  return (
    <span className={`inline-grid -my-[0.08em] overflow-hidden py-[0.08em] align-bottom ${className}`}>
      {words.map((word, i) => {
        const state = i === index ? "now" : i === previous ? "gone" : "next";
        return (
          <span
            key={word}
            aria-hidden
            className="[grid-area:1/1]"
            style={{
              transform:
                state === "now"
                  ? "translateY(0)"
                  : state === "gone"
                    ? "translateY(-150%)"
                    : "translateY(150%)",
              transition:
                state === "next"
                  ? "none"
                  : "transform 0.65s cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}

export default FlipWord;
