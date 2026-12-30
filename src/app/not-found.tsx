import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap grid min-h-[70svh] content-center gap-14 overflow-hidden py-20 md:grid-cols-2 md:items-center">
      <div>
        <h1 className="text-page tracking-[-0.02em]">Page not found</h1>
        <p className="mt-4 text-lead text-text-2">This page does not exist, or it moved.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/" className="button button-main">
            Back to home
          </Link>
          <Link href="/#work" className="button button-quiet">
            See my work
          </Link>
        </div>
      </div>
      <Image src="/drawings/torn.svg" alt="" width={490} height={390} unoptimized priority className="h-auto w-full max-w-md" />
    </section>
  );
}
