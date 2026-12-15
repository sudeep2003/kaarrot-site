import { SHOW_CONFIRM } from "../../launch";
import type { FaqItem } from "../types";
import { FORM_FREE_FORMS, FORM_FREE_SUBMISSIONS } from "../pricing/data";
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
    body: "Sign up with your email and grab a free access key. No credit card, no dashboard to learn.",
  },
  {
    n: "02",
    title: "Paste it into your form",
    body: "Point the form at our endpoint and drop in your key. Six lines and you have a working backend.",
  },
  {
    n: "03",
    title: "Receive submissions",
    body: "Every submission lands in your inbox instantly and stays searchable in your dashboard.",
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
  { name: "Zapier", how: SHOW_CONFIRM ? "[CONFIRM: 5,000+ APPS]" : "ZAPIER APP" },
  { name: "Google Sheets", how: "VIA ZAPIER" },
  { name: "Notion", how: "VIA ZAPIER" },
];

export const faqs: FaqItem[] = [
  {
    q: "Do I need a server for my HTML form?",
    a: "No. Kaarrot Form is the backend, so the form can live on any static site.",
  },
  {
    q: "Is there a free form backend plan?",
    a: `Yes. The free plan never expires and includes ${FORM_FREE_SUBMISSIONS} submissions a month and ${FORM_FREE_FORMS} forms.`,
  },
  {
    q: "Does it work with Astro, React or Webflow?",
    a: "Yes. Anything that can render an HTML form works: plain HTML, React, Vue, Svelte, Astro, Framer or Webflow.",
  },
  {
    q: "How does Kaarrot Form stop spam?",
    a: "A honeypot field and free hCaptcha block most bots before a submission is stored.",
  },
  {
    q: "Where do form submissions go?",
    a: "To your inbox, and they stay searchable in your dashboard.",
    confirm: "[Confirm: webhooks and Slack are Pro-only.]",
  },
];
