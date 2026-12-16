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
  "Symfony",
  "Composer",
  "HTTPS on .test",
];

export const appNav: { label: string; active?: boolean }[] = [
  { label: "Overview", active: true },
  { label: "Services · 5" },
  { label: "Projects" },
  { label: "PHP" },
  { label: "Node.js" },
  { label: "Database" },
  { label: "HTTPS" },
  { label: "Mail · 14" },
  { label: "Logs" },
];

export const appStats: { value: string; label: string }[] = [
  { value: "4 / 5", label: "services running" },
  { value: "12", label: "projects · 12 https" },
  { value: "8.4", label: "global PHP version" },
  { value: "14", label: "emails caught" },
];

export const appServices: { name: string; detail: string; running: boolean }[] = [
  { name: "nginx", detail: ":80", running: true },
  { name: "PHP-FPM", detail: "8.4", running: true },
  { name: "MySQL", detail: ":3306", running: true },
  { name: "Redis", detail: ":6379", running: true },
  { name: "PostgreSQL", detail: "stopped", running: false },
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
  { time: "14:01:56", source: "https", color: orange, message: "issued trusted cert for shop.test" },
  { time: "14:01:55", source: "kaarrot", color: green, message: "all services up" },
];

export const downloadUrl = "https://kaarrot.com/dev/download";

export const downloads: { kicker: string; title: string; body: string; art: "gui" | "cli" | "tui"; doc?: { href: string; label: string } }[] = [
  {
    kicker: "DESKTOP GUI",
    title: "Kaarrot Dev desktop app",
    body: "The desktop app shows services, projects, PHP versions, databases and mail in one window.",
    art: "gui",
    doc: { href: "/docs/dev/getting-started/", label: "Read the quick start" },
  },
  {
    kicker: "TERMINAL",
    title: "Kaarrot Dev CLI",
    body: "Start services, link a folder, switch PHP versions and apply `kaarrot.toml`: `kaarrot start`, `kaarrot link`, `kaarrot php use`, `kaarrot up`.",
    art: "cli",
    doc: { href: "/docs/dev/php-versions/", label: "Read the PHP versions guide" },
  },
  {
    kicker: "TERMINAL INSPECTOR",
    title: "Kaarrot Dev TUI",
    body: "The TUI tails logs, shows SQL queries with timings, lists routes and follows queue jobs.",
    art: "tui",
  },
];

export const importedItems: string[] = ["projects", "virtual hosts", "PHP versions", "databases"];

export const compareRows: { feature: string; kaarrot: string; laragon: string }[] = [
  { feature: "Price", kaarrot: "Free for everyone", laragon: "Free for non-commercial use without a licence; paid licence for commercial work" },
  { feature: "Licence", kaarrot: "Open source, Apache-2.0", laragon: "Proprietary licence from version 7" },
  { feature: "Mail catcher", kaarrot: "Built in, SMTP on port `1025`", laragon: "Available" },
  { feature: "Interfaces", kaarrot: "Desktop app, CLI and TUI", laragon: "Desktop app" },
  { feature: "Shared team config", kaarrot: "`kaarrot.toml`", laragon: "No" },
];

export const faqs: FaqItem[] = [
  {
    q: "Is Kaarrot Dev free?",
    a: "Yes. It is open source under Apache-2.0. It needs no account or licence key and sends no telemetry.",
  },
  {
    q: "Does Kaarrot Dev work on macOS or Linux?",
    a: "No. It runs on Windows 10 (version 1903 or later) or 11, 64-bit only.",
  },
  {
    q: "Can I move from Laragon to Kaarrot Dev?",
    a: "Yes. The command `kaarrot import laragon` imports your projects, virtual hosts, PHP versions and databases, and Laragon stays untouched until you remove it.",
  },
  {
    q: "Which PHP versions does it support?",
    a: "PHP 7.4 through 8.4, installed side by side, each with its own `php.ini` and extensions. Set the global version with `kaarrot php use 8.4` and pin one project with `kaarrot php use 8.1 --project`. The project pin wins.",
  },
  {
    q: "Does it use containers?",
    a: "No. Kaarrot Dev runs PHP, Nginx and databases as native Windows processes.",
  },
  {
    q: "Does the installer need admin rights?",
    a: "No. Kaarrot Dev installs per user to `%LOCALAPPDATA%\\Kaarrot\\`. On first launch, Windows asks you to trust the local root certificate and to allow ports `80` and `443` through the firewall.",
  },
  {
    q: "Does it edit my Windows hosts file?",
    a: "No. The .test domains resolve through a local DNS responder. Each project gets a certificate signed by a local CA stored under Current User, Trusted Root, and removing Kaarrot Dev removes that root certificate.",
  },
];
