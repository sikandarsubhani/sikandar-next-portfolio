import Image from "next/image";
import { SITE } from "@/data/site";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

const RATIO = 478.3 / 273.9;

function Logo({ className = "", priority = false }: LogoProps) {
  return (
    <Image
      src="/logo.svg"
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
