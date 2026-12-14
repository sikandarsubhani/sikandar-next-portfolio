"use client";

import "./globals.css";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col justify-center gap-8 bg-paper px-6 text-ink">
        <p className="font-mono text-sm tracking-[0.18em] text-signal uppercase">
          (Error) Something went wrong
        </p>
        <h1 className="max-w-[9em] text-5xl leading-[0.95] font-extrabold uppercase md:text-8xl">
          Something broke on my end.
        </h1>
        <div>
          <button
            type="button"
            onClick={() => retry()}
            className="cursor-pointer rounded-full bg-signal px-9 py-5 text-lg font-semibold text-ink"
          >
            Try again
          </button>
        </div>
        {error.digest ? (
          <p className="font-mono text-[13px] text-ink/55 uppercase">Error ID {error.digest}</p>
        ) : null}
      </body>
    </html>
  );
}
