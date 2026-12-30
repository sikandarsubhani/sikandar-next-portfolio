import Link from "next/link";
import { NAV, SITE } from "@/data/site";
import Logo from "./Logo";

/** Four links fit on every phone, so there is no menu to open. Services is in the footer on the narrowest. */
function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ground">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${SITE.name}, home`} className="shrink-0 py-2">
          <Logo className="h-8 sm:h-9" priority />
        </Link>
        <nav aria-label="Primary">
          <ul className="flex gap-4 text-small font-medium sm:gap-8">
            {NAV.map((item) => (
              <li key={item.href} className={item.label === "Services" ? "max-[359px]:hidden" : ""}>
                <Link href={item.href} className="inline-block py-3 underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
