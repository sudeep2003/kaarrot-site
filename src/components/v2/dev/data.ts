import type { FaqItem } from "../types";
// Content for the Kaarrot Dev page sections that repeat the same markup.

export const worksWith: string[] = [
  "Laravel",
  "WordPress",
  "PHP 7.4–8.4",
  "Nginx",
  "MySQL",
  "MariaDB",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Xdebug",
  "Node.js",
  "Trusted SSL",
];

export const appNav: { label: string; active?: boolean }[] = [
  { label: "Overview", active: true },
  { label: "Services · 5" },
  { label: "Projects" },
  { label: "PHP" },
  { label: "Node.js" },
  { label: "Database" },
  { label: "SSL" },
  { label: "Mail · 3" },
  { label: "Logs" },
];

export const appStats: { value: string; label: string }[] = [
  { value: "5 / 7", label: "services running" },
  { value: "12", label: "projects · 8 ssl" },
  { value: "8.3.11", label: "PHP · node 22.6" },
  { value: "14", label: "emails caught" },
];

export const appServices: { name: string; detail: string; running: boolean }[] = [
  { name: "nginx", detail: ":80 · 1.27", running: true },
  { name: "PHP-FPM", detail: "8.3.11", running: true },
  { name: "MySQL", detail: ":3306 · 8.4", running: true },
  { name: "Redis", detail: ":6379 · 7.4", running: true },
  { name: "Meilisearch", detail: "stopped", running: false },
];

export interface LogLine {
  time: string;
  source: string;
  color: string;
  message: string;
}

const orange = "#f26b21";
const green = "#4ade80";

export const appLog: LogLine[] = [
  { time: "14:02:11", source: "nginx", color: orange, message: "GET /products 200 · 12 ms" },
  { time: "14:01:56", source: "ssl", color: orange, message: "issued trusted cert for shop.test" },
  { time: "14:01:55", source: "kaarrot", color: green, message: "all services up in 1.8 s" },
];

export const tuiLog: LogLine[] = [
  { time: "14:02:11", source: "nginx", color: orange, message: "GET /products 200 · 12 ms" },
  { time: "14:01:56", source: "ssl", color: orange, message: "issued trusted cert" },
  { time: "14:01:55", source: "kaarrot", color: green, message: "all services up in 1.8 s" },
];

export const downloadUrl = "https://kaarrot.com/dev/download";

export const downloads: { kicker: string; title: string; body: string; art: "gui" | "cli" | "tui" }[] = [
  {
    kicker: "DESKTOP GUI",
    title: "Kaarrot",
    body: "Services, projects, PHP versions, databases and mail in one window.",
    art: "gui",
  },
  {
    kicker: "TERMINAL",
    title: "Kaarrot CLI",
    body: "Scaffold, switch PHP, start services and run kaarrot.toml from scripts and CI.",
    art: "cli",
  },
  {
    kicker: "TERMINAL INSPECTOR",
    title: "Kaarrot TUI",
    body: "Logs, SQL queries, routes and queue jobs, live, without leaving the terminal.",
    art: "tui",
  },
];

export const importedItems: string[] = ["12 projects", "virtual hosts and SSL", "PHP versions", "databases"];

export const compareRows: { feature: string; kaarrot: string; laragon: string; herdPro: string }[] = [
  { feature: "Price", kaarrot: "Free", laragon: "Paid licence", herdPro: "Paid subscription" },
  { feature: "Open source", kaarrot: "Apache-2.0", laragon: "No", herdPro: "No" },
  { feature: "Databases and mail included", kaarrot: "Yes", laragon: "Partial", herdPro: "Pro only" },
  { feature: "CLI / TUI", kaarrot: "CLI + TUI", laragon: "None", herdPro: "CLI" },
  { feature: "Team config", kaarrot: "kaarrot.toml", laragon: "None", herdPro: "None" },
];

export const faqs: FaqItem[] = [
  {
    q: "Is Kaarrot Dev free?",
    a: "Yes. It is open source under Apache-2.0, with no account, no telemetry and no licence key.",
  },
  {
    q: "Does Kaarrot Dev work on macOS or Linux?",
    a: "No. It runs on Windows 10 and 11, 64-bit.",
  },
  {
    q: "Can I move from Laragon to Kaarrot?",
    a: "Yes. One click imports your projects, virtual hosts, PHP versions and databases, and Laragon stays untouched until you remove it.",
  },
  {
    q: "Which PHP versions does it support?",
    a: "PHP 7.4 through 8.4. Each project pins its own version in kaarrot.toml.",
  },
  {
    // Open question from the design board: answer still to be written.
    q: "Does it need Docker or WSL?",
    a: '[Confirm: the copy only says projects run "without containers".]',
  },
];

/** FAQ entries with a real answer (placeholders are left out of structured data). */
export const answeredFaqs = faqs.filter((f) => !f.a.startsWith("[Confirm"));
