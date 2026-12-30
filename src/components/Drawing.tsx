import Image from "next/image";

type DrawingProps = {
  name: string;
  width: number;
  height: number;
  /** Leave empty when the text beside it already says the same. */
  alt?: string;
  className?: string;
  priority?: boolean;
  /** Which part of the scene this is, for StoryMotion. */
  part?: string;
};

/** A doodle from public/drawings. */
function Drawing({ name, width, height, alt = "", className = "", priority = false, part }: DrawingProps) {
  return (
    <Image
      src={`/drawings/${name}.svg`}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      priority={priority}
      data-part={part}
      className={`h-auto ${className}`}
    />
  );
}

export default Drawing;
