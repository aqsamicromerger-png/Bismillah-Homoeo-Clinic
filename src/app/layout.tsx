import type { Metadata, Viewport } from "next";
import { defaultLocale, getDirection } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { FloatingWhatsApp, SiteFooter, SiteHeader, SkipLink } from "@/components/layout";
import { cormorant, manrope } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Online Homeopathic Consultation`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "homeopathic consultation",
    "online homeopathy",
    "homeopathic doctor online",
    "Syed Aamir Hassan Sami",
    "Bismillah Homeopathic",
    "DHMS",
  ],
  authors: [{ name: siteConfig.name }],
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_PK",
  },
};

export const viewport: Viewport = {
  themeColor: "#1f4d3a",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = defaultLocale;
  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={cn(cormorant.variable, manrope.variable)}
    >
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
