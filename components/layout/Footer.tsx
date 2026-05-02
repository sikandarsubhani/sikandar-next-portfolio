import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'

const socialLinks = [
  {
    href: 'https://github.com/sikandarsubhani',
    icon: Github,
    label: 'GitHub',
  },
  {
    href: 'https://linkedin.com/in/msikandarsubhani37',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    href: 'mailto:sikandarsubhani37@gmail.com',
    icon: Mail,
    label: 'Email',
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border-default bg-bg-base py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Link
              href="/"
              className="font-display text-2xl font-bold text-text-white transition-colors hover:text-amber-500"
            >
              S.
            </Link>
            <p className="text-sm text-text-muted">
              Building the web, one pixel at a time.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted transition-colors hover:text-amber-500"
                aria-label={link.label}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-border-default pt-8 text-center">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} Muhammad Sikandar Subhani. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
