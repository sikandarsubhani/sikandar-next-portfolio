"use client";

import { useEffect } from "react";
import { bindProgress } from "@/lib/parallax";

function ScrollProgress() {
  useEffect(() => bindProgress(), []);
  return (
    <div
      aria-hidden
      data-chrome
      className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-signal"
    />
  );
}

export default ScrollProgress;
