import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { getAllDocSlugs, getDocBySlug } from "@/lib/docs";
import { getPrevNext, findNavItem } from "@/lib/docs-nav";
import { extractToc } from "@/lib/toc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { DocsSidebar, MobileDocsSidebar } from "@/components/docs/sidebar";
import { TableOfContents } from "@/components/docs/toc";
import { DocsPager } from "@/components/docs/pager";
import { Breadcrumbs } from "@/components/docs/breadcrumbs";

type Props = { params: Promise<{ slug?: string[] }> };

export function generateStaticParams() {
  const slugs = getAllDocSlugs();
  // Deduplicate (index.mdx produces [] which we also include explicitly).
  const seen = new Set<string>();
  const params: { slug: string[] }[] = [];
  for (const slug of slugs) {
    const key = slug.join("/");
    if (seen.has(key)) continue;
    seen.add(key);
    params.push({ slug });
  }
  if (!seen.has("")) params.unshift({ slug: [] });
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug = [] } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return { title: "Not found" };
  const title = doc.frontmatter.title;
  const description = doc.frontmatter.description;
  return {
    title,
    description,
    openGraph: { title, description, type: "article" },
    twitter: { title, description },
  };
}

export default async function DocPage({ params }: Props) {
  const { slug = [] } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const navItem = findNavItem(doc.href);
  const { prev, next } = getPrevNext(doc.href);
  const toc = extractToc(doc.content);

  const breadcrumbs = [
    { label: "Docs", href: "/docs/" },
    ...(navItem && navItem.section !== "Introduction" ? [{ label: navItem.section }] : []),
    ...(doc.href !== "/docs/" ? [{ label: doc.frontmatter.title }] : []),
  ];

  return (
    <main className="container-page py-8 lg:py-10">
      <div className="flex gap-8">
        <DocsSidebar />
        <div className="min-w-0 flex-1">
          <MobileDocsSidebar />
          <div className="flex gap-10">
            <article className="min-w-0 flex-1 max-w-3xl">
              <Breadcrumbs items={breadcrumbs} />
              <header className="mb-8 border-b border-border pb-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                  {navItem?.section ?? "Documentation"}
                </p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {doc.frontmatter.title}
                </h1>
                {doc.frontmatter.description && (
                  <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">
                    {doc.frontmatter.description}
                  </p>
                )}
              </header>

              <div className="prose-docs" data-pagefind-body>
                <MDXRemote
                  source={doc.content}
                  components={mdxComponents}
                  options={{
                    mdxOptions: {
                      remarkPlugins: [remarkGfm],
                      rehypePlugins: [
                        rehypeSlug,
                        [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["anchor-link"] } }],
                      ],
                    },
                  }}
                />
              </div>

              <DocsPager prev={prev} next={next} />
            </article>

            <TableOfContents items={toc} />
          </div>
        </div>
      </div>
    </main>
  );
}