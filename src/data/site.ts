export const SITE = {
  name: "Muhammad Sikandar Subhani",
  shortName: "Sikandar",
  title: "Muhammad Sikandar Subhani | Lead engineer",
  description:
    "Lead engineer at JFreaks, behind APIFreaks, a platform of 110+ APIs, and CurrencyFreaks, an exchange rate API. Based in Lahore, working remotely.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "sikandarsubhani37@gmail.com",
  linkedin: "https://www.linkedin.com/in/msikandarsubhani37",
  location: "Lahore, Pakistan",
} as const;

/** Cal.com handle, for example "name/30min". Until it is set, "Book a call" starts an email instead. */
export const CAL_LINK = process.env.NEXT_PUBLIC_CALCOM_LINK ?? "";

/** Date of the last content change, used by the sitemap. */
export const UPDATED = "2026-12-30";

export type NavItem = { label: string; href: string };

export const NAV: Array<NavItem> = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

export type Social = { label: string; href: string };

/** Add the profile URL to switch a network on. Empty ones are not rendered. */
export const SOCIALS: Array<Social> = [
  { label: "LinkedIn", href: SITE.linkedin },
  { label: "GitHub", href: "https://github.com/sikandarsubhani" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~01a44d0d94d4d95b23" },
  { label: "Glassdoor", href: "" },
  { label: "Instagram", href: "" },
  { label: "X", href: "" },
];

export const ACTIVE_SOCIALS: Array<Social> = SOCIALS.filter((item) => item.href);

export const LEGAL_LINKS: Array<NavItem> = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export const ABOUT = "The same work, without the story.";

export type StackGroup = { group: string; items: Array<string> };

export const STACK: Array<StackGroup> = [
  { group: "Languages and frameworks", items: ["TypeScript", "React", "Next.js", "Node.js", "Python"] },
  {
    group: "Architecture",
    items: ["Micro-frontends", "Design systems", "Server actions", "API design", "Caching", "Rate limiting", "Versioned packages"],
  },
  {
    group: "Security",
    items: ["Auth and roles", "Token and session handling", "Bot protection", "Input validation"],
  },
  { group: "AI readiness", items: ["llms.txt", "MCP documentation", "Agent Skills", "Markdown and JSON endpoints"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "SQLite", "Supabase", "Schema design"] },
  { group: "Delivery", items: ["Cloudflare", "NGINX", "Vercel", "CI/CD", "Private registries"] },
  {
    group: "Speed, search and design",
    items: ["Core Web Vitals", "Technical SEO", "GA4", "Matomo", "Figma"],
  },
];

/** Each service points at the case study that proves it. */
export const SERVICES: Array<{ title: string; text: string; proof: { label: string; href: string } }> = [
  {
    title: "Several apps that must feel like one",
    text: "I design the micro-frontend architecture: a shared design system, versioned releases and apps that deploy on their own.",
    proof: { label: "See it at APIFreaks", href: "/work/apifreaks" },
  },
  {
    title: "A business on one system",
    text: "I design and ship the whole platform: website, admin and client portal.",
    proof: { label: "See it at Webotist", href: "/work/webotist" },
  },
  {
    title: "Docs for people and AI agents",
    text: "I engineer one spec into reference pages, Markdown and JSON that developers and assistants can both use.",
    proof: { label: "See the converter I maintain", href: "/work/widdershins-reborn" },
  },
];

export const SERVICES_ALSO = "I also take on API security, slow pages, technical SEO and code review.";

export const EDUCATION: Array<{ title: string; place: string; period?: string }> = [
  { title: "BSCS, Computer Science", place: "University of Lahore", period: "2020 to 2024" },
  { title: "CS50x: Introduction to Computer Science", place: "Harvard University, online" },
];
