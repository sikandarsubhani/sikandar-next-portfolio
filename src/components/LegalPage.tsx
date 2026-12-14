import Link from "next/link";
import Icon from "./Icon";
import type { LegalDoc } from "@/data/legal";

type LegalPageProps = { doc: LegalDoc };

function LegalPage({ doc }: LegalPageProps) {
  return (
    <article className="px-page pt-32 pb-16 md:pt-44 md:pb-28">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-sm tracking-[0.18em] text-ink/60 uppercase hover:text-ink"
      >
        <Icon name="arrow-left" className="text-base" />
        Home
      </Link>
      <h1 className="mt-8 font-display text-[clamp(3rem,10.4vw,9.4rem)] leading-[0.9] uppercase">
        {doc.title}
      </h1>
      <p className="mt-6 max-w-[40ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-snug font-medium">
        {doc.summary}
      </p>
      <p className="mt-4 font-mono text-[13px] text-ink/55">
        Last updated <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
      </p>

      <div className="mt-12 border-t border-ink/20 md:mt-20">
        {doc.sections.map((section) => (
          <section
            key={section.title}
            className="grid gap-4 border-b border-ink/20 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12 md:py-12"
          >
            <h2 className="text-2xl font-semibold md:text-3xl">{section.title}</h2>
            <div className="flex max-w-[68ch] flex-col gap-4 text-lg leading-relaxed text-ink/80">
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.items ? (
                <ul className="list-disc pl-5">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default LegalPage;
