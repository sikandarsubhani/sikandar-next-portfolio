import type { LegalDoc } from "@/data/legal";

type LegalPageProps = { doc: LegalDoc };

function LegalPage({ doc }: LegalPageProps) {
  return (
    <article className="wrap pt-12 pb-20 md:pt-20 md:pb-28">
      <div className="max-w-[44rem]">
        <h1 className="text-page tracking-[-0.02em]">{doc.title}</h1>
        <p className="mt-4 text-lead text-text-2">{doc.summary}</p>
        <p className="mt-3 text-small text-text-2">
          Last updated <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
        </p>
        {doc.sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-lead">{section.title}</h2>
            {section.paragraphs.map((text) => (
              <p key={text} className="mt-2 [overflow-wrap:anywhere]">
                {text}
              </p>
            ))}
            {section.items ? (
              <ul className="mt-2 list-disc pl-5">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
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
