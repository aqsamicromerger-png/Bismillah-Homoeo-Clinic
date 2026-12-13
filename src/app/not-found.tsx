import type { Metadata } from "next";
import { Home, MessageCircle } from "lucide-react";
import { ButtonLink, Container, LogoMark, OrnamentDivider, Section } from "@/components/ui";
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
    <Section spacing="lg">
      <Container size="narrow" className="flex flex-col items-center text-center">
        <LogoMark className="size-16" />
        <p className="text-gold-700 mt-8 text-xs font-semibold tracking-[0.22em] uppercase">
          404 · {t.eyebrow}
        </p>
        <h1 className="text-h1 mt-4 text-balance">{t.title}</h1>
        <p className="text-ink-500 mt-5 max-w-xl text-lg text-pretty">{t.description}</p>
        <OrnamentDivider className="mt-8" />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">
            <Home /> {t.home}
          </ButtonLink>
          <ButtonLink href={whatsappLink(defaultWhatsappMessage)} variant="outline" external>
            <MessageCircle /> {common.bookOnWhatsapp}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
