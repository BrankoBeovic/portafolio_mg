import fs from "node:fs";
import path from "node:path";
import type { Block, Section } from "./types";

export type MdPage = {
  slug: string;
  meta: Record<string, string>;
  sections: Section[];
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Inline: **negrita**, *cursiva*, <url>, [texto](url). */
function inline(src: string): string {
  const links: string[] = [];
  let s = src
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, (_, t, u) => `\u0000${links.push(`<a href="${u}" target="_blank" rel="noreferrer">${esc(t)}</a>`) - 1}\u0000`)
    .replace(/<(https?:[^>\s]+)>/g, (_, u) => `\u0000${links.push(`<a href="${u}" target="_blank" rel="noreferrer">${esc(u)}</a>`) - 1}\u0000`);
  s = esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => links[Number(i)]);
}

function parse(md: string): { meta: Record<string, string>; sections: Section[] } {
  const meta: Record<string, string> = {};
  let body = md.replace(/\r\n/g, "\n");
  const fm = body.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    for (const line of fm[1].split("\n")) {
      const m = line.match(/^(\w+):\s*(.*)$/);
      if (m) meta[m[1]] = m[2].trim();
    }
    body = body.slice(fm[0].length);
  }

  const sections: Section[] = [];
  let current: Section | null = null;
  const push = (b: Block) => {
    if (!current) {
      current = { title: "", blocks: [] };
      sections.push(current);
    }
    current.blocks.push(b);
  };

  for (const chunk of body.split(/\n{2,}/)) {
    const text = chunk.trim();
    if (!text) continue;
    if (text.startsWith("## ")) {
      current = { title: text.slice(3).trim(), blocks: [] };
      sections.push(current);
    } else if (text.startsWith("### ")) {
      push({ type: "h3", text: text.slice(4).trim() });
    } else if (text.startsWith("> ")) {
      push({ type: "quote", html: inline(text.replace(/^> ?/gm, "").replace(/\n/g, " ")) });
    } else if (/^- /.test(text)) {
      const items = text.split(/\n(?=- )/).map((l) => inline(l.replace(/^- /, "").replace(/\n/g, " ")));
      push({ type: "list", ordered: false, items });
    } else {
      push({ type: "p", html: inline(text.replace(/\n/g, " ")) });
    }
  }
  return { meta, sections };
}

const dir = path.join(process.cwd(), "content", "paginas");

export function loadPage(slug: string): MdPage | undefined {
  const file = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(file)) return undefined;
  const { meta, sections } = parse(fs.readFileSync(file, "utf8"));
  return { slug, meta, sections };
}
