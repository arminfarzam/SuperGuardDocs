import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "SuperGuard — Self-hosted auth for .NET",
    template: "%s | SuperGuard",
  },
  description: siteConfig.description,
  keywords: [
    "SuperGuard",
    "authentication",
    "authorization",
    ".NET",
    "ASP.NET Core",
    "self-hosted",
    "JWT",
    "RBAC",
    "permissions",
    "Docker",
  ],
  authors: [{ name: "SuperGuard" }],
  creator: "SuperGuard",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "SuperGuard — Self-hosted auth for .NET",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "SuperGuard" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SuperGuard — Self-hosted auth for .NET",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Header />
          <div id="main-content" className="flex-1">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
