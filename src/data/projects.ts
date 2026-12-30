import { TOOL_COUNT } from "./story";

export type Visual =
  | { kind: "screen"; src: string; phoneSrc: string; alt: string }
  | { kind: "drawing"; src: string; alt: string; width: number; height: number }
  | { kind: "sample"; input: string; output: string };

export type Project = {
  slug: string;
  title: string;
  /** One or two short sentences for the home page. */
  brief: string;
  /** One sentence for lists and metadata. */
  summary: string;
  role?: string;
  period?: string;
  stack: Array<string>;
  built: Array<string>;
  /** What came of it. Shown first on the case study. */
  result: string;
  /** How it was built. Folded chapters open on click. */
  story: Array<{ title: string; text: string; folded?: boolean }>;
  /** Public places where the work can be seen. */
  links?: Array<{ label: string; href: string }>;
  /** What the reader can look at. Real screens and real output only. */
  visual?: Visual;
  /** How the data moves, shown on the case study. */
  flow?: { steps: Array<string>; shared: string };
};

/** A small spec, and part of what widdershins-reborn 0.1.5 printed for it with --cleanMarkdown. */
const SPEC_IN = `openapi: 3.1.0
info:
  title: Orders
  version: 1.0.0
paths:
  /orders/{id}:
    get:
      summary: Get an order
      operationId: getOrder
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: string }`;

const SPEC_OUT = `# Orders v1.0.0

### getOrder

\`GET /orders/{id}\`

*Get an order*

#### Parameters

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|none|`;

export const PROJECTS: Array<Project> = [
  {
    slug: "apifreaks",
    title: "APIFreaks",
    brief: "The site, free tools, PDF product and shared library.",
    summary:
      "APIFreaks is JFreaks’ platform of 110+ APIs. I’m the lead engineer on its three apps: I architected the design system behind them, the server layer that protects them and the specs package that documents them.",
    role: "Lead Engineer, JFreaks",
    period: "2025 to now",
    links: [
      { label: "apifreaks.com", href: "https://apifreaks.com" },
      { label: "The API specs on npm", href: "https://www.npmjs.com/package/@apifreaks/openapi-specs" },
    ],
    stack: ["TypeScript", "React", "Next.js", "Tailwind CSS", "OpenAPI", "Redis", "Joi", "SWR", "Paddle", "Ghost", "Turnstile", "Docker", "GitHub Actions", "Postman"],
    built: [
      "Architected the design system behind three micro-frontends.",
      "Engineered 150+ server actions that protect accounts, billing and admin.",
      "Built and automated the npm package that holds 111 OpenAPI specs.",
      "Turned two PDF tools into five, plus a document designer.",
      "Built playground and reference pages across the API catalogue, now 111 of each.",
      "Made the platform readable by AI agents: Markdown, JSON and YAML references, an Agent Skills hub and MCP docs.",
      `Led the free tools from 9 to ${TOOL_COUNT} on a shared foundation.`,
    ],
    result:
      "Three micro-frontends on one design system, 150+ checked server actions, 111 published API specs and a free tools catalogue that grew from 9 to 67.",
    story: [
      { title: "A design system for three micro-frontends", text: "The main site, the free tools and the PDF product are micro-frontends: separate Next.js apps, repos and pipelines on one domain. They needed one foundation. In August 2025 I created it as a private package: design system, navigation, API and tool catalogues, bot protection, and a site search with a suggestion algorithm I wrote. Semantic versioning and a beta channel let each app upgrade when it is ready. All three run on it in production. It has had more than 100 stable releases, and I shipped about nine in ten of its versions." },
      { title: "The server layer for accounts and billing", text: "Account, billing, organisation and admin work ran through REST routes. I set out to give every call the same checks. I wrote more than 150 server actions that share one path: session check, role-based access control, schema validation, typed result. The rules for who may call what now sit in one list that a reviewer can read in one place." },
      { title: "One spec for every API", text: "Reference pages, downloads and Postman collections all describe the same APIs, so one missed edit makes them disagree. I had to give them a single source. I put the OpenAPI specs in one versioned package, automated its releases and checked the specs against live responses. It now holds 111 specs, and it has been downloaded more than 11,000 times on npm since July 2026." },
      { title: "Built for AI agents too", text: "Developers increasingly reach an API through an AI assistant, and a web page is a poor source for one. I set out to serve both from the same specs. I engineered Markdown, JSON and YAML references beside the pages people read, a “Copy for LLMs” button, machine-readable pricing, an agents page and an Agent Skills hub, and I redesigned the MCP server documentation. An assistant can now find an API, learn how to call it and check its price without scraping a page.", folded: true },
      { title: "The PDF product", text: "I took over the PDF product in September 2025, when it could merge and split files. The job was to turn it into a full set of tools. I added compress, rotate and PDF to image, for guests and members, and wrote a template builder from its first commit, with tables, QR codes, barcodes and live preview. People can now edit a file or design their own document in the same place, and restore an older version of a template.", folded: true },
      { title: `From nine free tools to ${TOOL_COUNT}`, text: `There were nine tool pages in the code when I joined. The catalogue had to grow without every new tool being a copy of an old one. I led that work and moved the tools onto shared parts and server actions. There are ${TOOL_COUNT} today, covering DNS, email, IP addresses, formatters and validators.`, folded: true },
      { title: "Making pages lighter", text: "Some pages were heavy and some tools were slow to answer. I needed to know where to start, so I measured Core Web Vitals on 440 pages, on mobile and desktop, and worked down the list. The Reverse WHOIS documentation page went from 2.5 MB to 1.2 MB, the pricing page lost about 660 KB, and a DKIM check went from about 5 seconds to about 1.3.", folded: true },
    ],
    visual: {
      kind: "screen",
      src: "/screens/apifreaks.webp",
      phoneSrc: "/screens/apifreaks-phone.webp",
      alt: "The APIFreaks home page: a search box for 110+ APIs beside a panel for connecting an AI agent.",
    },
  },
  {
    slug: "currencyfreaks",
    title: "CurrencyFreaks",
    brief: "The website and developer guides.",
    summary:
      "CurrencyFreaks is JFreaks’ exchange rate API. As a lead engineer at JFreaks, I redesigned how developers meet it, from the website to 13 guides.",
    role: "Lead Engineer, JFreaks",
    period: "December 2026 to now",
    links: [{ label: "currencyfreaks.com", href: "https://currencyfreaks.com" }],
    stack: ["Next.js", "Markdown"],
    built: [
      "Rewrote how 13 developer guides open, with a short answer and a request that runs without an API key.",
      "Added request and response examples to the home page and the free Open Rates page.",
      "Removed 20 outdated posts, with redirects in place.",
    ],
    result:
      "13 guides rewritten so the first example runs without an account.",
    story: [
      { title: "The answer comes first", text: "A developer choosing an exchange rate API wants to see a request work before signing up for anything. The guides had to show that first. I rewrote 13 of them to start with two sentences and a snippet for the free Open Rates endpoint, then move on to real-time rates with an API key. The first example in each runs without an account." },
      { title: "Clearing out old posts", text: "Some blog posts were out of date and could mislead a reader. I removed 20 of them and the 74 images only they used, and made sure every old address has a redirect." },
    ],
    visual: {
      kind: "screen",
      src: "/screens/currencyfreaks.webp",
      phoneSrc: "/screens/currencyfreaks-phone.webp",
      alt: "A CurrencyFreaks guide for Python, opening with a two-sentence answer and a code sample that needs no API key.",
    },
  },
  {
    slug: "webotist",
    title: "Webotist Technologies Ltd",
    brief: "The studio’s website, admin and client portal.",
    summary:
      "Webotist is a UK software studio. I designed, built and shipped its entire platform alone: website, admin and client portal.",
    role: "Sole engineer",
    period: "since 2024",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Zod", "Tiptap", "Resend", "Paddle", "Cal.com", "Flask"],
    built: [
      "Designed the 15-model Postgres schema behind the whole system.",
      "Built the public website, and an admin for leads, meetings, projects, proposals and invoices.",
      "Built a private client portal for progress, messages, files, proposals and payment.",
      "Built a content editor for blog posts and portfolio pages.",
    ],
    result:
      "The studio went from a contact form to one system that covers a client from the first enquiry to the last invoice.",
    story: [
      { title: "From a contact form to a system", text: "It began in 2024 as a Flask app: one page with a validated form, email alerts and a chatbot. It could take an enquiry, but the rest of the job happened somewhere else. I set out to bring all of it into one place, and rebuilt it alone with Next.js and Postgres. That system is what runs at webotist.com now." },
      { title: "The admin and the client portal", text: "The studio needed to follow a client from the first enquiry to the last payment. I built an admin where enquiries arrive as leads and Cal.com calls arrive as meetings, with a board for projects, milestones and revisions. Clients have a portal of their own, where they can accept a proposal, follow the project, send a message and pay an invoice." },
      { title: "Keeping clients apart", text: "Once clients can sign in, one must never see another’s work. I made invitations that work once and expire after a week, and checked the session again on the server for every admin and client action. The portal only opens an invoice or a proposal for the client it belongs to." },
    ],
    links: [{ label: "webotist.com", href: "https://webotist.com" }],
    flow: { steps: ["Lead", "Booking", "Proposal", "Invoice"], shared: "One admin" },
    visual: {
      kind: "screen",
      src: "/screens/webotist.webp",
      phoneSrc: "/screens/webotist-phone.webp",
      alt: "The Webotist home page: “We Turn Business Challenges Into Software Solutions” on black, with a lime button to book a call.",
    },
  },
  {
    slug: "widdershins-reborn",
    title: "widdershins-reborn",
    brief: "API specs in, documentation out.",
    summary:
      "widdershins turned API specs into documentation until its updates stopped in 2020. I rescued it: a modern runtime, OpenAPI 3.1 and a maintained package on npm again.",
    role: "Maintainer",
    period: "2026",
    stack: ["Node.js", "OpenAPI 3.1", "AsyncAPI", "ESM", "Docker"],
    links: [
      { label: "npm", href: "https://www.npmjs.com/package/widdershins-reborn" },
      { label: "GitHub", href: "https://github.com/sikandarsubhani/widdershins-reborn" },
      { label: "The original", href: "https://github.com/Mermade/widdershins" },
    ],
    built: [
      "Ported to Node.js 20 and later, with ESM support and TypeScript types.",
      "OpenAPI 3.1 support, including type arrays, const and nullable.",
      "AsyncAPI 2.x alongside OpenAPI 3.0 and Swagger 2.0.",
      "A clean Markdown mode, a Docker image and CI on GitHub Actions.",
      "Published on npm under an MIT licence.",
    ],
    result:
      "It runs on Node.js 20 and later, and reads OpenAPI 3.1 and AsyncAPI 2.x.",
    story: [
      { title: "A useful tool, left behind", text: "widdershins, by Mike Ralphson, turns API specs into documentation. It had not been updated since 2020, did not run on current Node.js versions and carried known security vulnerabilities. I know the need first hand: at APIFreaks the Markdown reference for every API is generated from its OpenAPI spec." },
      { title: "Bringing it up to date", text: "I wanted a version that other people could install and trust, so I forked it instead of patching around it. I moved it to Node.js 20 and later, replaced the old dependencies, and added OpenAPI 3.1, AsyncAPI 2.x, ES modules and TypeScript types." },
      { title: "Where it is now", text: "It is back on npm as widdershins-reborn, with more than 1,600 downloads since July 2026. It runs from the command line, from code or from Docker, and a clean Markdown option gives plain output for any static site generator." },
    ],
    visual: { kind: "sample", input: SPEC_IN, output: SPEC_OUT },
  },
  {
    slug: "skincare-recommendation-system",
    title: "AI-Based Skincare Recommendation System",
    brief: "My thesis: a neural network that looks at skin and suggests treatment.",
    summary:
      "My final year project at the University of Lahore: a convolutional neural network that reads skin images and recommends treatment, with 97% validation accuracy.",
    role: "Author",
    period: "2024",
    stack: ["Keras", "TensorFlow", "CNN", "Flask"],
    built: [
      "A convolutional neural network trained on skin images with Keras and TensorFlow.",
      "A Flask web app that takes an image and returns a prediction and recommended treatment.",
      "Evaluation against a held-out validation set, reaching 97% accuracy.",
    ],
    result:
      "A working web app, which I defended as my final year project.",
    story: [
      { title: "From photo to recommendation", text: "A skin condition is hard to identify from a photo alone, and a wrong guess leads to the wrong treatment. For my final year project I set out to test the whole path, from photo to recommendation. I trained a convolutional neural network on skin images with Keras and TensorFlow, and put it behind a Flask web app." },
      { title: "How I measured it", text: "Training accuracy says little about new photos, so I kept a validation set apart from the training data. The model reached 97% on it." },
    ],
  },
  {
    slug: "auto-bill-reminder",
    title: "Auto Bill Reminder",
    brief: "The script that found the electricity bill.",
    summary:
      "The first thing I ever built: a script that finds my electricity bill, reads it and reminds me before it is due.",
    role: "Author",
    period: "2019",
    stack: ["Python", "Selenium", "Tesseract OCR"],
    built: [
      "Browser automation with Selenium.",
      "OCR to read text the page does not expose.",
      "A reminder before the due date.",
    ],
    result:
      "The script finds the bill and reminds me in time. It is also why I became an engineer.",
    story: [
      { title: "A chore I kept missing", text: "Every month I had to open the same website, look up the same electricity bill and remember the due date. I kept missing it." },
      { title: "Letting the computer do it", text: "I wanted the computer to do all of that. I wrote a Python script that drives the site with Selenium, uses OCR where the page does not expose its text, and sends a reminder before the due date." },
      { title: "What came of it", text: "The bill was found for me. It was also the first time I saw that code could make my own life easier, and that is what pulled me into engineering." },
    ],
    visual: {
      kind: "drawing",
      src: "/drawings/started.svg",
      alt: "Doodle of Sikandar holding an overdue electricity bill that trails across the floor, beside a laptop that says: Bill found. Reminder set.",
      width: 660,
      height: 500,
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNeighbours(slug: string): { prev: Project; next: Project } {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return {
    prev: PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length],
    next: PROJECTS[(i + 1) % PROJECTS.length],
  };
}
