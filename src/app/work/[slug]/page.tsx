import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectLinks from "@/components/ProjectLinks";
import ProjectVisual from "@/components/ProjectVisual";
import { PROJECTS, getNeighbours, getProject, type Project } from "@/data/projects";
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

  return (
    <article className="wrap pt-10 pb-20 md:pt-16 md:pb-28">
      <Link
        href="/#case-studies"
        className="link inline-flex items-center gap-1 py-1 text-small font-medium"
      >
        <ChevronLeft aria-hidden className="size-4" />
        All work
      </Link>
      <h1 className="mt-5 max-w-[18em] text-page tracking-[-0.02em]">{project.title}</h1>
      <p className="mt-4 max-w-[56ch] text-lead text-text-2">{project.summary}</p>
      <p className="mt-4 max-w-[62ch]">
        <strong className="font-semibold">The result:</strong> {project.result}
      </p>
      {project.links ? (
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ProjectLinks links={project.links} />
        </p>
      ) : null}
      {project.visual ? (
        <div className="mt-10">
          <ProjectVisual visual={project.visual} wide priority />
        </div>
      ) : null}

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <dl className="grid content-start gap-5 text-small sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
          <div>
            <dt className="text-text-2">Role</dt>
            <dd className="text-body font-medium">
              {project.role}, {project.period}
            </dd>
          </div>
          <div>
            <dt className="text-text-2">Built with</dt>
            <dd className="max-w-[36ch] text-body">{project.stack.join(", ")}</dd>
          </div>
        </dl>

        <div className="min-w-0 lg:col-span-8">
          <h2 className="text-title">What I did</h2>
          <ul className="mt-4 flex max-w-[60ch] list-disc flex-col gap-2 pl-5 marker:text-line-control">
            {project.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2 className="mt-12 text-title">How I built it</h2>
          {project.flow ? <Flow {...project.flow} /> : null}
          {project.story.map((chapter) =>
            chapter.folded ? null : (
              <div key={chapter.title} className="mt-5">
                <h3 className="text-lead">{chapter.title}</h3>
                <p className="mt-1 max-w-[62ch]">{chapter.text}</p>
              </div>
            ),
          )}
          <div className="mt-6">
            {project.story.map((chapter) =>
              chapter.folded ? (
                <details key={chapter.title} className="border-b border-line">
                  <summary className="flex items-center justify-between gap-6 py-4 font-medium hover:text-action">
                    {chapter.title}
                    <Plus aria-hidden className="mark size-5 shrink-0" />
                  </summary>
                  <p className="max-w-[62ch] pb-6">{chapter.text}</p>
                </details>
              ) : null,
            )}
          </div>
        </div>
      </div>

      <nav aria-label="More work" className="mt-16 flex flex-wrap justify-between gap-x-10 gap-y-4">
        <Link href={`/work/${prev.slug}`} aria-label={`Previous: ${prev.title}`} className="link inline-flex items-center gap-1 py-2 font-medium">
          <ChevronLeft aria-hidden className="size-4 shrink-0" />
          {prev.title}
        </Link>
        <Link href={`/work/${next.slug}`} aria-label={`Next: ${next.title}`} className="link inline-flex items-center gap-1 py-2 font-medium">
          {next.title}
          <ChevronRight aria-hidden className="size-4 shrink-0" />
        </Link>
      </nav>
    </article>
  );
}

type FlowProps = NonNullable<Project["flow"]>;

function Flow({ steps, shared }: FlowProps) {
  return (
    <div className="mt-5 rounded-md bg-ground-2 p-5">
      <ol className="grid gap-2 sm:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step} className="flex items-baseline gap-3 rounded-sm bg-ground px-4 py-3 font-semibold">
            <span className="text-small font-normal text-text-2">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      <p className="mt-2 rounded-sm bg-gold px-4 py-3 font-semibold sm:text-center">{shared}</p>
    </div>
  );
}
