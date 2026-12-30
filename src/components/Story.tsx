import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { getProject, type Project } from "@/data/projects";
import { PRODUCTS, RECEIPT, STORY, TOOL_COUNT, type Chapter } from "@/data/story";
import Drawing from "./Drawing";
import ProjectLinks from "./ProjectLinks";
import ProjectVisual from "./ProjectVisual";
import StoryMotion from "./StoryMotion";

const FORMS = ["lead", "booking", "proposal", "invoice"];
const SYSTEMS = ["system-site", "system-tools", "system-pdf", "system-library"];

/** The work, told in the order it happened. */
function Story() {
  return (
    <div id="work">
      <StoryMotion />

      <section aria-labelledby="started-title" className="bg-ground-2">
        <Part
          part={STORY.started}
          id="started"
          drawing={{ width: 660, height: 500 }}
          layer="started-calendar"
          alt="Doodle of Sikandar holding an overdue electricity bill that trails across the floor, beside a laptop that says: Bill found. Reminder set."
        />
      </section>

      <section aria-labelledby="webotist-title" className="wrap section">
        <Heading id="webotist">{STORY.webotist.title}</Heading>
        <Cards names={FORMS} height={310} scene="forms" alt="Four forms in order: a new lead, a booked call, an accepted proposal and a paid invoice." />
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Telling chapter={STORY.webotist} slug="webotist" />
          <Screen slug="webotist" />
        </div>
      </section>

      <section aria-labelledby="going-title" className="bg-ground-2">
        <Part
          part={STORY.going}
          id="going"
          drawing={{ width: 540, height: 486 }}
          layer="going-checklist"
          alt="Doodle of Sikandar sitting on a neat stack of paper with a laptop and a cup of tea, beside a finished checklist."
        />
        <Products />
      </section>

      <section aria-labelledby="systems-title" className="wrap section">
        <Heading id="systems">{STORY.systems.title}</Heading>
        <Cards names={SYSTEMS} height={222} scene="systems" alt="Three apps, the main site, free tools and PDF product, beside the library they share for navigation, search and sign-in." />
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Telling chapter={STORY.systems} slug="apifreaks" />
          <Screen slug="apifreaks" />
        </div>
      </section>

      <section aria-labelledby="security-title" className="bg-ground-2">
        <div className="wrap section grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="lg:order-2">
            <Heading id="security">{STORY.security.title}</Heading>
            <div className="mt-4">
              <Telling chapter={STORY.security} />
            </div>
          </div>
          <Sketch name="gate" width={576} height={412} alt="Doodle of Sikandar at a barrier with a checklist: Who are you? May you do this? Is the input valid?" />
        </div>
      </section>

      <section aria-labelledby="specs-title" className="wrap section grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <Heading id="specs">{STORY.specs.title}</Heading>
          <div className="mt-4">
            <Telling chapter={STORY.specs} slug="widdershins-reborn" />
          </div>
        </div>
        <Sketch name="spec" width={562} height={392} alt="Drawing of one spec feeding reference pages, downloads and Postman collections." />
      </section>

      <section aria-labelledby="agents-title" data-ground="deep" className="bg-deep text-on-deep">
        <div className="wrap section grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Heading id="agents">{STORY.agents.title}</Heading>
            <div className="mt-4">
              <Telling chapter={STORY.agents} />
            </div>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <a href="/llms.txt" className="link py-1 font-medium">
                Read this site as an agent does
              </a>
              <a href="https://apifreaks.com/agents" target="_blank" rel="noopener noreferrer" className="link py-1 font-medium">
                APIFreaks for agents
              </a>
            </p>
          </div>
          <Sketch name="readers" width={600} height={440} alt="Doodle of Sikandar and a robot holding up the same API reference. One half is a page with a Try it button, the other half is Markdown." />
        </div>
      </section>

      <section aria-labelledby="pdf-title" className="bg-ground-2">
        <div className="wrap section grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="lg:order-2">
            <Heading id="pdf">{STORY.pdf.title}</Heading>
            <div className="mt-4">
              <Telling chapter={STORY.pdf} />
            </div>
          </div>
          <Machine />
        </div>
      </section>

      <section aria-labelledby="tools-title" className="wrap section grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <Heading id="tools">{STORY.tools.title}</Heading>
          <div className="mt-4">
            <Telling chapter={STORY.tools} />
          </div>
          <a
            href="https://apifreaks.com/tools"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-quiet mt-6"
          >
            Try the tools
            <ExternalLink aria-hidden className="size-4" />
          </a>
        </div>
        <Receipt />
      </section>

      <section aria-labelledby="currencyfreaks-title" className="bg-ground-2">
        <div className="wrap section grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="lg:order-2">
            <Heading id="currencyfreaks">{STORY.currencyfreaks.title}</Heading>
            <div className="mt-4">
              <Telling chapter={STORY.currencyfreaks} slug="currencyfreaks" />
            </div>
          </div>
          <Screen slug="currencyfreaks" />
        </div>
      </section>
    </div>
  );
}

function Heading({ id, children }: { id: string; children: string }) {
  return (
    <h3 id={`${id}-title`} className="text-title">
      {children}
    </h3>
  );
}

type CardsProps = { names: Array<string>; height: number; scene: "forms" | "systems"; alt: string };

/** Four drawings in a row, dealt out on scroll. Described once, as one picture. */
function Cards({ names, height, scene, alt }: CardsProps) {
  return (
    <div role="img" aria-label={alt} data-scene={scene} className="mt-7 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {names.map((name) => (
        <Drawing key={name} name={name} width={252} height={height} part={scene} className="mx-auto w-full max-w-[15.75rem]" />
      ))}
    </div>
  );
}

type SketchProps = { name: string; width: number; height: number; alt: string; layer?: string };

/** A drawing that is sketched in on scroll. A layer is a piece of the same picture that drifts at its own speed. */
function Sketch({ name, width, height, alt, layer }: SketchProps) {
  return (
    <div data-scene="sketch" className="mx-auto w-full max-w-xl">
      <div data-part="sketch" className="relative">
        <Drawing name={name} width={width} height={height} alt={alt} className="w-full" />
        {layer ? (
          <Drawing name={layer} width={width} height={height} part="layer" className="absolute inset-0 w-full" />
        ) : null}
      </div>
    </div>
  );
}

type PartProps = {
  part: Chapter;
  id: "started" | "going";
  drawing: { width: number; height: number };
  alt: string;
  layer: string;
};

/** Opens one half of the story. */
function Part({ part, id, drawing, alt, layer }: PartProps) {
  return (
    <div className="wrap section grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
      <div>
        <h2 id={`${id}-title`} className="text-section">
          {part.title}
        </h2>
        {part.text.map((text) => (
          <p key={text} className="mt-4 max-w-[44ch] text-lead">
            {text}
          </p>
        ))}
      </div>
      <Sketch name={id} {...drawing} alt={alt} layer={layer} />
    </div>
  );
}

/** What falls under each product at JFreaks. */
function Products() {
  return (
    <div className="wrap grid gap-12 pb-14 md:pb-20 lg:grid-cols-2 lg:gap-14">
      {PRODUCTS.map((product) => (
        <div key={product.slug}>
          <h3 className="text-title">
            <Link href={`/work/${product.slug}`} className="link">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1">{product.text}</p>
          <dl className="mt-5 border-t border-line-control">
            {product.parts.map((part) => (
              <div key={part.name} className="grid gap-x-6 border-b border-line-control/40 py-3 sm:grid-cols-[10rem_1fr]">
                <dt className="font-semibold">{part.name}</dt>
                <dd>{part.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

type TellingProps = { chapter: Chapter; slug?: string };

function Telling({ chapter, slug }: TellingProps) {
  const project = slug ? getProject(slug) : undefined;
  return (
    <div>
      {chapter.text.map((text) => (
        <p key={text} className="mt-3 max-w-[54ch] first:mt-0">
          {text}
        </p>
      ))}
      {chapter.result ? <p className="mt-3 max-w-[54ch] font-semibold">{chapter.result}</p> : null}
      {project ? <Actions project={project} /> : null}
    </div>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
      <Link href={`/work/${project.slug}`} className="button button-main">
        {`More on ${project.title.replace(" Technologies Ltd", "")}`}
      </Link>
      {project.links ? <ProjectLinks links={project.links.slice(0, project.slug === "apifreaks" ? 1 : 2)} /> : null}
    </div>
  );
}

function Screen({ slug }: { slug: string }) {
  const visual = getProject(slug)?.visual;
  return visual ? <ProjectVisual visual={visual} /> : null;
}

/** The page slides out of the slot as you scroll. The slot is a window, so the page is cut off at its edge. */
function Machine() {
  return (
    <div data-scene="machine" className="relative mx-auto aspect-[570/532] w-full max-w-[35rem]">
      <Drawing
        name="machine"
        width={570}
        height={358}
        alt="Doodle of a machine marked PDF. A template goes in at the top and a finished certificate comes out below."
        className="w-full"
      />
      <Drawing name="gear-large" width={100} height={100} part="gear" className="absolute top-[26.3%] left-[53%] w-[17.5%]" />
      <Drawing name="gear-small" width={70} height={70} part="gear-back" className="absolute top-[37.8%] left-[69.3%] w-[12.3%]" />
      <div className="absolute top-[58%] bottom-0 left-[23.7%] w-[52.6%] overflow-hidden">
        <Drawing name="page" width={300} height={220} part="page" className="w-full" />
      </div>
    </div>
  );
}

function Receipt() {
  return (
    <div data-scene="receipt" className="mx-auto max-w-sm">
      <div data-part="receipt" className="receipt bg-paper px-6 pt-7 font-mono text-code">
        <p className="text-center font-sans text-lead font-semibold">Free tools</p>
        <p className="text-center">apifreaks.com/tools</p>
        <dl className="mt-5 flex flex-col gap-4 border-y-2 border-dashed border-line-control py-4">
          {RECEIPT.map(({ group, tools }) => (
            <div key={group}>
              <dt className="font-bold">{group}</dt>
              {tools.map((tool) => (
                <dd key={tool} className="flex justify-between gap-4">
                  {tool} <span>free</span>
                </dd>
              ))}
            </div>
          ))}
        </dl>
        <dl className="mt-4 flex flex-col gap-1">
          <div className="flex justify-between gap-4">
            <dt>When I joined</dt>
            <dd>9</dd>
          </div>
          <div className="flex justify-between gap-4 text-body font-bold">
            <dt>Today</dt>
            <dd>{TOOL_COUNT}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>On the way</dt>
            <dd>more</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default Story;
