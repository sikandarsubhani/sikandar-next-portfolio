import Link from "next/link";
import Reveal from "./Reveal";
import SocialIcon from "./SocialIcon";
import SplitReveal from "./SplitReveal";
import { ACTIVE_SOCIALS, BOOK_CALL, FOOTER_LINKS, LEGAL_LINKS } from "@/data/site";

function Footer() {
  const year = 2026;
  return (
    <footer data-chrome className="px-page overflow-hidden bg-ink text-paper">
      <Reveal variant="rule">
        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm text-paper/70">
          <p>© {year}</p>
          {LEGAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="link-draw">
              {link.label}
            </Link>
          ))}
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {[...FOOTER_LINKS, { label: BOOK_CALL.label, href: BOOK_CALL.href }, ...ACTIVE_SOCIALS].map((link) => (
              <li key={link.label}>
                {link.href.startsWith("http") ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw inline-flex items-center gap-2 font-medium"
                  >
                    <SocialIcon name={link.label} />
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className="link-draw font-medium">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        </div>
      </Reveal>
      <div className="@container pt-6 md:pt-10">
        <SplitReveal
          as="p"
          text="Sikandar"
          className="font-display text-[27.6cqw] leading-[0.92] whitespace-nowrap uppercase select-none"
        />
      </div>
    </footer>
  );
}

export default Footer;
