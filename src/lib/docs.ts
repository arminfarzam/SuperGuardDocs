import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type DocFrontmatter = {
  title: string;
  description: string;
};

export type DocRecord = {
  slug: string[]; // [] for /docs/
  href: string;   // /docs/.../
  frontmatter: DocFrontmatter;
  content: string;
};

const DOCS_DIR = path.join(process.cwd(), "src", "content", "docs");

export function hrefFromSlug(slug: string[]) {
  if (slug.length === 0) return "/docs/";
  return "/docs/" + slug.join("/") + "/";
}

export function slugFromHref(href: string) {
  const trimmed = href.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  if (!trimmed) return [] as string[];
  return trimmed.split("/").filter(Boolean);
}

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...walk(full));
    else if (e.isFile() && e.name.endsWith(".mdx")) files.push(full);
  }
  return files;
}

export function getAllDocs(): DocRecord[] {
  const files = walk(DOCS_DIR);
  return files.map((file) => {
    const rel = path.relative(DOCS_DIR, file).replace(/\\/g, "/");
    const noExt = rel.replace(/\.mdx$/, "");
    const slug = noExt === "index" ? [] : noExt.split("/");
    const raw = fs.readFileSync(file, "utf8");
    const { data, content } = matter(raw);
    return {
      slug,
      href: hrefFromSlug(slug),
      frontmatter: {
        title: String(data.title ?? slug[slug.length - 1] ?? "Documentation"),
        description: String(data.description ?? ""),
      },
      content,
    };
  });
}

export function getDocBySlug(slug: string[]): DocRecord | null {
  const file = slug.length === 0
    ? path.join(DOCS_DIR, "index.mdx")
    : path.join(DOCS_DIR, ...slug) + ".mdx";
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    href: hrefFromSlug(slug),
    frontmatter: {
      title: String(data.title ?? slug[slug.length - 1] ?? "Documentation"),
      description: String(data.description ?? ""),
    },
    content,
  };
}

export function getAllDocSlugs(): string[][] {
  return getAllDocs().map((d) => d.slug);
}
