import Image from "next/image";
import Link from "next/link";
import { publicPath } from "@/lib/paths";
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
              <Image src={publicPath("/superguard-logo.png")} alt="SuperGuard logo" width={36} height={36} className="h-9 w-9 rounded-lg object-contain" />
              <span className="text-lg font-semibold tracking-tight">SuperGuard</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              A self-hosted authentication and authorization server for .NET applications.
              Deploy your own instance, keep control of your data, and integrate with ASP.NET Core.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              Built for .NET. Not a shared service.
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

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} SuperGuard.</p>
        </div>
      </div>
    </footer>
  );
}
