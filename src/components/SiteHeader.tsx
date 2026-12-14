"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { BOOK_CALL, NAV, SITE } from "@/data/site";

function SiteHeader() {
  const [open, setOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!open) return () => window.removeEventListener("scroll", onScroll);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        data-chrome
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color] duration-300 ${
          scrolled || open
            ? "border-ink/15 bg-paper/90"
            : "border-transparent bg-paper/60"
        }`}
      >
        <div className="px-page relative flex h-16 items-center justify-between md:h-[72px]">
          <Link href="/" aria-label={`${SITE.name}, home`} className="relative z-10">
            <Logo className="h-9 md:h-10" priority />
          </Link>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-draw py-1 text-[15px] font-medium"
              >
                {item.label}
              </Link>
            ))}
            <BookCall className="rounded-full bg-signal px-5 py-2 text-sm font-semibold text-ink transition-transform duration-150 hover:scale-[1.04] active:scale-[0.97]" />
          </nav>

          <Link
            href="/#contact"
            className="link-draw hidden items-center gap-2.5 font-mono text-[12px] tracking-[0.16em] uppercase lg:flex"
          >
            <span aria-hidden className="pulse-dot size-2 rounded-full bg-signal" />
            Open to remote
          </Link>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="relative z-10 flex size-11 cursor-pointer items-center justify-center rounded-full bg-ink text-paper transition-transform duration-150 active:scale-[0.96] md:hidden"
          >
            <span aria-hidden className="relative block h-3.5 w-5">
              <span
                className="absolute inset-x-0 top-0 h-0.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                style={{ transform: open ? "translateY(6px) rotate(45deg)" : "none" }}
              />
              <span
                className="absolute inset-x-0 top-[6px] h-0.5 rounded-full bg-current transition-opacity duration-200"
                style={{ opacity: open ? 0 : 1 }}
              />
              <span
                className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                style={{ transform: open ? "translateY(-6px) rotate(-45deg)" : "none" }}
              />
            </span>
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          data-chrome
          className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-ink px-5 text-paper md:hidden"
        >
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="enter font-display text-[clamp(3.5rem,18vw,6rem)] leading-[0.95] uppercase"
              style={{ "--d": `${0.05 + i * 0.07}s` } as React.CSSProperties}
            >
              {item.label}
            </Link>
          ))}
          <BookCall
            onClick={() => setOpen(false)}
            className="enter mt-4 w-fit rounded-full bg-signal px-7 py-4 text-lg font-semibold text-ink"
          />
          <p className="mt-6 font-mono text-xs tracking-[0.14em] text-paper/60 uppercase">
            {SITE.location}. Open to remote.
          </p>
        </div>
      ) : null}
    </>
  );
}

type BookCallProps = { className: string; onClick?: () => void };

function BookCall({ className, onClick }: BookCallProps) {
  if (BOOK_CALL.external) {
    return (
      <a
        href={BOOK_CALL.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {BOOK_CALL.label}
      </a>
    );
  }
  return (
    <Link href={BOOK_CALL.href} onClick={onClick} className={className}>
      {BOOK_CALL.label}
    </Link>
  );
}

export default SiteHeader;
