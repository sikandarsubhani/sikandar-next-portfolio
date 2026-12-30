import Image, { getImageProps } from "next/image";
import type { Project } from "@/data/projects";

type ProjectVisualProps = {
  visual: NonNullable<Project["visual"]>;
  /** True where the visual spans the page, false beside text. */
  wide?: boolean;
  priority?: boolean;
};

/** Evidence for a project: a real screen, or what the tool prints. */
function ProjectVisual({ visual, wide = false, priority = false }: ProjectVisualProps) {
  if (visual.kind === "screen") {
    const shared = { alt: visual.alt, priority };
    const phone = getImageProps({ ...shared, src: visual.phoneSrc, width: 780, height: 976, sizes: "100vw" }).props;
    const desk = getImageProps({
      ...shared,
      src: visual.src,
      width: 1600,
      height: 1000,
      sizes: wide ? "(min-width: 75rem) 70rem, 100vw" : "(min-width: 64rem) 36rem, 100vw",
    }).props;
    return (
      <picture>
        <source
          media="(max-width: 39.99rem)"
          srcSet={phone.srcSet}
          sizes={phone.sizes}
          width={phone.width}
          height={phone.height}
        />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img {...desk} className="h-auto w-full rounded-md border border-line" />
      </picture>
    );
  }
  if (visual.kind === "drawing") {
    return (
      <Image
        src={visual.src}
        alt={visual.alt}
        width={visual.width}
        height={visual.height}
        unoptimized
        priority={priority}
        className="h-auto w-full max-w-md"
      />
    );
  }
  return (
    <div className={`grid overflow-hidden rounded-md border border-line ${wide ? "lg:grid-cols-2" : ""}`}>
      <Sample label="OpenAPI in" code={visual.input} className="bg-ground" />
      <Sample label="Markdown out" code={visual.output} className="bg-white" />
    </div>
  );
}

type SampleProps = { label: string; code: string; className: string };

function Sample({ label, code, className }: SampleProps) {
  return (
    <figure className={`min-w-0 p-5 ${className}`}>
      <figcaption className="text-small font-semibold">{label}</figcaption>
      <pre
        role="region"
        tabIndex={0}
        aria-label={`${label}, sample`}
        className="mt-3 overflow-x-auto font-mono text-code"
      >
        {code}
      </pre>
    </figure>
  );
}

export default ProjectVisual;
