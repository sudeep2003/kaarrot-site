import type { FaqItem } from "../types";
// Pricing page content. Every plan card, feature list and FAQ entry renders from here,
// and the JSON-LD in src/pages/pricing.astro is built from the same arrays.

export interface Plan {
  name: string;
  description: string;
  /** Price exactly as shown on the card, e.g. "$12", "€19", "Free". */
  price: string;
  /** Text next to the price, e.g. "/ mo", "forever". */
  period: string;
  features: string[];
  cta: { label: string; href: string };
  /** Highlighted card: orange note badge, solid button, shown first on mobile. */
  hot?: boolean;
  /** Badge above a highlighted card, e.g. "Most popular". */
  note?: string;
}

export interface PlanGroup {
  id: string;
  kicker: string;
  heading: string;
  explore: { label: string; href: string };
  plans: Plan[];
  caption: string;
}

const FORM_SIGNUP = "https://kaarrot.com/form/new";
const CHAT_DEMO = "/chat/#demo";

export const devPlan: Plan = {
  name: "Kaarrot Dev",
  description: "The full desktop app, CLI and TUI.",
  price: "Free",
  period: "forever",
  features: [
    "GUI + CLI + TUI bundle",
    "PHP 7.4 through 8.4",
    "Databases, SSL and mail",
    "kaarrot.toml team config",
    "Apache-2.0 licence",
  ],
  cta: { label: "Download for Windows", href: "/dev/#downloads" },
  hot: true,
  note: "Open source",
};

export const formGroup: PlanGroup = {
  id: "form",
  kicker: "// 02 · Kaarrot Form",
  heading: "Kaarrot Form: start free and stay free until you outgrow it.",
  explore: { label: "Explore Kaarrot Form", href: "/form/" },
  plans: [
    {
      name: "Free",
      description: "For side projects and simple static sites.",
      price: "$0",
      period: "forever",
      features: ["250 submissions / mo", "3 forms", "Email delivery", "Spam protection", "Community support"],
      cta: { label: "Start for free", href: FORM_SIGNUP },
    },
    {
      name: "Pro",
      description: "For freelancers and growing products.",
      price: "$12",
      period: "/ mo",
      features: [
        "5,000 submissions / mo",
        "Unlimited forms",
        "Webhooks + Slack",
        "File uploads",
        "Custom redirects",
        "Remove Kaarrot branding",
        "Priority email support",
      ],
      cta: { label: "Start free trial", href: FORM_SIGNUP },
      hot: true,
      note: "Most popular",
    },
    {
      name: "Team",
      description: "For agencies and teams shipping at scale.",
      price: "$39",
      period: "/ mo",
      features: [
        "25,000 submissions / mo",
        "Everything in Pro",
        "5 team members",
        "Audit log",
        "SSO / SAML",
        "SLA + dedicated support",
      ],
      cta: { label: "Start free trial", href: FORM_SIGNUP },
    },
  ],
  caption: "Yearly billing saves 25% · need more than 25k a month? Talk to us.",
};

// Chat prices are marked "Example prices, not final" on the page, so they are
// deliberately left out of the Offer JSON-LD.
export const chatGroup: PlanGroup = {
  id: "chat",
  kicker: "// 03 · Kaarrot Chat",
  heading: "Kaarrot Chat: monthly plans with a fixed number of answers.",
  explore: { label: "Explore Kaarrot Chat", href: "/chat/" },
  plans: [
    {
      name: "Sprout",
      description: "One website, a handful of questions a day.",
      price: "€19",
      period: "/ month",
      features: ["300 answers a month", "Website chat", "Hard cap", "Free trial first"],
      cta: { label: "Request a demo", href: CHAT_DEMO },
    },
    {
      name: "Grow",
      description: "Website and WhatsApp, a steady flow of questions.",
      price: "€29",
      period: "/ month",
      features: ["500 answers a month", "Website chat", "WhatsApp", "Hard cap", "Free trial first"],
      cta: { label: "Request a demo", href: CHAT_DEMO },
      hot: true,
      note: "Example prices",
    },
    {
      name: "Harvest",
      description: "Every channel, a busy site, and a team inbox.",
      price: "€79",
      period: "/ month",
      features: [
        "2,000 answers a month",
        "Website chat · WhatsApp · Instagram",
        "Shared inbox",
        "Hard cap",
        "Free trial first",
      ],
      cta: { label: "Request a demo", href: CHAT_DEMO },
    },
  ],
  caption: "Example prices, not final · trial: 14 days or 100 answers, no card · you never pay for extra answers",
};

export const faqs: FaqItem[] = [
  {
    q: "Is Kaarrot Dev really free?",
    a: "Yes. It is open source under Apache-2.0, with no account and no licence key.",
  },
  {
    q: "What happens when a Chat plan’s answers run out?",
    a:
      "The chatbot stops answering and points visitors to your team until the next month or until you change plan. You never pay for extra answers.",
  },
  {
    q: "Does the Form free plan expire?",
    a: "No. The free plan never expires. Pay only when 250 submissions a month isn’t enough.",
  },
  {
    q: "Are the Chat prices final?",
    a: "No. The prices shown are examples; the plans are not fixed yet.",
  },
];
