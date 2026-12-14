"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = { figure: string; className?: string };

function CountUp({ figure, className = "" }: CountUpProps) {
  const target = parseInt(figure, 10);
  const suffix = figure.replace(/[0-9]/g, "");
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<number>(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setValue(0);
    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          setValue(Math.round(target * (1 - Math.pow(1 - t, 4))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={figure}>
      <span aria-hidden>
        {value}
        {suffix}
      </span>
    </span>
  );
}

export default CountUp;
