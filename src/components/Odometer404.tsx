"use client";

import { useEffect, useState } from "react";

const TARGET: Array<number> = [4, 0, 4];
const STEP = 0.9;
const DIGITS: Array<number> = Array.from({ length: 20 }, (_, i) => i % 10);

/** 404 rolled in like an odometer: each digit spins and lands on its number. */
function Odometer404() {
  const [landed, setLanded] = useState<boolean>(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setLanded(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <p
      aria-hidden
      className="flex font-display text-[length:var(--n)] leading-[0.9]"
    >
      {TARGET.map((digit, i) => {
        // The middle zero takes the long way round: a full extra turn.
        const index = digit === 0 ? 10 : digit + (i === 2 ? 10 : 0);
        return (
          <span key={i} className="block h-[0.9em] overflow-hidden">
            <span
              className="odometer-strip flex flex-col"
              style={{
                transform: `translateY(${landed ? -index * STEP : 0}em)`,
                transitionDelay: `${0.1 + i * 0.14}s`,
              }}
            >
              {DIGITS.map((n, k) => (
                <span key={k} className="block h-[0.9em]">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </p>
  );
}

export default Odometer404;
