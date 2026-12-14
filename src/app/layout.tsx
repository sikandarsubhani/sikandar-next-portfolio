import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Anton, Geist_Mono, Instrument_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import { ACTIVE_SOCIALS, SITE } from "@/data/site";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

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
    "frontend lead",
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
  themeColor: "#0b0b0c",
  width: "device-width",
  initialScale: 1,
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Full-stack engineer",
  url: SITE.url,
  email: SITE.email,
  sameAs: ACTIVE_SOCIALS.map((item) => item.href),
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  worksFor: { "@type": "Organization", name: "APIFreaks" },
  knowsAbout: ["System architecture", "API design", "Security", "Performance", "Technical leadership"],
};

const RELEASE_IF_STUCK = `setTimeout(function(){var r=document.documentElement;if(!r.hasAttribute("data-booted")){r.setAttribute("data-stuck","");r.removeAttribute("data-loading")}},5000)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-loading=""
      suppressHydrationWarning
      className={`${anton.variable} ${instrument.variable} ${geistMono.variable}`}
    >
      <body suppressHydrationWarning>
        {/* If the app never starts, drop the intro screen and show the page. */}
        <script dangerouslySetInnerHTML={{ __html: RELEASE_IF_STUCK }} />
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-signal px-5 py-3 text-sm font-semibold text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <Preloader />
        <noscript>
          <style>{"#preloader{display:none}html[data-loading] *{animation-play-state:running!important}"}</style>
        </noscript>
        <ScrollProgress />
        <SiteHeader />
        <main id="main">{children}</main>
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
