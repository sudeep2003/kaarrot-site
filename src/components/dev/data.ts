import type { FaqItem } from "../types";
// Content for the Kaarrot Dev page sections that repeat the same markup.

export const worksWith: string[] = [
  "Laravel",
  "WordPress",
  "PHP 8.2–8.5",
  "Apache",
  "Nginx",
  "MySQL",
  "MariaDB",
  "PostgreSQL",
  "Redis",
  "Xdebug",
  "Node.js",
  "Trusted SSL",
];

export interface LogLine {
  time: string;
  source: string;
  color: string;
  message: string;
}

const orange = "#f26b21";
const green = "#4ade80";

export const tuiLog: LogLine[] = [
  { time: "14:02:11", source: "nginx", color: orange, message: "GET /products 200 · 12 ms" },
  { time: "14:01:56", source: "ssl", color: orange, message: "issued trusted cert" },
  { time: "14:01:55", source: "kaarrot", color: green, message: "all services up in 1.8 s" },
];

export const downloadUrl = "https://github.com/sudeep2003/kaarrot/releases";

export const downloads: { kicker: string; title: string; body: string; art: "gui" | "cli" | "tui"; soon?: boolean }[] = [
  {
    kicker: "DESKTOP GUI",
    title: "Kaarrot",
    body: "Services, projects, PHP versions, databases and mail in one window.",
    art: "gui",
  },
  {
    kicker: "TERMINAL",
    title: "Kaarrot CLI",
    body: "Add sites, switch PHP, start services and share a site from any terminal or script.",
    art: "cli",
  },
  {
    kicker: "TERMINAL INSPECTOR",
    title: "Kaarrot TUI",
    body: "Logs, SQL queries, routes and queue jobs, live, without leaving the terminal.",
    art: "tui",
    soon: true,
  },
];

export const compareRows: { feature: string; kaarrot: string; laragon: string; herdPro: string }[] = [
  { feature: "Price", kaarrot: "Free", laragon: "Paid licence", herdPro: "Paid subscription" },
  { feature: "Open source", kaarrot: "AGPL-3.0", laragon: "No", herdPro: "No" },
  { feature: "Databases and mail included", kaarrot: "Yes", laragon: "Partial", herdPro: "Pro only" },
  { feature: "CLI", kaarrot: "Yes", laragon: "None", herdPro: "Yes" },
];

export const faqs: FaqItem[] = [
  {
    q: "Is Kaarrot Dev free?",
    a: "Yes. It is open source under AGPL-3.0, with no account, no telemetry and no licence key.",
  },
  {
    q: "Does Kaarrot Dev work on macOS or Linux?",
    a: "No. It runs on Windows 10 and 11, 64-bit.",
  },
  {
    q: "Can I move from Laragon to Kaarrot?",
    a: "Yes, and your projects stay in the folders they are in now. Add each folder to Kaarrot (for Laravel, its public folder) and update the database settings. Data that lives in Laragon’s MySQL stays there, so export it and load it into Kaarrot’s MySQL first.",
  },
  {
    q: "Which PHP versions does it support?",
    a: "PHP 8.2 through 8.5. Each project can run its own version.",
  },
  {
    // Open question from the design board: answer still to be written.
    q: "Does it need Docker or WSL?",
    a: '[Confirm: the copy only says projects run "without containers".]',
  },
];

/** FAQ entries with a real answer (placeholders are left out of structured data). */
export const answeredFaqs = faqs.filter((f) => !f.a.startsWith("[Confirm"));
