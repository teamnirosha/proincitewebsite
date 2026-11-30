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
 *   ![Alt text](https://…)    → figure (own line; https or site-relative URLs only)
 *   **bold**                  → strong text inside any block
 *   blank line                → paragraph break
 */
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; text: string }
  | { type: "img"; src: string; alt: string }
  | { type: "table"; headers: string[]; rows: string[][] };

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
const TABLE_SEP = /^\s*\|?\s*:?-{3,}:?(?:\s*\|\s*:?-{3,}:?)+\s*\|?\s*$/;
/** `![alt](url)` or `![alt](url "title")` alone on a line. */
const IMAGE = /^!\[([^\]]*)\]\(\s*(\S+?)(?:\s+"[^"]*")?\s*\)$/;

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

/**
 * Only absolute https URLs or site-relative paths ("/images/x.jpg") are
 * rendered, so a post body can never inject javascript:/data: URLs.
 */
export function safeImageSrc(raw: string): string | null {
  const src = raw.trim();
  if (src.startsWith("/") && !src.startsWith("//")) return src;
  try {
    const u = new URL(src);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}

function imageBlock(line: string): Extract<BlogBlock, { type: "img" }> | null {
  const m = IMAGE.exec(line.trim());
  if (!m) return null;
  const src = safeImageSrc(m[2]);
  return src ? { type: "img", src, alt: m[1].trim() } : null;
}

/** First valid image in a post body; used as the post's featured image when present. */
export function firstBlogImage(bodyMd: string): { src: string; alt: string } | null {
  for (const line of bodyMd.split(/\r?\n/)) {
    const img = imageBlock(line);
    if (img) return { src: img.src, alt: img.alt };
  }
  return null;
}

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
    } else if (imageBlock(line)) {
      flush();
      out.blocks.push(imageBlock(line)!);
      i++;
    } else if (/^###\s+/.test(line)) {
      flush();
      out.blocks.push({ type: "h3", text: line.replace(/^###\s+/, "").trim() });
      i++;
    } else if (line.includes("|") && i + 1 < lines.length && TABLE_SEP.test(lines[i + 1])) {
      flush();
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
        rows.push(splitTableRow(lines[i++]));
      }
      out.blocks.push({ type: "table", headers, rows });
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
  const words = bodyMd.replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/[#>*\-]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
