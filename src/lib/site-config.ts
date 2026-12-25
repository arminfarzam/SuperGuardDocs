import { publicPath } from "@/lib/paths";

/**
 * =========================================================
 * SITE CONFIG — EDIT LINKS / BRAND TEXT HERE
 * =========================================================
 * Central place for site-wide metadata and external links.
 * - Set NEXT_PUBLIC_SITE_URL in the environment for real
 *   canonical/OG/sitemap URLs (e.g. https://your.pages.dev).
 * - NuGet link points to the public package resource.
 * =========================================================
 */
export const siteConfig = {
  name: "SuperGuard",
  title: "SuperGuard",
  description:
    "SuperGuard is a self-hosted authentication and authorization server for .NET applications. Deploy your own instance, manage users, roles, and permissions, and integrate with ASP.NET Core.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://superguard.pages.dev",
  ogImage: publicPath("/og-image.svg"),
  links: {
    nuget: "https://www.nuget.org/packages/SuperGuard.AspNetCore",
  },
  // Shown in header/footer.
  nav: {
    main: [
      { label: "Home", href: "/" },
      { label: "Documentation", href: "/docs/" },
      { label: "Quick Start", href: "/docs/getting-started/" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
