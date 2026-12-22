import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground">Page not found</h1>
      <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">
        The page you are looking for does not exist or may have moved.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="inline-flex items-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Go home</Link>
        <Link href="/docs/" className="inline-flex items-center rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted">Open docs</Link>
      </div>
    </main>
  );
}
