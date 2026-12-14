import { LEGAL_DOCS } from "@/data/legal";
import { PROJECTS } from "@/data/projects";
import { ACTIVE_SOCIALS, EDUCATION, FAQ, SERVICES, SITE, STACK } from "@/data/site";

/** Plain-text versions of the site for AI agents, built from the same data as the pages. */
export function buildLlmsTxt(): string {
  return [
    ...intro(),
    "## Case studies",
    "",
    ...PROJECTS.map((p) => `- [${p.title}](${SITE.url}/work/${p.slug}): ${p.summary}`),
    "",
    "## Contact",
    "",
    ...contact(),
    "",
    "## Optional",
    "",
    `- [Full text of the site](${SITE.url}/llms-full.txt)`,
    ...LEGAL_DOCS.map((d) => `- [${d.title}](${SITE.url}/${d.slug}): ${d.summary}`),
    "",
  ].join("\n");
}

export function buildLlmsFullTxt(): string {
  return [
    ...intro(),
    "## What I take on",
    "",
    ...SERVICES.map((s) => `- ${s.title}: ${s.text}`),
    "",
    "## Depth",
    "",
    ...STACK.map((g) => `- ${g.group}: ${g.items.join(", ")}`),
    "",
    "## Education",
    "",
    ...EDUCATION.map((e) => `- ${e.title}, ${e.place} (${e.period}). ${e.detail}`),
    "",
    "## Case studies",
    "",
    ...PROJECTS.flatMap((p) => [
      `### ${p.title}`,
      "",
      `${SITE.url}/work/${p.slug}`,
      ...(p.role ? [`Role: ${p.role}`] : []),
      ...(p.period ? [`Period: ${p.period}`] : []),
      `Stack: ${p.stack.join(", ")}`,
      "",
      p.overview,
      "",
      ...p.story.flatMap((c) => [`#### ${c.title}`, "", c.text, ""]),
      ...(p.userStories ? ["#### User stories", "", ...p.userStories.map((u) => `- ${u}`), ""] : []),
      "#### What I did",
      "",
      ...p.built.map((b) => `- ${b}`),
      "",
    ]),
    "## Questions",
    "",
    ...FAQ.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Contact",
    "",
    ...contact(),
    "",
  ].join("\n");
}

function intro(): Array<string> {
  return [`# ${SITE.name}`, "", `> ${SITE.description}`, "", `Based in ${SITE.location}. Open to remote.`, ""];
}

function contact(): Array<string> {
  return [
    `- Website: ${SITE.url}`,
    `- Email: ${SITE.email}`,
    ...ACTIVE_SOCIALS.map((s) => `- ${s.label}: ${s.href}`),
  ];
}
