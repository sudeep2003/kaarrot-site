// Static search index for /docs/search/. One entry per docs page.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { appOf, docHref } from "../../lib/docs";

const plain = (md: string) =>
  md
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```\w*/g, " "))
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const GET: APIRoute = async () => {
  const docs = await getCollection("docs");
  const index = docs.map((doc) => ({
    app: appOf(doc),
    title: doc.data.title,
    group: doc.data.group,
    description: doc.data.description,
    url: docHref(doc),
    text: plain(doc.body ?? ""),
  }));
  return new Response(JSON.stringify(index), { headers: { "Content-Type": "application/json" } });
};
