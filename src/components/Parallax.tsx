"use client";

import { useEffect, useRef } from "react";
import { registerParallax } from "@/lib/parallax";

type ParallaxProps = {
  children: React.ReactNode;
  /** Positive moves the layer slower than the page, negative faster. */
  speed?: number;
  fade?: boolean;
  className?: string;
  innerClassName?: string;
};

function Parallax({
  children,
  speed = 0.15,
  fade = false,
  className = "",
  innerClassName = "",
}: ParallaxProps) {
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = inner.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return registerParallax({ el, speed, fade });
  }, [speed, fade]);

  return (
    <div className={className}>
      <div ref={inner} data-parallax className={innerClassName}>
        {children}
      </div>
    </div>
  );
}

export default Parallax;
