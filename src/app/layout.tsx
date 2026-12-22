import type { Metadata, Viewport } from "next";
// Global styles first, so component stylesheets imported later can override them.
import "@/styles/globals.css";
import { JetBrains_Mono, Manrope } from "next/font/google";
import ThemeRegistry from "@/theme/ThemeRegistry";
import SiteShell from "@/components/layout/SiteShell";
import { background, rootCss } from "@/theme/colors";
import { bootScript } from "@/lib/intro";
import { site } from "@/data/site";
import JsonLd from "@/components/seo/JsonLd";
import { siteUrl } from "@/lib/seo";
import { organization } from "@/lib/structured-data";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "SpotFlair — Worldwide software development startup", template: "%s — SpotFlair" },
  description: site.description,
  applicationName: site.name,
  // Lets Google show large pictures beside results.
  robots: { googleBot: "max-image-preview:large" },
};

export const viewport: Viewport = {
  themeColor: background,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: rootCss }} />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <JsonLd data={organization} />
        <ThemeRegistry>
          <SiteShell>{children}</SiteShell>
        </ThemeRegistry>
      </body>
    </html>
  );
}
