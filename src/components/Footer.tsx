import Link from "next/link";
import { LEGAL_LINKS, NAV, SITE, UPDATED } from "@/data/site";

function Footer() {
  return (
    <footer data-ground="deep" className="bg-deep text-on-deep-2">
      <div className="wrap flex flex-col gap-3 py-6 text-small lg:flex-row lg:items-center lg:justify-between">
        <p>
          © {UPDATED.slice(0, 4)} {SITE.name}, {SITE.location}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {[...NAV, ...LEGAL_LINKS].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-2 underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
