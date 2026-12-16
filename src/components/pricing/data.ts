import type { FaqItem } from "../types";
// Pricing page content. Every plan card, feature list and FAQ entry renders from here,
// and the JSON-LD in src/pages/pricing.astro is built from the same arrays.
// The Kaarrot Form app also reads the Form plans from here, via /pricing.json
// (src/pages/pricing.json.ts), so this file is the one place to edit Form pricing.
// Dodo (billing) is NOT updated from here: change the price there by hand too.
// Limits are enforced by the app: change them in the app as well, or the page over-promises.

/** Free-plan limits, shared by the pricing, Form page and FAQ copy. */
export const FORM_FREE_SUBMISSIONS = 100;
export const FORM_FREE_FORMS = 3;

export interface Plan {
  name: string;
  description: string;
  /** Page-only description shown on the card and in the Offer JSON-LD. Not exported to /pricing.json. */
  pageDescription?: string;
  /** Page-only muted line under the feature list. Not exported to /pricing.json. */
  pageNote?: string;
  /** Price exactly as shown on the card, e.g. "$12", "€19", "Free". */
  price: string;
  /** Regular price shown struck through during a sale, e.g. "$9". Remove when the sale ends. */
  regularPrice?: string;
  /** Sale badge under the price, e.g. "Launch price". Only shown with regularPrice. */
  saleLabel?: string;
  /** Optional sale end date (YYYY-MM-DD), shown as "ends Jan 31". Display only. */
  saleEndsAt?: string;
  /** Kaarrot Form app plan this card is. Only these cards go into /pricing.json. */
  appId?: "free" | "pro" | "agency";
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
  /** Optional label above the cards, e.g. "Example prices, not final". */
  label?: string;
}

// The app routes by session + plan: sign-up for new visitors, checkout/upgrade
// or dashboard for signed-in ones (see the app's sign-up loader).
const formPlan = (plan: "free" | "pro" | "agency") =>
  `https://form.kaarrot.com/sign-up?plan=${plan}`;
const CHAT_DEMO = "/chat/#demo";

export const devPlan: Plan = {
  name: "Kaarrot Dev",
  description: "The desktop app, CLI and TUI are all included.",
  price: "Free",
  period: "forever",
  features: [
    "GUI + CLI + TUI bundle",
    "PHP 7.4 through 8.4",
    "Databases, HTTPS and mail",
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
  heading: `Kaarrot Form: free for ${FORM_FREE_SUBMISSIONS} submissions a month.`,
  explore: { label: "Explore Kaarrot Form", href: "/form/" },
  plans: [
    {
      appId: "free",
      name: "Free",
      description: "For side projects and trying things out.",
      pageDescription: `${FORM_FREE_SUBMISSIONS} submissions a month across ${FORM_FREE_FORMS} forms.`,
      price: "$0",
      period: "forever",
      features: [
        `${FORM_FREE_SUBMISSIONS} submissions / mo`,
        `${FORM_FREE_FORMS} forms`,
        "Email notifications",
        "Spam protection",
      ],
      cta: { label: "Start for free", href: formPlan("free") },
    },
    {
      appId: "pro",
      name: "Pro",
      description: "For makers shipping real products.",
      pageDescription: "10,000 submissions a month, with webhooks, Slack and CSV export.",
      price: "$5",
      period: "/ mo",
      features: [
        "10,000 submissions / mo",
        "Unlimited forms",
        "Webhooks + Slack",
        "CSV export",
        "Remove Kaarrot branding",
      ],
      cta: { label: "Get Pro", href: formPlan("pro") },
      hot: true,
    },
    {
      appId: "agency",
      name: "Agency",
      description: "For agencies running many client sites.",
      pageDescription: "Unlimited submissions for agencies with many client sites.",
      price: "$10",
      period: "/ mo",
      features: ["Unlimited submissions", "Everything in Pro"],
      pageNote: "Includes unlimited forms, webhooks, Slack, CSV export and removal of Kaarrot branding.",
      cta: { label: "Get Agency", href: formPlan("agency") },
    },
  ],
  caption: "Billed monthly in USD · cancel anytime · upgrades are prorated",
};

/** Form plan figures for prose on other pages, read from the cards above so copy cannot drift. */
const [, formPro, formAgency] = formGroup.plans;
export const formFigures = {
  freeSubmissions: FORM_FREE_SUBMISSIONS,
  freeForms: FORM_FREE_FORMS,
  freePrice: formGroup.plans[0].price,
  proPrice: formPro.price,
  /** "10,000", taken from the first Pro feature ("10,000 submissions / mo"). */
  proSubmissions: formPro.features[0].split(" ")[0],
  agencyPrice: formAgency.price,
};

// Chat prices are marked "Example prices, not final" on the page, so they are
// deliberately left out of the Offer JSON-LD.
export const chatGroup: PlanGroup = {
  id: "chat",
  kicker: "// 03 · Kaarrot Chat",
  heading: "Kaarrot Chat: example plans with a monthly answer cap.",
  label: "Example prices, not final",
  explore: { label: "Explore Kaarrot Chat", href: "/chat/" },
  plans: [
    {
      name: "Sprout",
      description: "Website chat with 300 answers a month.",
      price: "€19",
      period: "/ month",
      features: ["300 answers a month", "Website chat", "Hard cap", "Free trial first"],
      cta: { label: "Request a demo", href: CHAT_DEMO },
    },
    {
      name: "Grow",
      description: "Website and WhatsApp with 500 answers a month.",
      price: "€29",
      period: "/ month",
      features: ["500 answers a month", "Website chat", "WhatsApp", "Hard cap", "Free trial first"],
      cta: { label: "Request a demo", href: CHAT_DEMO },
    },
    {
      name: "Harvest",
      description: "Website, WhatsApp and Instagram with a shared inbox and 2,000 answers a month.",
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
  caption: "Example prices in EUR · trial: 14 days or 100 answers, no card · no charge for extra answers",
};

export const faqs: FaqItem[] = [
  {
    q: "Is Kaarrot Dev free for commercial work?",
    a: "Yes. It is open source under Apache-2.0. It needs no account or licence key and sends no telemetry.",
  },
  {
    q: "What happens when a Chat plan’s answers run out?",
    a:
      "The chatbot stops answering and points the visitor to your contact page until the next month or until you change plan. You never pay for extra answers.",
  },
  {
    q: "Does the Form free plan expire?",
    a: `No. The free plan has no end date and covers ${FORM_FREE_SUBMISSIONS} submissions a month and ${FORM_FREE_FORMS} forms. ${formPro.name} is ${formFigures.proPrice} a month for ${formFigures.proSubmissions} submissions.`,
  },
  {
    q: "Are the Chat prices final?",
    a: "No. The prices shown are examples. Plan names, prices and limits are not fixed yet.",
  },
  {
    q: "How is Kaarrot Form billed?",
    a: "Monthly, in USD. You can cancel anytime, and upgrades are prorated. The free plan needs no credit card.",
  },
];
