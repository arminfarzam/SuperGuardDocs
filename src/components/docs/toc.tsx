import type { TocItem } from "@/lib/toc";

export function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null;
  return (
    <aside className="hidden xl:block xl:w-56 xl:shrink-0">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">On this page</p>
        <ul className="mt-3 space-y-2 border-l border-border pl-3">
          {items.map((item) => (
            <li key={item.id} className={item.level === 3 ? "pl-3" : ""}>
              <a
                href={`#${item.id}`}
                className="block text-[0.82rem] leading-6 text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
