import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { PROJECTS, getNeighbours, getProject } from "@/data/projects";
import { SITE } from "@/data/site";

type WorkPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams(): Array<{ slug: string }> {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      siteName: SITE.name,
      title: project.title,
      description: project.summary,
      url: `/work/${project.slug}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: ["/opengraph-image"],
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getNeighbours(project.slug);

  const meta: Array<{ label: string; value: string }> = [];
  if (project.role) meta.push({ label: "Role", value: project.role });
  if (project.period) meta.push({ label: "Period", value: project.period });

  return (
    <article>
      <header className="px-page pt-32 pb-16 md:pt-44 md:pb-24">
        <Link
          href="/#case-studies"
          className="inline-flex items-center gap-2 font-mono text-sm tracking-[0.18em] text-ink/60 uppercase hover:text-ink"
        >
          <Icon name="arrow-left" className="text-base" />
          All case studies
        </Link>
        <h1 className="mt-8 max-w-[12em] font-display text-[clamp(3rem,10.4vw,9.4rem)] leading-[0.9] uppercase">
          {project.title}
        </h1>
        <p className="mt-8 max-w-[38ch] text-xl leading-[1.45] md:text-2xl">{project.summary}</p>
      </header>

      <div className="grid gap-12 border-t border-ink/25 px-page py-14 md:grid-cols-[1fr_2fr] md:gap-20 md:py-20">
        <dl className="flex flex-col gap-8">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-xs tracking-[0.2em] text-ink/55 uppercase">
                {m.label}
              </dt>
              <dd className="mt-1.5 text-xl font-medium">{m.value}</dd>
            </div>
          ))}
          <div>
            <dt className="font-mono text-xs tracking-[0.2em] text-ink/55 uppercase">Stack</dt>
            <dd className="mt-3">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-ink/50 px-3.5 py-1.5 font-mono text-[13px]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-14">
          <Reveal>
            <h2 className="font-mono text-sm tracking-[0.18em] text-ink/60 uppercase">Overview</h2>
            <p className="mt-5 max-w-[34ch] text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.3] font-medium">
              {project.overview}
            </p>
          </Reveal>
          <section aria-label="The story" className="flex flex-col gap-12">
            {project.story.map((chapter, i) => (
              <Reveal key={chapter.title} className="grid gap-3 md:grid-cols-[120px_1fr] md:gap-8">
                <span className="font-display text-[3.5rem] leading-[0.9] text-signal md:text-[4.5rem]">
                  0{i + 1}
                </span>
                <div>
                  <h2 className="font-mono text-sm tracking-[0.18em] text-ink/60 uppercase">
                    {chapter.title}
                  </h2>
                  <p className="mt-4 max-w-[48ch] text-[1.1875rem] leading-[1.55]">
                    {chapter.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </section>
          {project.userStories ? (
            <Reveal>
              <h2 className="font-mono text-sm tracking-[0.18em] text-ink/60 uppercase">
                User stories
              </h2>
              <ul className="mt-5 border-b border-ink/25">
                {project.userStories.map((story) => (
                  <li
                    key={story}
                    className="border-t border-ink/25 py-4 text-[1.0625rem] leading-[1.5] md:text-lg"
                  >
                    {story}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
          <Reveal>
            <h2 className="font-mono text-sm tracking-[0.18em] text-ink/60 uppercase">
              What I did
            </h2>
            <ul className="mt-5 border-b border-ink/25">
              {project.built.map((item, i) => (
                <li
                  key={item}
                  className="flex gap-6 border-t border-ink/25 py-5 text-xl leading-[1.4]"
                >
                  <span className="font-mono text-sm text-ink/55">0{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <nav
        aria-label="More case studies"
        className="grid border-t border-ink/25 md:grid-cols-2"
      >
        {[
          { label: "Previous", project: prev },
          { label: "Next", project: next },
        ].map(({ label, project: p }) => (
          <Link
            key={label}
            href={`/work/${p.slug}`}
            className="group flex flex-col gap-3 border-b border-ink/25 px-page py-10 transition-colors duration-150 hover:bg-signal  md:py-14 md:odd:border-r"
          >
            <span className="font-mono text-xs tracking-[0.2em] text-ink/60 uppercase">
              {label}
            </span>
            <span className="font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1] uppercase">
              {p.title}
            </span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
