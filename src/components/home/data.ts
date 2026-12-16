// Content for the Home page sections. v4 copy: Kaarrot Dev first, company line in the hero caption.
import { formFigures as f } from "../pricing/data";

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
    label: "01 / FLAGSHIP · FOR PHP DEVELOPERS ON WINDOWS",
    badge: "Beta",
    title: "Kaarrot Dev",
    body: "A local PHP and Node.js environment for Windows 10 and 11. PHP 7.4 through 8.4 run side by side, and each project gets an HTTPS .test domain.",
  },
  {
    key: "form",
    href: "/form/",
    label: "02 / FOR STATIC AND HAND-CODED SITES",
    badge: "Live",
    live: true,
    title: "Kaarrot Form",
    body: `A form backend that emails you each submission from an HTML form. The free plan covers ${f.freeSubmissions} submissions a month and ${f.freeForms} forms.`,
  },
  {
    key: "chat",
    href: "/chat/",
    label: "03 / FOR BUSINESSES WITH A WEBSITE",
    badge: "By request",
    title: "Kaarrot Chat",
    body: "A multilingual website chatbot that answers only from your pages and files and shows the source page under each answer. Trial: 14 days or 100 answers.",
  },
];

/** "Licence and data" facts under the open-source terminal. */
export const principles: { title: string; body: string }[] = [
  {
    title: "No admin rights",
    body: "Kaarrot Dev installs to `%LOCALAPPDATA%\\Kaarrot\\` without admin rights, and uninstalling it removes its root certificate.",
  },
  {
    title: "No telemetry or account",
    body: "Kaarrot Dev sends no telemetry and needs no account or licence key. Its mail catcher is a local SMTP server on port `1025`, and caught mail stays on your machine.",
  },
  {
    title: "Windows only",
    body: "Kaarrot Dev needs Windows 10 (version 1903 or later) or 11, 64-bit, and does not run on macOS or Linux.",
  },
];

/** "For developers" resource links. */
export const resources: { path: string; href: string; title: string; body: string }[] = [
  { path: "/docs", href: "/docs/", title: "Documentation", body: "7 Kaarrot Dev guides: install, .test domains and HTTPS, PHP versions, services, mail, team config and troubleshooting." },
  { path: "/blog", href: "/blog/", title: "Blog", body: "Guides on switching PHP versions on Windows, catching local email and the Laragon 7 licence change." },
  { path: "/github", href: "/github/", title: "Source code", body: "The Rust source and issue tracker for Kaarrot Dev." },
];

/** Commands shown in the open-source terminal mock. */
export const terminal = {
  start: "kaarrot start",
  services: ["nginx", "php", "mysql"],
  link: "kaarrot link C:\\dev\\my-shop",
  linked: "https://my-shop.test → C:\\dev\\my-shop\\public",
  pin: "kaarrot php use 8.1 --project",
  pinned: "my-shop.test now runs PHP 8.1",
};
