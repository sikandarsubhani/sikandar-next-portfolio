import { CAL_LINK, SITE, UPDATED } from "./site";

export type LegalSection = { title: string; paragraphs: Array<string>; items?: Array<string> };

export type LegalDoc = {
  slug: "privacy" | "terms";
  title: string;
  summary: string;
  updated: string;
  sections: Array<LegalSection>;
};

export const PRIVACY: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  summary: "What this site collects, what it does not, and what happens when you contact me.",
  updated: UPDATED,
  sections: [
    {
      title: "Who I am",
      paragraphs: [
        `This is the personal portfolio of ${SITE.name}, based in ${SITE.location}. I am responsible for any personal data described here. You can reach me at ${SITE.email}.`,
      ],
    },
    {
      title: "What this site does not do",
      paragraphs: [
        "The site has no accounts and no advertising. It does not set cookies, store anything in your browser or follow you across other sites. Fonts are served from the site itself.",
      ],
    },
    {
      title: "Analytics and performance",
      paragraphs: [
        "I use Vercel Web Analytics and Vercel Speed Insights to see which pages are read and how fast they load. They record details such as the page visited, the referring site, country, device and browser type and loading times. They do not use cookies, and I see the results as statistics, not as a profile of you.",
      ],
    },
    {
      title: "The contact form",
      paragraphs: [
        "The form does not send anything to this site. It opens your own email app with a message filled in from what you typed. Nothing reaches me unless you press send there.",
        "If you email me, I receive your name, email address and whatever you write. I use it to reply and to discuss the work you asked about. I do not sell it or add you to a mailing list. I keep it for as long as the conversation or the work that follows needs it, and you can ask me to delete it.",
      ],
    },
    {
      title: "Server logs",
      paragraphs: [
        "Vercel, the company that hosts this site, may record technical details of each request, such as your IP address, browser type, the page you asked for and the time. This is used to deliver the site and keep it secure. I do not use it to identify you.",
      ],
    },
    {
      title: "Links to other services",
      paragraphs: [
        `${CAL_LINK ? "Booking a call opens Cal.com, which receives what you enter there and may set its own cookies. " : ""}Links lead to services such as LinkedIn, GitHub, npm and Upwork. Once you leave this site, their own privacy policies apply to what you do there.`,
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "Depending on where you live, you can ask to see the personal data I hold about you, correct it, delete it or object to how it is used. Email me and I will answer. You can also complain to the data protection authority where you live.",
      ],
    },
    {
      title: "Changes",
      paragraphs: [
        "If the site starts collecting something new, this page will say so and the date at the top will change.",
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  slug: "terms",
  title: "Terms of Use",
  summary: "The short rules for using this portfolio and what appears on it.",
  updated: UPDATED,
  sections: [
    {
      title: "About these terms",
      paragraphs: [
        `This site is the personal portfolio of ${SITE.name}. By using it you accept these terms. If you do not accept them, please do not use the site.`,
      ],
    },
    {
      title: "What the site is",
      paragraphs: [
        "The site describes my experience and past work. It is information, not an offer or a contract. Any paid work is agreed separately in writing, and those terms apply to it.",
      ],
    },
    {
      title: "Content and ownership",
      paragraphs: [
        "The writing, design and code of this site are mine unless stated otherwise. You may read it and link to it. Please ask before copying or republishing a substantial part of it.",
        "Company names, product names and logos belong to their owners. Case studies describe my own part in the work. They do not speak for any employer or client, and naming one does not mean it endorses this site.",
      ],
    },
    {
      title: "Fair use of the site",
      paragraphs: ["Please do not:"],
      items: [
        "try to break, overload or gain unauthorised access to the site",
        "present my work or identity as your own",
        "use the contact details here to send spam",
      ],
    },
    {
      title: "No warranty",
      paragraphs: [
        "I try to keep the site accurate and available, but it is provided as it is, with no promise that it is complete, current or free of errors.",
      ],
    },
    {
      title: "Liability",
      paragraphs: [
        "As far as the law allows, I am not liable for loss or damage from using this site or relying on what it says. I am not responsible for the content of other sites it links to. Nothing here limits any right the law says cannot be limited.",
      ],
    },
    {
      title: "Law",
      paragraphs: [
        "These terms are governed by the laws of Pakistan. If you are a consumer elsewhere, you keep the protections your local law gives you.",
      ],
    },
    {
      title: "Changes and contact",
      paragraphs: [
        `I may update these terms, and the date at the top will show when. Questions go to ${SITE.email}.`,
      ],
    },
  ],
};

export const LEGAL_DOCS: Array<LegalDoc> = [PRIVACY, TERMS];
