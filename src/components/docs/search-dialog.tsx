"use client";

import * as React from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

type Item = { title: string; description: string; href: string; section: string; text: string };

export function SearchDialog() {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [items, setItems] = React.useState<Item[] | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    if (open && !items) {
      fetch("/search-index.json").then((r) => r.json()).then(setItems).catch(() => setItems([]));
    }
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open, items]);

  function close() {
    setOpen(false);
    setQ("");
  }

  const results = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query || !items) return [];
    const terms = query.split(/\s+/).filter(Boolean);
    return items
      .map((it) => {
        const hay = (it.title + " " + it.description + " " + it.text).toLowerCase();
        let score = 0;
        for (const t of terms) {
          if (it.title.toLowerCase().includes(t)) score += 5;
          if (it.description.toLowerCase().includes(t)) score += 2;
          if (hay.includes(t)) score += 1;
        }
        return { it, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((x) => x.it);
  }, [q, items]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-surface px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
        aria-label="Search documentation (Ctrl+K)"
        title="Search (Ctrl+K)"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground md:inline">Ctrl K</kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Search documentation">
          <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" onClick={close} />
          <div className="relative mx-auto mt-[10vh] w-[min(42rem,calc(100%-2rem))] rounded-2xl border border-border bg-surface shadow-[var(--shadow)]">
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search documentation..."
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                aria-label="Search documentation"
              />
              <button type="button" onClick={close} className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Close search">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {!q.trim() && <p className="px-3 py-6 text-sm text-muted-foreground">Type to search docs by title, section, or content.</p>}
              {q.trim() && results.length === 0 && <p className="px-3 py-6 text-sm text-muted-foreground">No results for “{q}”. Try a different term.</p>}
              {results.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  onClick={close}
                  className="block rounded-lg px-3 py-3 hover:bg-muted"
                >
                  <p className="text-xs font-medium text-primary">{r.section}</p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">{r.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-6 text-muted-foreground">{r.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
