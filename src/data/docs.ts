import { manual } from "./manual";
import type { Block, DocSeed } from "./types";

export type DocEntry = DocSeed & {
  group: string;
  order: number;
};

export type DocGroup = {
  id: string;
  label: string;
  latin: string;
  docs: DocEntry[];
};

const GROUP_DEFS = [
  { id: "start", label: "起步", latin: "START", slugs: ["why", "install", "story"] },
  {
    id: "core",
    label: "核心",
    latin: "CORE",
    slugs: ["csf", "args", "play", "docs", "test", "a11y"],
  },
  { id: "ai", label: "人机协作", latin: "AGENTS", slugs: ["skills", "cli"] },
  {
    id: "reference",
    label: "参考",
    latin: "REFERENCE",
    slugs: ["frameworks", "publish", "releases"],
  },
];

const seeds: Record<string, DocSeed> = Object.fromEntries(manual.map((doc) => [doc.slug, doc]));

let order = 0;
export const docGroups: DocGroup[] = GROUP_DEFS.map((group) => ({
  id: group.id,
  label: group.label,
  latin: group.latin,
  docs: group.slugs.map((slug) => {
    const seed = seeds[slug];
    if (!seed) throw new Error(`Missing manual chapter: ${slug}`);
    order += 1;
    return { ...seed, group: group.id, order };
  }),
}));

export const allDocs: DocEntry[] = docGroups.flatMap((group) => group.docs);

export const groupOf = (doc: DocEntry) =>
  docGroups.find((group) => group.id === doc.group) ?? docGroups[0];

export function getDoc(slug: string): DocEntry | undefined {
  return allDocs.find((doc) => doc.slug === slug);
}

export function getNeighbors(doc: DocEntry): { prev?: DocEntry; next?: DocEntry } {
  const index = allDocs.findIndex((item) => item.slug === doc.slug);
  return { prev: allDocs[index - 1], next: allDocs[index + 1] };
}

export type Heading = { id: string; text: string };

export function headingId(index: number): string {
  return `s-${index}`;
}

export function getToc(doc: DocEntry): Heading[] {
  const result: Heading[] = [];
  doc.blocks.forEach((block, index) => {
    if (block.t === "h") result.push({ id: headingId(index), text: block.text });
  });
  return result;
}

const stripInline = (value: string) => value.replace(/`/g, "").replace(/\*\*/g, "");

function blockToText(block: Block): string {
  switch (block.t) {
    case "p":
    case "h":
      return stripInline(block.text);
    case "list":
      return block.items.map(stripInline).join(" · ");
    case "table":
      return [block.head, ...block.rows].map((row) => row.map(stripInline).join(" ")).join(" · ");
    case "code":
      return `${block.title ?? ""} ${block.code}`;
    case "tabs":
      return block.tabs.map((tab) => `${tab.label} ${tab.code}`).join(" ");
    case "note":
      return stripInline(`${block.title ?? ""} ${block.text}`);
    case "embed":
      return "交互演示";
    default:
      return "";
  }
}

export type SearchHit = {
  doc: DocEntry;
  score: number;
  snippet: string;
};

const plainCache = new Map<string, string>();
function plainText(doc: DocEntry): string {
  const cached = plainCache.get(doc.slug);
  if (cached) return cached;
  const text = doc.blocks.map(blockToText).join(" ");
  plainCache.set(doc.slug, text);
  return text;
}

function makeSnippet(text: string, index: number, length: number): string {
  if (index < 0) return text.slice(0, 96).trim() + (text.length > 96 ? "…" : "");
  const start = Math.max(0, index - 30);
  const end = Math.min(text.length, index + length + 60);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}

export function searchDocs(query: string, limit = 8): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const hits: SearchHit[] = [];

  for (const doc of allDocs) {
    const title = doc.title.toLowerCase();
    const latin = doc.latin.toLowerCase();
    const lede = doc.lede.toLowerCase();
    const body = plainText(doc).toLowerCase();
    let score = 0;
    let matchedAll = true;

    for (const term of terms) {
      let termScore = 0;
      if (title.includes(term)) termScore += 12;
      if (latin.includes(term)) termScore += 8;
      if (doc.slug.includes(term)) termScore += 6;
      if (lede.includes(term)) termScore += 4;
      const bodyIndex = body.indexOf(term);
      if (bodyIndex >= 0) termScore += 2;
      if (termScore === 0) {
        matchedAll = false;
        break;
      }
      score += termScore;
    }
    if (!matchedAll) continue;

    const firstBody = plainText(doc);
    const bodyIndex = firstBody.toLowerCase().indexOf(terms[0]);
    hits.push({
      doc,
      score,
      snippet: makeSnippet(firstBody, bodyIndex, terms[0].length),
    });
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
