/** Shown on the receipt and in the copy. Matches the live catalogue; change it here when a tool ships. */
export const TOOL_COUNT = 67;

/** Situation and task, then action, in `text`. What came of it goes in `result`. */
export type Chapter = { title: string; text: Array<string>; result?: string };

export const HERO = {
  title: "I’m the lead engineer behind a platform of 110+ APIs.",
  text: [
    "I’m Sikandar. At JFreaks I architected the design system behind three micro-frontends, engineered the 150+ server actions that protect accounts and billing, and turned 111 API specs into a package with more than 11,000 downloads.",
    "I build for people and for AI agents alike. On my own, I designed and shipped a UK studio’s entire platform: website, admin and client portal.",
  ],
} as const;

/** The home page, told in order. Every claim here is backed by a case study in projects.ts. */
export const STORY = {
  started: {
    title: "How it started",
    text: [
      "With an electricity bill I kept paying late. In 2019 I automated the whole chore: a script that found the bill, read it with OCR and warned me before the due date.",
      "It was the first software I ever built. I have been engineering repeated work out of existence since.",
    ],
  },
  webotist: {
    title: "Then I built a UK studio’s entire platform, alone.",
    text: [
      "Webotist began in 2024 as a Flask app I built to take enquiries. The studio needed far more: one system for every client, from the first call to the final payment.",
      "I designed and shipped all of it: a 15-model Postgres schema, an admin for leads, calls, projects, proposals and invoices, and a private portal where clients follow their work and pay.",
    ],
    result: "One system, built by one engineer, covers a client from first enquiry to paid invoice.",
  },
  going: {
    title: "How it’s going",
    text: [
      "I joined JFreaks in February 2025. Today I’m a lead engineer there, shaping two of its products: APIFreaks and CurrencyFreaks.",
    ],
  },
  systems: {
    title: "I architected the design system behind three micro-frontends.",
    text: [
      "APIFreaks runs as micro-frontends: three Next.js apps, each with its own repo, pipeline and release, served from one domain. I took ownership of the layer that keeps them one product.",
      "I built it as a private package with typed entry points, semantic versioning and a beta channel. It carries the design system, navigation, API and tool catalogues, bot protection, and a site search that runs on a suggestion algorithm I wrote.",
    ],
    result: "All three micro-frontends run on it in production and upgrade independently. It has had more than 100 stable releases, and I shipped about nine in ten of its versions.",
  },
  security: {
    title: "I engineered the security layer for accounts and billing.",
    text: [
      "Every account, billing, organisation and admin call touches customer data or money. I took responsibility for protecting all of them.",
      "I replaced REST calls with 150+ typed server actions behind role-based access control and schema validation. Nothing runs until the session, the role and the input check out. Then I rolled out Cloudflare Turnstile across all three apps.",
    ],
    result: "Every access rule now sits in one list, so a security review starts in one place.",
  },
  specs: {
    title: "My API specs package has passed 11,000 downloads.",
    text: [
      "APIFreaks’ specs feed its reference pages, downloads and Postman collections, so one wrong copy misleads every developer who trusts it. I took ownership of the source.",
      "I engineered a versioned package of 111 OpenAPI specs, verified them against live API responses and automated every release. I also rescued widdershins, an open source documentation tool with no updates since 2020, and brought it to OpenAPI 3.1 and modern Node.js.",
    ],
    result:
      "Both are on npm. Since July 2026 the specs package has had more than 11,000 downloads, and widdershins-reborn more than 1,600.",
  },
  agents: {
    title: "I build for people, and for the AI agents that work for them.",
    text: [
      "Developers increasingly meet an API through an AI assistant, and an assistant needs a cleaner source than HTML. I took on making APIFreaks work for both.",
      "I engineered Markdown, JSON and YAML versions of the API references, served beside the pages people read, with a “Copy for LLMs” button. I built machine-readable pricing, an agents page and an Agent Skills hub, and redesigned the MCP server documentation.",
    ],
    result: "An assistant can now look up an API, read how to call it and check its price without scraping a page. This portfolio works the same way.",
  },
  pdf: {
    title: "I turned two PDF tools into a full PDF product.",
    text: [
      "When I took ownership of the APIFreaks PDF app in September 2025, it could merge and split files. My job was to make it a product people could do their document work in.",
      "I added compress, rotate and PDF to image, for guests and signed-in users. Then I engineered a document designer from its first commit: a canvas editor with tables, QR codes and barcodes, its own expression language, automatic page breaks and version history.",
    ],
    result: "It now has five tools and a designer where one invoice or certificate layout can be filled with new data every time.",
  },
  tools: {
    title: `I led the free tools from 9 to ${TOOL_COUNT}.`,
    text: [
      "There were nine tool pages when I joined, and a catalogue cannot grow by copying the last tool each time. It needed a real foundation.",
      "I engineered it: shared components, server actions and bot checks that the tools run on. I also traced a slow DKIM check to its bot verification and moved that ahead of the click.",
    ],
    result: `${TOOL_COUNT} tools are live today, and a DKIM check answers almost four times faster: about 1.3 seconds, down from about 5.`,
  },
  currencyfreaks: {
    title: "I put a working request at the top of 13 developer guides.",
    text: [
      "Developers judge an API by their first request, and the CurrencyFreaks guides did not open with one they could run. In December 2026 I took that on.",
      "I redesigned how 13 guides open, added request and response examples to the website, and cleared 20 outdated posts out of the blog.",
    ],
    result: "Each rewritten guide takes a developer to real exchange rates without an account or an API key.",
  },
} satisfies Record<string, Chapter>;

/** Everything that falls under each JFreaks product, shown below "How it’s going". */
export const PRODUCTS = [
  {
    name: "APIFreaks",
    slug: "apifreaks",
    text: "A platform that sells 110+ APIs.",
    parts: [
      { name: "Main site", text: "Accounts, billing, organisations and admin, protected by 150+ server actions." },
      { name: "API pages", text: "111 playgrounds and 111 reference pages." },
      { name: "Free tools", text: `${TOOL_COUNT} of them, for DNS, email, IP addresses, formatting and validation.` },
      { name: "PDF product", text: "Five tools and a document designer with its own expression language." },
      { name: "Design system", text: "One versioned package behind three micro-frontends, with 100+ stable releases." },
      { name: "API specs", text: "111 OpenAPI specs on npm, with 11,000+ downloads." },
      { name: "For AI agents", text: "References in Markdown, JSON and YAML, an Agent Skills hub and MCP documentation." },
    ],
  },
  {
    name: "CurrencyFreaks",
    slug: "currencyfreaks",
    text: "An exchange rate API for developers.",
    parts: [
      { name: "Website", text: "Request and response examples on the home and Open Rates pages." },
      { name: "Developer guides", text: "13 redesigned to open with a request that needs no API key." },
      { name: "Blog", text: "20 outdated posts removed, with redirects in place." },
    ],
  },
] as const;

/** Names as they appear on apifreaks.com/tools. */
export const RECEIPT: Array<{ group: string; tools: Array<string> }> = [
  { group: "DNS and email", tools: ["MX Lookup", "DNSSEC Checker", "DMARC Checker", "Email Header Analyzer"] },
  { group: "IP", tools: ["ASN Lookup", "IP to Hostname Lookup", "IPv6 Expander"] },
  { group: "Formatters", tools: ["SQL Query Formatter", "Case Converter", "Online Diff Checker"] },
  { group: "Validators", tools: ["IBAN Checker", "HTML Validator"] },
];

export const CLOSING = {
  title: "Have a platform to build or take over? Write to me.",
  text: "I work remotely from Pakistan, UTC+05:00, and I reply within two working days.",
} as const;
