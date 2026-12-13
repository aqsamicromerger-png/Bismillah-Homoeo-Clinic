import type { Metadata, Viewport } from "next";
import { defaultLocale, getDirection } from "@/config/i18n";
import { siteConfig } from "@/config/site";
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
      <body>{children}</body>
    </html>
  );
}
