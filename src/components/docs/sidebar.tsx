"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { docsNav } from "@/lib/docs-nav";
import { cn } from "@/lib/utils";

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const s of docsNav) initial[s.title] = true;
    return initial;
  });

  return (
    <nav aria-label="Documentation navigation" className="space-y-5">
      {docsNav.map((section) => {
        const isOpen = open[section.title] ?? true;
        return (
          <div key={section.title}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs font-semibold uppercase leading-5 tracking-[0.08em] text-muted-foreground hover:text-foreground"
              onClick={() => setOpen((p) => ({ ...p, [section.title]: !isOpen }))}
              aria-expanded={isOpen}
            >
              <span>{section.title}</span>
              <ChevronDown className={cn("h-3.5 w-3.5 shrink-0 transition-transform", !isOpen && "-rotate-90")} aria-hidden="true" />
            </button>
            {isOpen && (
              <ul className="mt-1 space-y-0.5">
                {section.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        className={cn(
                          "block rounded-md px-2 py-1.5 text-sm leading-6 transition-colors",
                          active
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                        aria-current={active ? "page" : undefined}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export function DocsSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-4 pb-8">
        <SidebarContent />
      </div>
    </aside>
  );
}

export function MobileDocsSidebar() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const [prevPath, setPrevPath] = React.useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (open) setOpen(false);
  }

  return (
    <div className="mb-4 lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
        aria-expanded={open}
        aria-controls="mobile-docs-nav"
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        {open ? "Close menu" : "Documentation menu"}
      </button>
      {open && (
        <div id="mobile-docs-nav" className="mt-3 rounded-xl border border-border bg-surface p-4">
          <SidebarContent onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
