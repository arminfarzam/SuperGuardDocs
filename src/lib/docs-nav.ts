export type NavItem = {
  title: string;
  href: string;
  description?: string;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const docsNav: NavSection[] = [
  {
    title: "Introduction",
    items: [
      { title: "Overview", href: "/docs/", description: "What SuperGuard is and where to start." },
      { title: "Getting Started", href: "/docs/getting-started/", description: "Run SuperGuard and make your first request." },
    ],
  },
  {
    title: "Core Concepts",
    items: [
      { title: "Architecture", href: "/docs/concepts/architecture/", description: "Components and how SuperGuard fits your app." },
      { title: "Application Modes", href: "/docs/concepts/modes/", description: "Standalone, Company, and Tenant behavior." },
      { title: "Management vs Business", href: "/docs/concepts/management-vs-business/", description: "The two access scopes used by SuperGuard." },
      { title: "SuperGuard vs Keycloak", href: "/docs/concepts/superguard-vs-keycloak/", description: "A practical comparison and fit guide." },
    ],
  },
  {
    title: "Configuration & Deployment",
    items: [
      { title: "Configuration", href: "/docs/configuration/", description: "All configuration keys and environment variables." },
      { title: "Localization", href: "/docs/configuration/localization/", description: "Localized API error responses and Accept-Language behavior." },
      { title: "Docker & Deployment", href: "/docs/deployment/", description: "Run, persist keys, update, and operate safely." },
      { title: "Database & Migrations", href: "/docs/deployment/database-migrations/", description: "Database setup and migration behavior." },
    ],
  },
  {
    title: "Security",
    items: [
      { title: "Authentication", href: "/docs/authentication/", description: "Login, OTP, tokens, sessions, and recovery." },
      { title: "Admin Password Recovery", href: "/docs/security/admin-password-recovery/", description: "SuperAdmin CLI recovery and SuperAdmin-issued temporary passwords for the admin panel." },
      { title: "Authorization", href: "/docs/authorization/", description: "Roles, permissions, actions, and live checks." },
      { title: "Users & Access", href: "/docs/users-and-access/", description: "Users, memberships, and mode differences." },
      { title: "Rate Limiting", href: "/docs/security/rate-limiting/", description: "How endpoint rate limits work." },
    ],
  },
  {
    title: "Integration",
    items: [
      { title: "NuGet Client", href: "/docs/nuget-client/", description: "Integrate ASP.NET Core with SuperGuard.AspNetCore." },
      { title: "AI Skill for Agents", href: "/docs/ai-skill/", description: "Compact skill file to give coding agents SuperGuard context." },
      { title: "API Reference", href: "/docs/api-reference/", description: "HTTP endpoints, auth rules, and examples." },
    ],
  },
  {
    title: "Operations",
    items: [
      { title: "Admin Panel", href: "/docs/admin-panel/", description: "What the management UI does and how it changes by mode." },
      { title: "Troubleshooting", href: "/docs/troubleshooting/", description: "Common problems and how to diagnose them." },
      { title: "FAQ", href: "/docs/faq/", description: "Short answers to common questions." },
    ],
  },
];

export function flattenDocsNav() {
  return docsNav.flatMap((section) =>
    section.items.map((item) => ({ ...item, section: section.title }))
  );
}

export function findNavItem(href: string) {
  const flat = flattenDocsNav();
  return flat.find((i) => i.href === href) ?? null;
}

export function getPrevNext(href: string) {
  const flat = flattenDocsNav();
  const index = flat.findIndex((i) => i.href === href);
  return {
    prev: index > 0 ? flat[index - 1] : null,
    next: index >= 0 && index < flat.length - 1 ? flat[index + 1] : null,
  };
}
