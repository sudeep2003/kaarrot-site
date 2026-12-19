// Content for the Home page sections. Copy is verbatim from design-v2/ref/V2-Home.html.

/** "Works with" marquee. Rendered twice (second copy aria-hidden) for the seamless loop. */
export const worksWith: string[] = [
  "Laravel",
  "WordPress",
  "PHP 7.4–8.4",
  "Nginx",
  "MySQL",
  "PostgreSQL",
  "Redis",
  "HTML forms",
  "React",
  "Astro",
  "Webflow",
  "Zapier",
  "Slack",
  "WhatsApp",
];

export type ProductKey = "dev" | "chat" | "form";

export interface ProductCard {
  key: ProductKey;
  href: string;
  label: string;
  badge: string;
  /** Live products get the green "on" badge. */
  live?: boolean;
  title: string;
  body: string;
}

export const products: ProductCard[] = [
  {
    key: "dev",
    href: "/dev/",
    label: "01 / FOR DEVELOPERS",
    badge: "Beta",
    title: "Kaarrot Dev",
    body: "A free, open-source PHP dev environment for Windows. GUI, CLI and TUI.",
  },
  {
    key: "chat",
    href: "/chat/",
    label: "02 / FOR BUSINESSES",
    badge: "On request",
    title: "Kaarrot Chat",
    body: "The multilingual chatbot that answers using only your website's content, and cites every source.",
  },
  {
    key: "form",
    href: "/form/",
    label: "03 / FOR BUSINESSES",
    badge: "Live",
    live: true,
    title: "Kaarrot Form",
    body: "A form backend you never have to build. Six lines of HTML and it works.",
  },
];

export interface Fact {
  value: string;
  text: string;
  /** Open question for the owner, rendered with <Confirm>. */
  confirm?: string;
}

export const facts: Fact[] = [
  { value: "Apache-2.0", text: "Kaarrot Dev is free and open source. No account, no telemetry." },
  { value: "6 lines", text: "of HTML is all a working Kaarrot Form needs." },
  { value: "0 guesses", text: "Kaarrot Chat says so when your content has no answer." },
  {
    value: "1 brand",
    text: "One look, one login and one set of docs for all three.",
    confirm: "[Confirm: login scope]",
  },
];

/** "Better together" captions under the station line. */
export const together: { title: string; body: string }[] = [
  {
    title: "Build it with Dev",
    body: "Run Laravel or WordPress locally, with PHP versions, databases and mail in one install.",
  },
  {
    title: "Capture it with Form",
    body: "Point your contact form at Kaarrot Form and every submission lands in your inbox.",
  },
  {
    title: "Answer it with Chat",
    body: "Visitors get answers from your own pages, day and night, with the source shown.",
  },
];

/** Commands shown in the open-source terminal mock. */
export const terminal = {
  install: "winget install Wingflows.Kaarrot",
  create: "kaarrot new shop --laravel",
  created: "project, database, .env and shop.test created",
  up: "kaarrot up",
  services: ["nginx", "php 8.3", "mysql", "mail"],
  url: "https://shop.test",
};
