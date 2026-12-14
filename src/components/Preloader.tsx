"use client";

import { useEffect, useState } from "react";

const COUNT_MS = 3400;
const HOLD_MS = 500;
const EXIT_MS = 700;
/** The screen is gone this long after the page starts loading, however slow the device. */
const WINDOW_MS = 5000;
const STRIP: Array<string> = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

type Phase = "count" | "exit" | "done";

/**
 * Shown on every full page load. The number rolls like an odometer from 0 to 100,
 * holds on 100, then the screen lifts away. Nothing under it can show early.
 */
function Preloader() {
  const [value, setValue] = useState<number>(0);
  const [phase, setPhase] = useState<Phase>("count");

  useEffect(() => {
    const root = document.documentElement;
    // The inline script in the layout already gave up and showed the page.
    const released = root.hasAttribute("data-stuck");
    root.dataset.booted = "";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!released) root.style.overflow = "hidden";
    let frame = 0;
    let timer = 0;
    const start = performance.now();
    const left = WINDOW_MS - start - HOLD_MS - EXIT_MS;
    const duration = reduced ? 400 : Math.min(COUNT_MS, Math.max(600, left));

    function tick(now: number) {
      const t = Math.min(1, (now - start) / duration);
      setValue(easeInOut(t) * 100);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }
      timer = window.setTimeout(() => {
        setPhase("exit");
        root.removeAttribute("data-loading");
        root.style.overflow = "";
        timer = window.setTimeout(() => setPhase("done"), EXIT_MS);
      }, HOLD_MS);
    }
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      root.style.overflow = "";
      root.removeAttribute("data-loading");
    };
  }, []);

  if (phase === "done") return null;

  const ones = value % 10;
  const tens = Math.floor(value / 10) + clamp(ones - 9);
  const hundreds = clamp(value - 99);
  const shown = Math.round(value);

  return (
    <div
      id="preloader"
      data-bare
      role="status"
      aria-label={`Loading ${shown} percent`}
      className="fixed inset-0 z-[70] flex flex-col justify-between bg-ink px-page pt-24 pb-10 text-paper md:pt-28 md:pb-12"
      style={{
        transform: phase === "exit" ? "translateY(-100%)" : "translateY(0)",
        transition: `transform ${EXIT_MS}ms cubic-bezier(0.77, 0, 0.175, 1)`,
      }}
    >
      <p className="font-mono text-[13px] tracking-[0.2em] text-signal uppercase">Loading</p>
      <div aria-hidden>
        <div className="flex items-start gap-2 md:gap-4">
          <div className="flex font-display text-[length:clamp(8rem,32vw,30rem)] leading-[0.9] tabular-nums">
            <Column offset={hundreds} items={["", "1"]} width={hundreds > 0 ? "0.5em" : "0em"} />
            <Column offset={tens} items={STRIP} width="0.5em" />
            <Column offset={ones} items={STRIP} width="0.5em" />
          </div>
          <span className="pt-[1.6vw] font-display text-[clamp(2.5rem,10vw,9rem)] leading-[0.9] text-signal">
            %
          </span>
        </div>
        <div className="mt-6 h-2 w-full bg-paper/20 md:mt-8 md:h-3">
          <div className="h-full bg-signal" style={{ width: `${value}%` }} />
        </div>
        <p className="mt-5 text-xl font-medium">Setting up the page.</p>
      </div>
    </div>
  );
}

type ColumnProps = { offset: number; items: Array<string>; width: string };

function Column({ offset, items, width }: ColumnProps) {
  return (
    <span className="block h-[0.9em] overflow-hidden" style={{ width, textAlign: "center" }}>
      <span className="flex flex-col" style={{ transform: `translateY(${-offset * 0.9}em)` }}>
        {items.map((item, i) => (
          <span key={i} className="block h-[0.9em]">
            {item}
          </span>
        ))}
      </span>
    </span>
  );
}

function clamp(n: number): number {
  return Math.min(1, Math.max(0, n));
}

function easeInOut(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export default Preloader;
