type IconName = "arrow-right" | "arrow-left" | "arrow-up-right" | "plus";

type IconProps = { name: IconName; className?: string };

const PATHS: Record<IconName, string> = {
  "arrow-right": "M4 12h16M14 6l6 6-6 6",
  "arrow-left": "M20 12H4M10 6l-6 6 6 6",
  "arrow-up-right": "M7 17 17 7M8 7h9v9",
  plus: "M12 4v16M4 12h16",
};

/** Stroke icons that follow the text colour and scale with the font size. */
function Icon({ name, className = "" }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block size-[1em] shrink-0 ${className}`}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

export default Icon;
