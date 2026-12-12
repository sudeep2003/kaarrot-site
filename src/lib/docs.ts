import { getCollection, type CollectionEntry } from "astro:content";

export type AppKey = "dev" | "form" | "chat";

// Which apps have docs yet. Flip `live` to true once an app's first guide is in src/content/docs/<app>/.
export const APPS: { key: AppKey; label: string; name: string; tag: string; live: boolean; description: string }[] = [
  {
    key: "dev",
    label: "Dev",
    name: "Kaarrot Dev",
    tag: "Open source",
    live: true,
    description: "The local PHP environment for Windows: projects, PHP versions, services and team setup.",
  },
  {
    key: "chat",
    label: "Chat",
    name: "Kaarrot Chat",
    tag: "Request access",
    live: false,
    description: "A multilingual AI assistant for your website that answers from your own pages and documents.",
  },
  {
    key: "form",
    label: "Form",
    name: "Kaarrot Form",
    tag: "Self-serve",
    live: false,
    description: "A form backend: point an HTML form at Kaarrot Form and receive every submission without a server.",
  },
];

export type Doc = CollectionEntry<"docs">;

export function appOf(doc: Doc): AppKey {
  return doc.id.split("/")[0] as AppKey;
}

export function slugOf(doc: Doc): string {
  return doc.id.split("/").slice(1).join("/");
}

export function docHref(doc: Doc): string {
  return `/docs/${appOf(doc)}/${slugOf(doc)}/`;
}

export async function getAppDocs(app: AppKey): Promise<Doc[]> {
  return (await getCollection("docs", (d) => appOf(d) === app)).sort((a, b) => a.data.order - b.data.order);
}

// Sidebar groups, in the order their first page appears.
export function groupDocs(docs: Doc[]): { name: string; docs: Doc[] }[] {
  const groups: { name: string; docs: Doc[] }[] = [];
  for (const doc of docs) {
    let group = groups.find((g) => g.name === doc.data.group);
    if (!group) groups.push((group = { name: doc.data.group, docs: [] }));
    group.docs.push(doc);
  }
  return groups;
}

export function readingTime(markdown: string): number {
  return Math.max(1, Math.round(markdown.split(/\s+/).filter(Boolean).length / 200));
}
