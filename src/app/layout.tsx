import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import { ACTIVE_SOCIALS, SITE } from "@/data/site";
import { instrument } from "@/lib/fonts";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.linkedin }],
  keywords: [
    "full-stack engineer",
    "software engineer",
    "system architecture",
    "API platform",
    "lead engineer",
    "remote developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  themeColor: "#f4f7f3",
  width: "device-width",
  initialScale: 1,
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Lead Engineer",
  url: SITE.url,
  email: SITE.email,
  sameAs: ACTIVE_SOCIALS.map((item) => item.href),
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  worksFor: { "@type": "Organization", name: "JFreaks Software Solutions" },
  knowsAbout: ["Micro-frontend architecture", "Design systems", "AI agent readiness", "API design", "Security", "Performance", "Technical leadership"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={instrument.variable}
    >
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-24 button button-main focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(PERSON_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
