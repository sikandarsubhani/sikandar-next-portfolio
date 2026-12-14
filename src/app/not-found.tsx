import type { Metadata } from "next";
import Link from "next/link";
import BrokenChain from "@/components/BrokenChain";
import Odometer404 from "@/components/Odometer404";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section data-bare style={{ "--n": "clamp(10rem,38.9vw,35rem)" } as React.CSSProperties} className="relative flex min-h-svh overflow-hidden flex-col justify-end gap-10 bg-signal px-page pt-28 pb-10 text-ink md:flex-row md:items-end md:justify-between md:pb-14">
      <div className="pointer-events-none absolute inset-x-0 top-[clamp(4rem,9svh,8rem)] px-page">
        <BrokenChain />
      </div>
      <Odometer404 />
      <div className="flex flex-col gap-8 md:h-[calc(var(--n)*0.9)] md:w-[calc(var(--n)*0.78)] md:justify-between md:gap-0">
        <div className="flex flex-col gap-5">
          <h1 className="font-display text-[clamp(3rem,calc(var(--n)*0.2),9rem)] leading-[0.92] uppercase">
            Page not found
          </h1>
          <p className="text-[clamp(1.25rem,calc(var(--n)*0.05),2rem)] leading-[1.3] font-medium">
            This page does not exist, or it moved.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/"
            className="rounded-full bg-ink px-9 py-5 text-lg font-semibold text-paper transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
          >
            Back to home
          </Link>
          <Link
            href="/#work"
            className="rounded-full border-[1.5px] border-ink px-9 py-5 text-lg font-semibold transition-colors duration-150 hover:bg-ink hover:text-paper"
          >
            See my work
          </Link>
        </div>
      </div>
    </section>
  );
}
