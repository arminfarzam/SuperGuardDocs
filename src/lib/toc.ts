export type TocItem = { id: string; text: string; level: 2 | 3 };

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[*_~]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function extractToc(markdown: string): TocItem[] {
  const items: TocItem[] = [];
  const lines = markdown.split(/\r?\n/);
  let inFence = false;
  for (const line of lines) {
    if (line.trim().startsWith("`")) { inFence = !inFence; continue; }
    if (inFence) continue;
    const m = /^(##|###)\s+(.+)$/.exec(line.trim());
    if (!m) continue;
    const level = m[1] === "##" ? 2 : 3;
    const text = m[2].replace(/[#*_]/g, "").trim();
    if (!text) continue;
    items.push({ id: slugify(text), text, level });
  }
  return items;
}
