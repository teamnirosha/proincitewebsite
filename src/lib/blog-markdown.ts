/**
 * Minimal, dependency-free Markdown subset for blog bodies stored in Supabase.
 * Pure functions only — safe to import from client components (admin preview)
 * and server components (public article page). Output is structured data, never
 * HTML strings, so nothing typed in the admin can inject markup.
 *
 * Supported:
 *   ## Section heading        → new section (table of contents entry)
 *   ### Sub-heading           → h3 inside the current section
 *   - item / * item           → bulleted list (one item per line)
 *   1. item                   → numbered list
 *   > text                    → callout / key takeaway
 *   **bold**                  → strong text inside any block
 *   blank line                → paragraph break
 */
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; text: string };

export interface ParsedBlogSection {
  heading: string;
  id: string;
  blocks: BlogBlock[];
}

export const headingId = (h: string) =>
  h
    .toLowerCase()
    .replace(/\*\*/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const BULLET = /^\s*[-*]\s+/;
const NUMBERED = /^\s*\d+[.)]\s+/;

function toBlocks(chunk: string): { heading?: string; blocks: BlogBlock[] } {
  const lines = chunk.split(/\r?\n/).map((l) => l.trimEnd());
  const out: { heading?: string; blocks: BlogBlock[] } = { blocks: [] };
  let i = 0;
  if (/^##\s+/.test(lines[0]) && !/^###/.test(lines[0])) {
    out.heading = lines[0].replace(/^##\s+/, "").trim();
    i = 1;
  }
  let para: string[] = [];
  const flush = () => {
    if (para.length) out.blocks.push({ type: "p", text: para.join(" ").trim() });
    para = [];
  };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      flush();
      i++;
    } else if (/^###\s+/.test(line)) {
      flush();
      out.blocks.push({ type: "h3", text: line.replace(/^###\s+/, "").trim() });
      i++;
    } else if (BULLET.test(line) || NUMBERED.test(line)) {
      flush();
      const re = BULLET.test(line) ? BULLET : NUMBERED;
      const items: string[] = [];
      while (i < lines.length && re.test(lines[i])) items.push(lines[i++].replace(re, "").trim());
      out.blocks.push({ type: re === BULLET ? "ul" : "ol", items });
    } else if (/^>\s?/.test(line)) {
      flush();
      const quote: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) quote.push(lines[i++].replace(/^>\s?/, "").trim());
      out.blocks.push({ type: "callout", text: quote.join(" ") });
    } else {
      para.push(line.replace(/^#+\s*/, "").trim());
      i++;
    }
  }
  flush();
  return out;
}

export function parseBlogMarkdown(bodyMd: string): ParsedBlogSection[] {
  const chunks = bodyMd
    .replace(/\r\n/g, "\n")
    .split(/\n(?=##\s)/) // a heading always starts a new chunk, even without a blank line
    .map((c) => c.trim())
    .filter(Boolean);

  const sections: ParsedBlogSection[] = [];
  let current: ParsedBlogSection = { heading: "Overview", id: "overview", blocks: [] };
  const used = new Set<string>();
  const uniqueId = (h: string) => {
    const base = headingId(h) || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  };

  for (const chunk of chunks) {
    const { heading, blocks } = toBlocks(chunk);
    if (heading) {
      if (current.blocks.length) sections.push(current);
      current = { heading, id: uniqueId(heading), blocks: [] };
    }
    current.blocks.push(...blocks);
  }
  if (current.blocks.length) {
    if (current.id === "overview") current.id = uniqueId("Overview");
    sections.push(current);
  }
  return sections;
}

/** Splits text on **bold** markers into alternating plain/strong segments. */
export function inlineSegments(text: string): { text: string; strong: boolean }[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((s) => (s.startsWith("**") && s.endsWith("**") && s.length > 4 ? { text: s.slice(2, -2), strong: true } : { text: s, strong: false }));
}

/** Words ÷ 220 wpm, rounded up, minimum one minute. */
export function estimateReadingMinutes(bodyMd: string): number {
  const words = bodyMd.replace(/[#>*\-]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
