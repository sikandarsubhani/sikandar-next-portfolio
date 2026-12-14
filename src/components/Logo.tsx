import Image from "next/image";
import { SITE } from "@/data/site";

type LogoProps = {
  /** ink: dark letters for light grounds. paper: light letters for dark grounds. */
  tone?: "ink" | "paper";
  className?: string;
  priority?: boolean;
};

const RATIO = 478.3 / 273.9;

function Logo({ tone = "ink", className = "", priority = false }: LogoProps) {
  return (
    <Image
      src={tone === "ink" ? "/logo.svg" : "/logo-light.svg"}
      alt={SITE.name}
      width={Math.round(100 * RATIO)}
      height={100}
      unoptimized
      priority={priority}
      className={`w-auto ${className}`}
    />
  );
}

export default Logo;
