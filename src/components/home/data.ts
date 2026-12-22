// Content for the Home page sections. Copy is verbatim from design-v2/ref/V2-Home.html.

/** "Works with" marquee. Rendered twice (second copy aria-hidden) for the seamless loop. */
export const worksWith: string[] = [
  "Laravel",
  "WordPress",
  "PHP 8.2–8.5",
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
    body: "A free, open-source PHP dev environment for Windows. Desktop app and CLI.",
  },
  {
    key: "chat",
    href: "/chat/",
    label: "02 / FOR BUSINESSES",
    badge: "On request",
    title: "Kaarrot Chat",
    body: "The multilingual chatbot that answers every visitor in their own language, at any hour.",
  },
  {
    key: "form",
    href: "/form/",
    label: "03 / FOR BUSINESSES",
    badge: "Live",
    live: true,
    title: "Kaarrot Form",
    body: "A form backend for static sites. Turn every visitor's message into a lead.",
  },
];

export interface Fact {
  value: string;
  text: string;
  /** Open question for the owner, rendered with <Confirm>. */
  confirm?: string;
}

export const facts: Fact[] = [
  { value: "Build", text: "PHP projects on Windows, free and open source." },
  { value: "Capture", text: "Leads from your static site, straight to your inbox." },
  { value: "Answer", text: "Visitors in their own language, from your own content." },
  { value: "Grow", text: "Start with one tool and add the rest when you need them." },
];

/** "Better together" captions under the station line. */
export const together: { title: string; body: string }[] = [
  {
    title: "Build projects with Dev",
    body: "Run Laravel or WordPress locally, with PHP versions, databases and mail in one install.",
  },
  {
    title: "Capture leads with Form",
    body: "Every submission lands in your inbox, and in your CRM through webhooks.",
  },
  {
    title: "Win customers with Chat",
    body: "Reply to every visitor in seconds, day or night, in their own language.",
  },
];

/** Commands shown in the open-source terminal mock. */
export const terminal = {
  create: "kaarrot site add shop --type laravel --php 8.4 --ssl",
  created: "Created shop → https://shop.test",
  up: "kaarrot start-all",
  services: ["apache", "nginx", "mysql", "mailpit"],
  url: "https://shop.test",
};
