import { ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

/** The first link, the live thing itself, is a button. The rest are references. */
function ProjectLinks({ links }: { links: NonNullable<Project["links"]> }) {
  return links.map((link, i) => (
    <a
      key={link.href}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={i === 0 ? "button button-quiet" : "link py-1 font-medium"}
    >
      {i === 0 ? (
        <>
          Visit {link.label}
          <ExternalLink aria-hidden className="size-4" />
        </>
      ) : (
        link.label
      )}
    </a>
  ));
}

export default ProjectLinks;
