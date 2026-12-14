"use client";

import Link from "next/link";
import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section data-bare className="flex min-h-svh flex-col justify-between bg-paper px-page pt-28 pb-10 md:pt-32 md:pb-12">
      <div>
        <p className="font-mono text-sm tracking-[0.18em] text-signal uppercase">
          (Error) Something went wrong
        </p>
        <h1
          className="enter mt-6 max-w-[9em] font-display text-[clamp(3rem,12.2vw,10.9rem)] leading-[0.88] uppercase"
          style={{ "--d": "0.05s" } as React.CSSProperties}
        >
          Something broke on my end.
        </h1>
      </div>
      <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-8">
          <p className="max-w-[40ch] text-xl leading-[1.4] md:text-[22px]">
            The page hit an unexpected error. It is not you. Try again, and if it keeps
            happening, tell me and I will fix it.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => retry()}
              className="cursor-pointer rounded-full bg-signal px-9 py-5 text-lg font-semibold text-ink transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
            >
              Try again
            </button>
            <Link
              href="/"
              className="rounded-full border-[1.5px] border-ink px-9 py-5 text-lg font-semibold transition-colors duration-150 hover:bg-ink hover:text-paper"
            >
              Back to home
            </Link>
          </div>
        </div>
        {error.digest ? (
          <p className="font-mono text-[13px] tracking-[0.18em] text-ink/55 uppercase">
            Error ID {error.digest}
          </p>
        ) : null}
      </div>
    </section>
  );
}
