import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { ABOUT, EDUCATION, STACK } from "@/data/site";

/** The same work as a plain list, for anyone who came for the CV. */
function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line">
      <div className="wrap section">
        <h2 id="about-title" className="text-section">
          The short version
        </h2>
        <p className="mt-3 max-w-[60ch] text-lead text-text-2">{ABOUT}</p>

        <h3 id="case-studies" className="mt-10 text-title">
          Work experience and projects
        </h3>
        <ul className="mt-3">
          {PROJECTS.map((project) => (
            <li
              key={project.slug}
              className="grid gap-x-8 border-b border-line-control/40 py-3.5 lg:grid-cols-[1.1fr_1fr_1.4fr]"
            >
              <p className="font-semibold">
                <Link href={`/work/${project.slug}`} className="link">
                  {project.title}
                </Link>
              </p>
              <p>
                {project.role}, {project.period}
              </p>
              <p className="text-text-2">{project.brief}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-10">
          <div id="stack" className="lg:col-span-2">
            <h3 className="text-title">Skills</h3>
            <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-[14rem_1fr]">
              {STACK.map((group) => (
                <div key={group.group} className="sm:contents">
                  <dt className="font-medium">{group.group}</dt>
                  <dd className="text-text-2">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div id="education">
            <h3 className="text-title">Education</h3>
            <ul className="mt-4 flex flex-col gap-4">
              {EDUCATION.map((item) => (
                <li key={item.title}>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-text-2">
                    {item.place}
                    {item.period ? `, ${item.period}` : null}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
