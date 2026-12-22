import { getAllDocs } from "@/lib/docs";
import { findNavItem } from "@/lib/docs-nav";

export const dynamic = "force-static";

export async function GET() {
  const docs = getAllDocs();
  const items = docs.map((d) => {
    const nav = findNavItem(d.href);
    // simple plain text: strip mdx/jsx/imports
    const text = d.content
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/[#*_`\[\]\(\)>|-]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 4000);
    return {
      title: d.frontmatter.title,
      description: d.frontmatter.description,
      href: d.href,
      section: nav?.section ?? "Documentation",
      text,
    };
  });
  return Response.json(items);
}
