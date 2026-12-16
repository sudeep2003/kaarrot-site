import type { FaqItem } from "../types";
import { FORM_FREE_FORMS, FORM_FREE_SUBMISSIONS, formFigures as f } from "../pricing/data";
// Content for the Kaarrot Form page (/form/). Copy is verbatim from the v2 design.

/** Tools shown in the "Works with" marquee. */
export const worksWith = [
  "HTML",
  "React",
  "Vue",
  "Svelte",
  "Astro",
  "Framer",
  "Webflow",
  "Next.js",
  "Email",
  "Webhooks",
  "Slack",
  "Zapier",
];

export interface Step {
  n: string;
  title: string;
  body: string;
}

export const steps: Step[] = [
  {
    n: "01",
    title: "Create your access key",
    body: "Sign up with your email, verify it and copy your access key. The free plan needs no credit card.",
  },
  {
    n: "02",
    title: "Paste it into your form",
    body: "Set the form's action to `https://form.kaarrot.com/submit` and add the key as a hidden `access_key` field. The full snippet is 7 lines of HTML.",
  },
  {
    n: "03",
    title: "Receive submissions",
    body: "The first submission arrives in your inbox and appears in your dashboard.",
  },
];

/** One line of the code sample: plain strings, or highlighted tokens. */
export type CodeToken = string | { text: string; color: string };

const nbsp = (n: number) => " ".repeat(n);
const ACCENT = "#f26b21";
const BRIGHT = "#f2f2f2";

export const formSnippet: CodeToken[][] = [
  ["<form action=", { text: '"https://form.kaarrot.com/submit"', color: ACCENT }, ' method="POST">'],
  [`${nbsp(2)}<input type="hidden" name="access_key"`],
  [`${nbsp(9)}value=`, { text: '"YOUR_ACCESS_KEY"', color: ACCENT }, ">"],
  [`${nbsp(2)}<input type="email" name=`, { text: '"email"', color: BRIGHT }, " required>"],
  [`${nbsp(2)}<input type="checkbox" name="botcheck" hidden>`],
  [`${nbsp(2)}<button>`, { text: "Send", color: BRIGHT }, "</button>"],
  ["</form>"],
];

export interface Destination {
  name: string;
  how: string;
}

export const destinations: Destination[] = [
  { name: "Email", how: "BUILT-IN" },
  { name: "Webhooks", how: "BUILT-IN · PRO" },
  { name: "Slack", how: "BUILT-IN · PRO" },
  { name: "Zapier", how: "FOR SHEETS AND NOTION" },
];

export const faqs: FaqItem[] = [
  {
    q: "Do I need a server for my HTML form?",
    a: "No. Kaarrot Form is the backend, so the form can live on any static site.",
  },
  {
    q: "Is Kaarrot Form free?",
    a: `Yes. The free plan never expires and includes ${FORM_FREE_SUBMISSIONS} submissions a month and ${FORM_FREE_FORMS} forms.`,
  },
  {
    q: "Does it work with Astro, React or Webflow?",
    a: "Yes. Any page that renders an HTML form works: plain HTML, React, Vue, Svelte, Astro, Next.js, Framer or Webflow.",
  },
  {
    q: "How does Kaarrot Form stop spam?",
    a: "With a hidden honeypot field named `botcheck` and hCaptcha. Both are part of the free plan.",
  },
  {
    q: "Where do form submissions go?",
    a: "To you by email and to your dashboard, where they stay searchable. Pro also sends each submission to a webhook or to Slack.",
  },
  {
    q: "What do the paid plans cost?",
    a: `Pro is ${f.proPrice} a month for ${f.proSubmissions} submissions a month, unlimited forms, webhooks, Slack and CSV export. Agency is ${f.agencyPrice} a month with unlimited submissions. Billing is monthly in USD, you can cancel anytime, and upgrades are prorated.`,
  },
];
