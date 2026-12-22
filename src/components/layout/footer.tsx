import Link from "next/link";
import { Shield } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const docLinks = [
  { label: "Getting Started", href: "/docs/getting-started/" },
  { label: "Configuration", href: "/docs/configuration/" },
  { label: "Authentication", href: "/docs/authentication/" },
  { label: "API Reference", href: "/docs/api-reference/" },
  { label: "NuGet Client", href: "/docs/nuget-client/" },
  { label: "Deployment", href: "/docs/deployment/" },
];

const projectLinks = [
  { label: "GitHub", href: siteConfig.links.github, external: true },
  { label: "NuGet", href: siteConfig.links.nuget, external: true },
  { label: "Troubleshooting", href: "/docs/troubleshooting/", external: false },
  { label: "FAQ", href: "/docs/faq/", external: false },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted/40">
      <div className="container-page py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 text-foreground no-underline">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold tracking-tight">SuperGuard</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              A self-hosted authentication and authorization server for .NET applications.
              Deploy your own instance, keep control of your data, and integrate with ASP.NET Core.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              Built for .NET. Not a SaaS. Not a shared service.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-foreground">Documentation</h2>
            <ul className="mt-4 space-y-2.5">
              {docLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-foreground">Project</h2>
            <ul className="mt-4 space-y-2.5">
              {projectLinks.map((l) => (
                <li key={l.href}>
                  {l.external ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SuperGuard. Documentation built for the SuperGuard project.</p>
          <p>
            <span className="text-muted-foreground">Palette &amp; theme tokens: </span>
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.72rem]">src/app/globals.css</code>
          </p>
        </div>
      </div>
    </footer>
  );
}
