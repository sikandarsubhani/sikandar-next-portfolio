"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SITE } from "@/data/site";

type ErrorPageProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="wrap flex min-h-[70svh] flex-col justify-center py-20">
      <h1 className="text-page tracking-[-0.02em]">This page failed to load</h1>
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
        <Link href="/" className="button button-quiet">
          Back to home
        </Link>
      </div>
    </section>
  );
}
