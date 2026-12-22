import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type LinkItem = { title: string; href: string } | null;

export function DocsPager({ prev, next }: { prev: LinkItem; next: LinkItem }) {
  if (!prev && !next) return null;
  return (
    <div className="mt-14 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className="group rounded-xl border border-border p-4 hover:border-primary/25 hover:bg-surface-muted/40">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground"><ArrowLeft className="h-3.5 w-3.5" /> Previous</span>
          <p className="mt-1 text-sm font-semibold text-foreground group-hover:text-primary">{prev.title}</p>
        </Link>
      ) : <div />}
      {next ? (
        <Link href={next.href} className="group rounded-xl border border-border p-4 text-left hover:border-primary/25 hover:bg-surface-muted/40 sm:text-right">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground sm:justify-end">Next <ArrowRight className="h-3.5 w-3.5" /></span>
          <p className="mt-1 text-sm font-semibold text-foreground group-hover:text-primary">{next.title}</p>
        </Link>
      ) : <div />}
    </div>
  );
}
