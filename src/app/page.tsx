import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  CheckCircle2,
  Code2,
  Container,
  FileKey2,
  KeyRound,
  Lock,
  Package,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  Users,
  Workflow,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs font-semibold tracking-wide text-primary">
      {children}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-sm font-semibold tracking-wide text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">{description}</p>
    </div>
  );
}

const capabilityGroups = [
  {
    icon: KeyRound,
    title: "Authentication",
    text: "Credential and OTP login flows, refresh tokens, per-device sessions, password and verification flows, and RS256 JWTs with JWKS.",
  },
  {
    icon: ShieldCheck,
    title: "Authorization",
    text: "Permission and action checks based on roles, evaluated by SuperGuard. Integrates with ASP.NET Core policy-based authorization.",
  },
  {
    icon: Users,
    title: "Users, roles, and permissions",
    text: "Manage Management and Business users, roles, and permissions through the admin panel and protected APIs.",
  },
  {
    icon: Boxes,
    title: "Mode-aware model",
    text: "Run in Standalone, MultiTenant, or MultiCompany mode. The same product adapts to different business structures.",
  },
  {
    icon: Container,
    title: "Docker-ready deployment",
    text: "Run your own instance with Docker and environment-based configuration. Keep signing keys persistent across restarts.",
  },
  {
    icon: Code2,
    title: ".NET client integration",
    text: "Use SuperGuard.AspNetCore to validate JWTs, enforce live authorization, and call SuperGuard APIs with typed methods.",
  },
];

const modes = [
  {
    name: "Standalone",
    description:
      "For a single application without company or tenant separation. Users and roles are managed in one scope.",
    points: ["No company/tenant context", "Simple setup", "Good default for one app"],
  },
  {
    name: "MultiTenant",
    description:
      "For business applications that organize users by tenant. Tenant context is part of authentication and management flows.",
    points: ["Tenant-aware users and roles", "Tenant-scoped access", "Tenant-scoped administration"],
  },
  {
    name: "MultiCompany",
    description:
      "For business applications that organize users by company. Company context is part of authentication and management flows.",
    points: ["Company-aware users and roles", "Company selection flow when needed", "Company-scoped administration"],
  },
];

const quickStartSteps = [
  { title: "Run SuperGuard", text: "Start your own SuperGuard instance with Docker and configure environment variables." },
  { title: "Create access rules", text: "Set up Management access for operators and Business roles/permissions for your app." },
  { title: "Integrate your app", text: "Install SuperGuard.AspNetCore and protect endpoints with standard ASP.NET Core authorization." },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,color-mix(in_srgb,var(--primary)_18%,transparent),transparent)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,transparent,transparent,transparent,var(--background))]" aria-hidden="true" />
        <div className="container-page relative py-20 sm:py-24 lg:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
            <div>
              <Badge>Self-hosted auth for .NET</Badge>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Authentication and authorization,{" "}
                <span className="text-primary">under your control.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                SuperGuard is a self-hosted authentication and authorization server for .NET applications.
                Deploy your own instance, manage users, roles, and permissions, and connect your ASP.NET Core app
                with a ready-to-use integration package.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/docs/getting-started/"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-92"
                >
                  Read the docs <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.links.nuget}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <Package className="h-4 w-4" aria-hidden="true" /> View on NuGet
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />Not a SaaS</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />One instance per project</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />Built for ASP.NET Core</span>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl border border-border bg-surface p-2 shadow-[var(--shadow)]">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-danger/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
                  <span className="ml-3 font-mono text-xs text-muted-foreground">Program.cs</span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[0.82rem] leading-7 text-foreground">
                  <code>{`builder.Services.AddSuperGuard(builder.Configuration);

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/orders", () => Results.Ok())
   .RequireAuthorization("orders.read");

// SuperGuard checks the permission live.
// JWT role claims are not the source of truth.`}</code>
                </pre>
              </div>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Real integration style from the SuperGuard.AspNetCore package.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem / fit */}
      <section className="border-b border-border py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <SectionHeading
              eyebrow="The problem"
              title="Identity logic should not be rebuilt for every .NET app"
              description="Many business applications need the same foundations: sign-in, tokens, roles, permissions, sessions, and an admin surface to manage access. SuperGuard gives you those pieces as a product you run yourself, so your team can focus on the business application."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Lock, title: "Own your deployment", text: "Run SuperGuard in your own environment. Your data and configuration stay under your control." },
                { icon: Workflow, title: "Consistent access model", text: "Define permissions and actions once, then enforce them in your ASP.NET Core app." },
                { icon: Server, title: "Central for your app", text: "One SuperGuard instance serves one business project, with clear Management and Business access." },
                { icon: Terminal, title: "Practical for developers", text: "HTTP API, Docker setup, and a .NET package designed for real integration work." },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-surface p-5">
                  <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-border bg-surface-muted/30 py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="A clear place for identity and access"
            description="SuperGuard sits next to your business application. It handles authentication and authorization concerns, while your app keeps its own business logic."
            align="center"
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Users className="h-5 w-5" /></div>
              <h3 className="mt-4 font-semibold text-foreground">Your users</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">People sign in through your application. SuperGuard validates identity and issues tokens.</p>
            </div>
            <div className="hidden items-center justify-center text-muted-foreground lg:flex"><ArrowRight className="h-5 w-5" /></div>
            <div className="rounded-xl border border-primary/25 bg-surface p-6 ring-1 ring-primary/10">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Shield className="h-5 w-5" /></div>
              <h3 className="mt-4 font-semibold text-foreground">SuperGuard</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">Manages users, roles, permissions, sessions, and tokens. Exposes admin UI and APIs for your project.</p>
            </div>
            <div className="hidden items-center justify-center text-muted-foreground lg:flex"><ArrowRight className="h-5 w-5" /></div>
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Code2 className="h-5 w-5" /></div>
              <h3 className="mt-4 font-semibold text-foreground">Your .NET app</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">Uses SuperGuard.AspNetCore to validate JWTs and enforce live permission checks with normal ASP.NET Core authorization.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-b border-border py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Key capabilities"
            title="The essentials for secure application access"
            description="SuperGuard focuses on the authentication and authorization features a .NET business application usually needs, without turning into a separate platform you have to reshape your app around."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {capabilityGroups.map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/25">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management vs Business */}
      <section className="border-b border-border bg-surface-muted/30 py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Clear terminology"
                title="Management and Business access, clearly separated"
                description="SuperGuard uses two scope names to keep responsibilities clear. Management is for operating the SuperGuard instance. Business is for access inside your connected application."
              />
              <div className="mt-8 rounded-xl border border-border bg-surface p-5">
                <p className="text-sm leading-7 text-muted-foreground">
                  <span className="font-semibold text-foreground">Important:</span> Management and Business describe how users, roles, and permissions are used. They do not automatically mean separate identity stores. The exact behavior depends on the selected application mode and the source implementation — the docs explain those details per mode.
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              <div className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Shield className="h-5 w-5" /></div>
                  <h3 className="text-lg font-semibold text-foreground">Management</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-muted-foreground">
                  <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><strong className="text-foreground">Management users</strong> access the SuperGuard admin panel.</span></li>
                  <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><strong className="text-foreground">Management roles</strong> group permissions for operating SuperGuard.</span></li>
                  <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><strong className="text-foreground">Management permissions</strong> control actions in the management experience.</span></li>
                </ul>
              </div>
              <div className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><FileKey2 className="h-5 w-5" /></div>
                  <h3 className="text-lg font-semibold text-foreground">Business</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-muted-foreground">
                  <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><strong className="text-foreground">Business users</strong> use your connected application.</span></li>
                  <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><strong className="text-foreground">Business roles</strong> group permissions for your application.</span></li>
                  <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><strong className="text-foreground">Business permissions</strong> describe what a user can do in your application.</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modes */}
      <section className="border-b border-border py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Application modes"
            title="One product, three deployment modes"
            description="SuperGuard supports Standalone, MultiTenant, and MultiCompany modes. The selected mode affects terminology, available routes, request shapes, and user/role behavior. The documentation explains each mode separately where it matters."
            align="center"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {modes.map((mode) => (
              <div key={mode.name} className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold text-foreground">{mode.name}</h3>
                  <span className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground">Mode</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{mode.description}</p>
                <ul className="mt-5 space-y-2">
                  {mode.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-7 text-muted-foreground">
            Mode-specific behavior is documented with clear labels and examples, so you only follow the instructions that apply to your setup.
          </p>
        </div>
      </section>

      {/* Docker + .NET */}
      <section className="border-b border-border bg-surface-muted/30 py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><Container className="h-5 w-5" /></div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">Deploy with Docker</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Run SuperGuard as your own service. Configure it with environment variables, connect it to SQL Server,
                persist signing keys, and apply database migrations automatically at startup.
              </p>
              <pre className="mt-6 overflow-x-auto rounded-xl border border-border bg-code-background p-4 font-mono text-[0.8rem] leading-7 text-foreground"><code>{`# Run your own SuperGuard instance
docker compose up --build --wait

# Manage signing keys (maintenance CLI)
docker compose run --rm super-guard keys list`}</code></pre>
              <Link href="/docs/deployment/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent">
                Deployment guide <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><Package className="h-5 w-5" /></div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">Integrate with ASP.NET Core</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                The <span className="font-mono text-foreground">SuperGuard.AspNetCore</span> package validates JWTs locally through JWKS,
                performs live SuperGuard authorization checks, and gives you a typed client for SuperGuard APIs.
              </p>
              <pre className="mt-6 overflow-x-auto rounded-xl border border-border bg-code-background p-4 font-mono text-[0.8rem] leading-7 text-foreground"><code>{`dotnet add package SuperGuard.AspNetCore

// appsettings.json
"SuperGuard": {
  "BaseUrl": "https://your-superguard-host",
  "Issuer": "SuperGuard",
  "Audience": "SuperGuard.Api",
  "ApiKey": "<your-api-key>"
}`}</code></pre>
              <Link href="/docs/nuget-client/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent">
                NuGet integration guide <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison teaser */}
      <section className="border-b border-border py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <SectionHeading
              eyebrow="Choosing the right tool"
              title="Built for .NET teams that want a focused solution"
              description="SuperGuard and Keycloak both solve identity and access problems, but they are designed for different needs. SuperGuard is a good fit when you want a lightweight, .NET-native auth/authz server for your own business application."
            />
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-base font-semibold text-foreground">Where SuperGuard fits well</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "ASP.NET Core integration with familiar authorization patterns.",
                  "One self-hosted instance per business project, with Docker-based setup.",
                  "Focused access model: users, roles, permissions, actions, sessions, and tokens.",
                  "Live permission checks by SuperGuard, with fail-closed behavior on outages.",
                  "Mode-aware design for Standalone, MultiTenant, and MultiCompany applications.",
                ].map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                Need a full IAM platform with broad SSO/federation features across many heterogeneous systems? A platform like Keycloak may be a better fit. Choose based on your requirements and constraints.
              </p>
              <Link href="/docs/concepts/superguard-vs-keycloak/" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent">
                Read the full comparison <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick start */}
      <section className="border-b border-border bg-surface-muted/30 py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Quick start"
            title="From deploy to protected endpoint"
            description="The basic path is simple: run SuperGuard, configure it for your mode, then connect your ASP.NET Core application."
            align="center"
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
            {quickStartSteps.map((step, i) => (
              <div key={step.title} className="rounded-xl border border-border bg-surface p-6">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{i + 1}</div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/docs/getting-started/" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-92">
              Start with Getting Started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Docs links */}
      <section className="border-b border-border py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Documentation"
            title="Everything you need to integrate with confidence"
            description="The docs cover concepts, configuration, authentication, authorization, API reference, the NuGet client, deployment, and troubleshooting — with mode-specific guidance where behavior differs."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/docs/concepts/", title: "Core concepts", text: "Modes, Management vs Business, and how SuperGuard fits your app.", icon: BookOpen },
              { href: "/docs/configuration/", title: "Configuration", text: "Environment variables, signing keys, callbacks, and rate limits.", icon: Server },
              { href: "/docs/authentication/", title: "Authentication", text: "Login, OTP, tokens, sessions, and password flows.", icon: KeyRound },
              { href: "/docs/authorization/", title: "Authorization", text: "Roles, permissions, actions, and live policy checks.", icon: ShieldCheck },
              { href: "/docs/api-reference/", title: "API reference", text: "Endpoints, request/response shapes, and error behavior.", icon: Terminal },
              { href: "/docs/nuget-client/", title: "NuGet client", text: "AddSuperGuard, JWT validation, and typed API methods.", icon: Package },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/25 hover:bg-surface-muted/40">
                <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="rounded-2xl border border-primary/20 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--primary)_10%,var(--surface)),var(--surface))] px-8 py-12 text-center sm:px-12">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Ready to secure your .NET app?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
              Deploy your own SuperGuard instance, connect your ASP.NET Core project, and manage access with a model built for real business applications.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/docs/getting-started/" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-92">
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={siteConfig.links.nuget} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted">
                <Package className="h-4 w-4" aria-hidden="true" /> View on NuGet
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
