export const SITE = {
  name: "Muhammad Sikandar Subhani",
  shortName: "Sikandar",
  title: "Muhammad Sikandar Subhani | Full-stack engineer",
  description:
    "Software engineer who owns whole systems. Frontend Lead at APIFreaks, where I decide how a 100+ API product is built, secured and released, and built two of its products from nothing.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "sikandarsubhani37@gmail.com",
  linkedin: "https://www.linkedin.com/in/msikandarsubhani37",
  linkedinLabel: "linkedin.com/in/msikandarsubhani37",
  location: "Lahore, Pakistan",
} as const;

/** Cal.com booking page. Set NEXT_PUBLIC_CALCOM_LINK to the handle, for example "name/30min". */
const CAL_HANDLE = process.env.NEXT_PUBLIC_CALCOM_LINK ?? "";
export const BOOK_CALL = {
  label: "Book a call",
  href: CAL_HANDLE ? `https://cal.com/${CAL_HANDLE}` : "/#contact",
  external: Boolean(CAL_HANDLE),
} as const;

/** Date of the last content change, used by the sitemap. */
export const UPDATED = "2026-12-14";

export type NavItem = { label: string; href: string };

export const NAV: Array<NavItem> = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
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

export const FOOTER_LINKS: Array<NavItem> = [...NAV];

export const LEGAL_LINKS: Array<NavItem> = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export const MARQUEE_ITEMS: Array<string> = [
  "System architecture",
  "System decomposition",
  "API design",
  "Security boundaries",
  "Rate limiting",
  "Caching strategy",
  "Data modelling",
  "Safe migrations",
  "Release engineering",
  "Core Web Vitals",
  "Technical SEO",
  "Edge and CDN",
  "CI/CD",
  "Code review",
  "Technical leadership",
];

export const FACTS: Array<{ figure: string; label: string }> = [
  { figure: "3+", label: "Years shipping production platforms" },
  { figure: "100+", label: "APIs on the platform I lead the frontend of" },
];

export const CARE_TAGS: Array<string> = [
  "Simple over clever",
  "Secure by design",
  "Fast by default",
  "Built for people and machines",
];

export type StackGroup = { group: string; items: Array<string> };

export const STACK: Array<StackGroup> = [
  {
    group: "Architecture and scale",
    items: [
      "Splitting a product into parts",
      "API design",
      "Caching strategy",
      "Rate limiting",
      "Shared package design",
      "Release flows",
    ],
  },
  {
    group: "Security",
    items: [
      "Token and session handling",
      "Auth and roles",
      "Bot protection",
      "Input validation",
      "Abuse prevention",
    ],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "Schema design", "MySQL", "SQLite", "Supabase"],
  },
  {
    group: "Platform and delivery",
    items: ["Cloudflare", "NGINX", "Vercel", "CI/CD", "Private registries"],
  },
  {
    group: "Speed, search and analytics",
    items: [
      "Core Web Vitals",
      "Technical SEO",
      "JSON-LD",
      "GA4",
      "Tag Manager",
      "Matomo",
      "Microsoft Clarity",
      "Crisp",
    ],
  },
  {
    group: "Design",
    items: ["Figma", "Design systems", "Interface prototyping"],
  },
  {
    group: "Leadership",
    items: ["Code review", "Mentoring", "Release planning", "Handover docs"],
  },
];

export const SERVICES: Array<{ title: string; text: string }> = [
  {
    title: "Platform architecture",
    text: "How a growing product is split, shared and released so it still behaves as one.",
  },
  {
    title: "Migrations",
    text: "Upgrades, splitting a large product into parts and locking down open endpoints, with nothing breaking on the way.",
  },
  {
    title: "Security and abuse",
    text: "Validation, auth, bot protection and rate limits in front of every door.",
  },
  {
    title: "Speed, search and analytics",
    text: "Core Web Vitals and technical SEO fixed in the code, not handed back as a report.",
  },
  {
    title: "Developer experience",
    text: "OpenAPI references, live playgrounds and machine-readable specs for every API.",
  },
  {
    title: "Technical leadership",
    text: "Code review, mentoring and release planning with the backend team.",
  },
];

export const STEPS: Array<{ title: string; text: string }> = [
  { title: "Frame", text: "The constraint that matters most, before any tool is chosen." },
  { title: "Decide", text: "A one-page architecture with the trade-offs written down." },
  { title: "Build", text: "Small reviewed changes, typed end to end, shipped often." },
  {
    title: "Harden",
    text: "Security, speed and SEO inside the work, not after it.",
  },
  { title: "Hand over", text: "Docs and a codebase the next developer can read." },
];

export const FAQ: Array<{ question: string; answer: string }> = [
  {
    question: "What are you looking for?",
    answer:
      "Remote full-time roles as a full-stack or senior frontend engineer, plus a few freelance projects a year.",
  },
  {
    question: "AI writes code now. Why hire you?",
    answer:
      "AI is quick at components and boilerplate. It does not choose how a platform is split, secure its boundaries, plan a safe migration or answer when production breaks. That judgment and ownership is the work I do.",
  },
  {
    question: "Can you take over an existing codebase?",
    answer:
      "Yes. I have upgraded production systems, split a large product into independently released parts and cleaned up codebases so the next person can work in them.",
  },
  {
    question: "Do you work with teams?",
    answer:
      "Yes. I lead a frontend, review code, mentor developers and plan releases with backend engineers.",
  },
  {
    question: "Which time zones can you cover?",
    answer: "I am in Pakistan, UTC+05:00, and I have worked with a UK team remotely.",
  },
  {
    question: "How do I reach you?",
    answer: "Use the form below, or email me directly.",
  },
];

export const EDUCATION: Array<{ title: string; place: string; period: string; detail: string }> = [
  {
    title: "BSCS, Computer Science",
    place: "University of Lahore",
    period: "2020 to 2024",
    detail:
      "Programming and data structures, web and database development, AI and machine learning, software engineering. Final year thesis: an AI-based skincare recommendation system, a CNN with 97% validation accuracy.",
  },
  {
    title: "CS50x: Introduction to Computer Science",
    place: "Harvard University, online",
    period: "Completed",
    detail: "C, Python, SQL, Flask and algorithms.",
  },
];
