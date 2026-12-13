import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { ButtonLink, Container, LogoMark, OrnamentDivider, Section } from "@/components/ui";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { mainNav, routes } from "@/config/navigation";
import { getContent } from "@/content";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  const { layout, common } = getContent();
  const t = layout.notFound;
  return (
    <Section spacing="lg" tone="sage">
      <Container size="narrow" className="flex flex-col items-center text-center">
        <LogoMark className="size-16" />
        <p className="text-gold-700 mt-8 text-xs font-semibold tracking-[0.22em] uppercase">
          404 · {t.eyebrow}
        </p>
        <h1 className="text-h1 mt-4 text-balance">{t.title}</h1>
        <p className="text-ink-500 mt-5 max-w-xl text-lg text-pretty">{t.description}</p>
        <OrnamentDivider className="mt-8" />
        <ul className="mt-8 grid w-full max-w-lg gap-3 sm:grid-cols-2">
          {mainNav.map((key) => (
            <li key={key}>
              <Link
                href={routes[key]}
                className="border-sage-200 text-forest-800 shadow-soft hover:border-forest-600 flex items-center justify-between rounded-2xl border bg-white px-5 py-4 font-semibold transition-colors"
              >
                {layout.routeLabels[key]}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">
            <Home /> {t.home}
          </ButtonLink>
          <ButtonLink href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" external>
            <WhatsAppIcon /> {common.chatOnWhatsapp}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
