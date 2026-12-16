import fs from "fs";
import path from "path";
import { Marked } from "marked";

const ROOT = path.join(process.cwd(), "content", "docs");

export type Node = { title: string; href?: string; children?: Node[] };
export type Heading = { id: string; text: string; depth: number };
export type Doc = { title: string; href: string; group: string[] };

function walk(dir: string, url: string): Node[] {
  const metaFile = path.join(dir, "_meta.json");
  const meta: Record<string, string> = fs.existsSync(metaFile) ? JSON.parse(fs.readFileSync(metaFile, "utf8")) : {};
  const found = new Map<string, boolean>();
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) found.set(e.name, true);
    else if (e.name.endsWith(".md")) found.set(e.name.slice(0, -3), false);
  }
  const order = Object.keys(meta).filter((k) => found.has(k));
  const rest = Array.from(found.keys()).filter((k) => !(k in meta)).sort();
  return [...order, ...rest].map((key) => {
    const title = meta[key] ?? key;
    return found.get(key)
      ? { title, children: walk(path.join(dir, key), `${url}/${key}`) }
      : { title, href: key === "index" ? url : `${url}/${key}` };
  });
}

export const tree = () => walk(ROOT, "/docs");

export function pages(nodes: Node[] = tree(), group: string[] = []): Doc[] {
  return nodes.flatMap((n) => (n.children ? pages(n.children, [...group, n.title]) : [{ title: n.title, href: n.href!, group }]));
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function render(slug: string[]) {
  const file = path.join(ROOT, ...(slug.length ? slug : ["index"])) + ".md";
  const source = fs.readFileSync(file, "utf8");
  const headings: Heading[] = [];
  const used = new Map<string, number>();

  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const plain = text.replace(/[`*_]/g, "");
        const base = plain.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-") || "section";
        const seen = used.get(base) ?? 0;
        used.set(base, seen + 1);
        const id = seen ? `${base}-${seen}` : base;
        if (depth > 1 && depth < 4) headings.push({ id, text: plain, depth });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      html({ text }) {
        return escape(text);
      },
      code({ text, lang }) {
        return `<div class="code"><span>${escape(lang || "text")}</span><pre><code>${escape(text)}</code></pre></div>\n`;
      },
    },
  });

  let html = marked.parse(source) as string;
  html = html.replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, "</table></div>");
  const description = source.split("\n").find((l) => l.trim() && !l.startsWith("#"))?.replace(/[`*_>]/g, "").slice(0, 160);
  return { html, headings, description };
}
