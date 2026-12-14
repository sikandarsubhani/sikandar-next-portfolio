export type Project = {
  slug: string;
  title: string;
  /** Short line shown on the case study index and tiles. */
  caption: string;
  /** One sentence for lists and metadata. */
  summary: string;
  role?: string;
  period?: string;
  stack: Array<string>;
  /** Short stack line for the index row. */
  indexStack: string;
  overview: string;
  built: Array<string>;
  /** The case study told as chapters: situation, decision, detail, result. */
  story: Array<{ title: string; text: string }>;
  /** "As a ..., I want ..., so ..." lines shown under the story. */
  userStories?: Array<string>;
  featured: boolean;
};

export const PROJECTS: Array<Project> = [
  {
    slug: "apifreaks",
    title: "APIFreaks",
    caption: "100+ data APIs. One website.",
    summary:
      "APIFreaks sells 100+ data APIs to developers. I own the engineering behind everything customers touch: the website, dashboard and billing, the docs, the free tools and a PDF product I built from nothing.",
    role: "Frontend Lead",
    period: "2025 to now",
    stack: ["Redis","IndexedDB","pdf-lib","Fabric.js","Paddle","Ghost","Turnstile","HashiCorp Vault","Docker","Kubernetes","Cloudflare","Vercel","OpenAPI","Postman","GitHub Actions","Matomo","Microsoft Clarity","Crisp","TypeScript","React","Next.js"],
    indexStack: "Architecture, PDF product, tools",
    overview:
      "The customer-facing side of APIFreaks is four systems that have to feel like one product: the main website with the dashboard and billing, a catalogue of free tools, a PDF product and a shared interface library. I decide how they are divided and released, I built two of them from nothing, and I took a third from a handful of live tools to the whole catalogue.",
    built: [
      "Own the architecture and the release flow across the customer-facing systems.",
      "Built the PDF product from nothing, including the template builder.",
      "Took the tools catalogue from a handful of live tools to the full set and cleaned its codebase.",
      "Built the shared interface library from nothing and maintain it.",
      "Docs, playgrounds, references, dashboard and billing for 100+ APIs.",
      "Organised and maintain the OpenAPI specs and Postman collections for every API.",
    ],
    story: [
      { title: "The situation", text: "A developer product is judged by its website: how fast you understand an API, try it, sign up and pay. With 100+ APIs behind one brand, a single codebase makes every release a risk for every page. The job was to divide the work so teams ship independently and customers still meet one product." },
      { title: "The decision", text: "I split the customer-facing side into separately released systems under one domain and moved everything they share into a single private library. The hard part was never the split, it was the seams: links, navigation, search and sign-in have to agree everywhere, so they come from one source and reach every system through a versioned release." },
      { title: "The main website", text: "What customers see first: product pages, documentation, live playgrounds and exact references for every API, the dashboard, billing, organisations and a content section. I moved the account screens behind role-checked, validated calls so access rules are readable at the top of each one, and tied the docs to published OpenAPI specs so pages and downloads cannot drift apart." },
      { title: "The PDF product, built from nothing", text: "I built this alone, end to end. Users compress, merge, split, rotate and convert PDFs with or without an account. The larger part is a template builder: a canvas to design a document with text, images, shapes, QR codes, barcodes and tables, sections with pagination, an expression language with a live preview, versions you can keep or restore, and ready-made system templates. Templates live as files with a Redis index in front, and the product is protected against bots and routes guests and members differently." },
      { title: "The tools catalogue", text: "When I joined, only four or five tools were live. I shipped the rest, now more than fifty, from DNS and email checks to IP converters, formatters and validators, and I supervised and maintained it throughout. I also cleaned the codebase for readability and as little repetition as possible: one pattern per kind of tool, shared parts instead of copies, so adding a tool is not copying an old one." },
      { title: "The shared library", text: "I built the interface library from nothing and still maintain it: navigation, footer, site search, the catalogues that drive them, announcements, dark mode, error pages and bot-protection. A change is released once and each system takes it on its own schedule, with a staging channel so unfinished pages never leak." },
      { title: "The API specs and Postman", text: "I organised and maintain the source of truth for every API: more than a hundred OpenAPI documents across twenty categories, versioned and published as a package through automated checks and releases. The same specs feed the reference pages and downloadable files on the site, and I keep the Postman collections in step with them. When an API changes, the spec changes first and everything downstream follows, so documentation, references and collections stay accurate." },
      { title: "The result", text: "Four systems that ship on their own schedules and read as one product, with a PDF product and a tools catalogue that did not exist when I started." },
    ],
    userStories: [
      "As a developer evaluating APIFreaks, I want to read the docs, try an API in a playground and see the exact reference in one place, so I can decide in minutes.",
      "As a visitor with a PDF to fix, I want to merge, split, compress or rotate it without signing up, so I can get on with my day.",
      "As a signed-in user, I want my PDF history and files kept, so I can reuse them later.",
      "As a team that sends invoices or reports, I want to design a PDF template once and fill it with data whenever I need, so documents come out the same every time.",
      "As an author of that template, I want to keep the versions that matter and open an older one, so a change never costs me the last good version.",
      "As a network or email engineer, I want to check an SPF, DKIM, DMARC or DNS record on one page with nothing to install, so I can find the fault fast.",
      "As a developer, I want to format, validate and convert JSON, YAML, XML and SQL in the browser, so I do not leave my flow.",
      "As a customer, I want to manage my plan, billing and organisation in one dashboard, so I always know what I am paying for.",
      "As an engineer on the team, I want one shared navigation, footer and search, so a change ships once to every app.",
      "As a developer integrating an API, I want an accurate OpenAPI spec and a ready Postman collection, so I can make my first call in minutes.",
      "As a maintainer, I want small, readable files with little repetition, so adding a tool does not mean copying an old one.",
    ],
    featured: true,
  },
  {
    slug: "apifreaks-engineering",
    title: "Inside APIFreaks",
    caption: "The systems behind the site.",
    summary:
      "Four pieces of engineering I own beyond the main site: docs and playgrounds, a secure API layer, the PDF tools and a post planner.",
    role: "Frontend Lead",
    period: "2025 to now",
    stack: [ "TypeScript", "OpenAPI", "Joi", "Turnstile", "Supabase"],
    indexStack: "Docs, security, PDF tools",
    overview:
      "Behind the APIFreaks site sit engineering pieces most visitors never see: a docs and playground system driven by OpenAPI, a validated and role-checked API layer, the PDF tools and a small content planner. I built and maintain them.",
    built: [
      "Docs, playground and reference pages for every API, backed by published OpenAPI specs.",
      "A role-checked, validated API layer with Turnstile verification on public forms.",
      "A PDF product with public tools and a template builder for members.",
      "A LinkedIn post planner on Supabase.",
    ],
    story: [
      { title: "Docs and playgrounds", text: "Every API needs an explanation, a place to try it and an exact reference. Docs, playground and reference pages are built from shared components, and each API publishes its OpenAPI spec as JSON, YAML and Markdown from one package, so the pages and downloads cannot drift apart. The same product data generates llms.txt files for tools that read the site." },
      { title: "A secure API layer", text: "Dashboard and billing screens used to call open REST routes. I moved them behind a layer of server-side functions with middleware that declares who may call each one, schema validation on every input, a typed result shape and bot protection on public forms. REST routes remain only where a caller truly needs a URL, gated by session and role." },
      { title: "PDF tools", text: "PDF utilities such as merge and compress run as their own product under the main domain, so they ship on their own schedule. Public tools work without an account, a template builder sits behind login, and they share navigation, footer and search from the component library." },
      { title: "A post planner", text: "A small Supabase-backed app to draft, organise and track LinkedIn posts in one place, kept deliberately simple." },
    ],
    featured: false,
  },
  {
    slug: "webotist",
    title: "Webotist Technologies Ltd",
    caption: "One app runs the studio.",
    summary:
      "The whole business system of a UK web studio, designed and built alone: leads, bookings, proposals, invoices, content and a client portal in one place.",
    role: "Sole engineer",
    period: "2024",
    stack: ["PostgreSQL", "Prisma", "NextAuth", "Zod", "Resend", "Next.js"],
    indexStack: "Prisma, PostgreSQL",
    overview:
      "A UK studio needed one system for its whole business. I designed and built it alone, from the Postgres schema to production: leads, bookings, proposals, invoices, content and a portal where clients sign in.",
    built: [
      "CRM, booking, proposals and invoicing in one data model.",
      "A CMS for the studio's own content.",
      "A client portal with authenticated access.",
      "Transactional email and validated forms end to end.",
    ],
    story: [
      { title: "The situation", text: "A UK studio needed one system for its whole business, not a set of tools that each hold a piece of the customer." },
      { title: "The decision", text: "One Postgres data model for everything: a lead becomes a booking, a booking becomes a proposal, a proposal becomes an invoice, and all of them point at the same client record." },
      { title: "The detail", text: "The schema and its migrations are the backbone, so every change to the business is a change to one model. The studio and its clients each get their own secure access, every form is validated before it is saved, transactional email goes out from the same system, and a built-in editor lets the studio manage its own content." },
      { title: "The result", text: "One system the studio runs its day in, designed and built end to end by a single engineer, from the first table to production." },
    ],
    featured: true,
  },
  {
    slug: "widdershins-reborn",
    title: "widdershins-reborn",
    caption: "An abandoned converter, revived.",
    summary:
      "An open-source npm package I maintain that turns OpenAPI, Swagger and AsyncAPI definitions into Markdown or HTML documentation.",
    role: "Author and maintainer",
    period: "2026",
    stack: ["Node.js", "OpenAPI 3.1", "AsyncAPI", "ESM", "Docker"],
    indexStack: "OpenAPI, npm",
    overview:
      "widdershins was the standard OpenAPI-to-Markdown converter and has been unmaintained since 2020. I forked it, brought it to current Node.js, added OpenAPI 3.1 and AsyncAPI 2.x support, cleared its known vulnerabilities and published it to npm as widdershins-reborn.",
    built: [
      "Ported to Node.js 20 and later, with ESM support and TypeScript types.",
      "OpenAPI 3.1 support, including type arrays, const and nullable.",
      "AsyncAPI 2.x alongside OpenAPI 3.0 and Swagger 2.0.",
      "A clean Markdown mode, a Docker image and CI on GitHub Actions.",
      "Published on npm under an MIT licence.",
    ],
    story: [
      { title: "The situation", text: "Teams that publish an API still need documentation generated from the spec. The tool most of them reached for, widdershins, had not been updated since 2020, did not run on current Node.js versions and carried known security vulnerabilities. I know the need first hand: at APIFreaks the Markdown reference for every API is generated from its OpenAPI spec." },
      { title: "The decision", text: "Rather than patch around it, I forked it and treated it as a product: a current runtime, current specifications and current dependencies, with a package other people can install and trust." },
      { title: "The detail", text: "The converter now runs on Node.js 20 and later, ships ES module support and type definitions, understands OpenAPI 3.1 and AsyncAPI 2.x, and can run from the command line, from code or from Docker. A clean Markdown option produces plain output for any static site generator." },
      { title: "The result", text: "Published on npm as widdershins-reborn and maintained in the open, so a tool that had been left behind works with today's specs again." },
    ],
    userStories: [
      "As an API team, I want reference docs generated from my OpenAPI spec, so the docs never drift from the API.",
      "As a developer on current Node.js, I want a converter that installs and runs without warnings or known vulnerabilities.",
      "As a docs engineer, I want clean Markdown for my static site generator, so I do not have to post-process the output.",
      "As a team with AsyncAPI and Swagger files as well, I want one tool for all of them.",
    ],
    featured: true,
  },
  {
    slug: "skincare-recommendation-system",
    title: "AI-Based Skincare Recommendation System",
    caption: "My final year thesis.",
    summary:
      "My final year project at the University of Lahore: a convolutional neural network that reads skin images and recommends treatment, with 97% validation accuracy.",
    role: "Author",
    period: "2024",
    stack: ["Keras", "TensorFlow", "CNN", "Flask"],
    indexStack: "CNN, Keras, Flask",
    overview:
      "My BSCS final year project. A convolutional neural network, trained with Keras and TensorFlow, analyses a skin image and a Flask web app returns the likely condition with a recommended treatment. It reached 97% validation accuracy. It is a university project, not a medical device.",
    built: [
      "A convolutional neural network trained on skin images with Keras and TensorFlow.",
      "A Flask web app that takes an image and returns a prediction and recommended treatment.",
      "Evaluation against a held-out validation set, reaching 97% accuracy.",
    ],
    story: [
      { title: "The situation", text: "A skin condition is hard to identify from a photo alone, and a wrong guess leads to the wrong treatment." },
      { title: "The decision", text: "Train a convolutional neural network on skin images and put it behind a simple web app, so the whole path from photo to recommendation could be tested end to end." },
      { title: "The detail", text: "The model is built and trained with Keras and TensorFlow and served through Flask. I measured it on a validation set kept apart from the training data rather than trusting training accuracy." },
      { title: "The result", text: "97% validation accuracy, and a working application I defended as my final year project for the BSCS at the University of Lahore." },
    ],
    featured: false,
  },
  {
    slug: "auto-bill-reminder",
    title: "Auto Bill Reminder",
    caption: "My first program, in 2019.",
    summary:
      "The first thing I ever built: a Python script that finds my electricity bill and reminds me before it is due.",
    role: "Author",
    period: "2019",
    stack: ["Python", "Selenium", "Tesseract OCR"],
    indexStack: "Python, Selenium, OCR",
    overview:
      "My first experience of coding. In 2019 I wrote a Python automation that opens the electricity company's website, finds my bill, reads it and reminds me before the due date, so I never had to check by hand.",
    built: [
      "Browser automation with Selenium.",
      "OCR to read text the page does not expose.",
      "A reminder so the bill is never a surprise.",
    ],
    story: [
      { title: "The situation", text: "Every month I had to open the same website, look up the same bill and remember the due date. It was a small chore that kept getting missed." },
      { title: "The decision", text: "I decided to make the computer do it. A Python script drives the site with Selenium, reads what the page shows with OCR when the text is not exposed, and sends a reminder before the due date." },
      { title: "What it taught me", text: "This was my first real experience of coding, and the moment I saw that code could make my own life easier. Automating one boring task is what pulled me into engineering." },
      { title: "The result", text: "A bill that is found for me instead of discovered late, and the habit I still work by: if a task repeats, build something to do it." },
    ],
    userStories: [
      "As someone who pays a monthly bill, I want it found for me, so I never pay late.",
      "As the owner, I want a reminder before the due date, so there is time to act.",
    ],
    featured: false,
  },
];

const FEATURED_ORDER = [
  "apifreaks",
  "webotist",
  "widdershins-reborn",
];

export const FEATURED: Array<Project> = PROJECTS.filter((p) => p.featured).sort(
  (a, b) => FEATURED_ORDER.indexOf(a.slug) - FEATURED_ORDER.indexOf(b.slug),
);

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
