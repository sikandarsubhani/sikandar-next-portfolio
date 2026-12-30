"use client";

import { SITE } from "@/data/site";
import { instrument } from "@/lib/fonts";
import "./globals.css";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  return (
    <html lang="en" className={instrument.variable}>
      <title>This site failed to load</title>
      <body className="wrap flex min-h-svh flex-col justify-center py-20">
        <h1 className="text-page tracking-[-0.02em]">This site failed to load</h1>
        <p className="mt-4 max-w-[48ch] text-lead text-text-2">
          Try again. If it still fails, email{" "}
          <a href={`mailto:${SITE.email}`} className="link [overflow-wrap:anywhere]">
            {SITE.email}
          </a>
          {error.digest ? ` with this error ID: ${error.digest}.` : "."}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="button button-main"
          >
            Try again
          </button>
          {/* A full page load, because the app itself has failed. */}
          <a href="/" className="button button-quiet">
            Back to home
          </a>
        </div>
      </body>
    </html>
  );
}
