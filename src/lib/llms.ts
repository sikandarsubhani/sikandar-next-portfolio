import { LEGAL_DOCS } from "@/data/legal";
import { PROJECTS } from "@/data/projects";
import { CLOSING, HERO, PRODUCTS, STORY, type Chapter } from "@/data/story";
import { ACTIVE_SOCIALS, EDUCATION, SERVICES, SERVICES_ALSO, SITE, STACK } from "@/data/site";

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
    `## ${HERO.title}`,
    "",
    ...HERO.text.flatMap((t) => [t, ""]),
    ...Object.values(STORY).flatMap(chapter),
    ...PRODUCTS.flatMap((p) => [`### ${p.name}`, "", p.text, "", ...p.parts.map((x) => `- ${x.name}: ${x.text}`), ""]),
    "## Services",
    "",
    ...SERVICES.map((s) => `- ${s.title}: ${s.text}`),
    "",
    SERVICES_ALSO,
    "",
    "## What I work with",
    "",
    ...STACK.map((g) => `- ${g.group}: ${g.items.join(", ")}`),
    "",
    "## Education",
    "",
    ...EDUCATION.map((e) => `- ${e.title}, ${e.place}${e.period ? ` (${e.period})` : ""}`),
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
      ...(p.links ?? []).map((l) => `${l.label}: ${l.href}`),
      "",
      p.summary,
      "",
      p.result,
      "",
      ...p.story.flatMap((c) => [`#### ${c.title}`, "", c.text, ""]),
      "#### What I did",
      "",
      ...p.built.map((b) => `- ${b}`),
      "",
    ]),
    "## Contact",
    "",
    ...contact(),
    "",
  ].join("\n");
}

function chapter({ title, text, result }: Chapter): Array<string> {
  return [`### ${title}`, "", ...text.flatMap((t) => [t, ""]), ...(result ? [result, ""] : [])];
}

function intro(): Array<string> {
  return [`# ${SITE.name}`, "", `> ${SITE.description}`, "", `Based in ${SITE.location}. Works remotely.`, ""];
}

function contact(): Array<string> {
  return [
    CLOSING.text,
    "",
    `- Website: ${SITE.url}`,
    `- Email: ${SITE.email}`,
    ...ACTIVE_SOCIALS.map((s) => `- ${s.label}: ${s.href}`),
  ];
}
