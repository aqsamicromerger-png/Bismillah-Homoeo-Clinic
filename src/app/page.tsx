import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/typography";
import { ButtonLink } from "@/components/ui/button";
import {
  CtaBand,
  EducationSection,
  FaqSection,
  HomeHero,
  HowItWorks,
  PractitionerIntro,
  RemedyGallery,
  ServicesGrid,
  TrustStrip,
} from "@/components/sections";
import { routes } from "@/config/navigation";
import { getContent } from "@/content";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import { ArrowRight } from "lucide-react";

const { home } = getContent();

export const metadata = pageMetadata({
  title: home.meta.title,
  description: home.meta.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />
      <HomeHero />
      <TrustStrip />
      <PractitionerIntro />
      <RemedyGallery />
      <Section tone="ivory" spacing="lg">
        <Container size="wide" className="flex flex-col gap-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={home.services.eyebrow}
              title={home.services.title}
              description={home.services.description}
            />
            <ButtonLink href={routes.services} variant="outline">
              {home.services.cta} <ArrowRight />
            </ButtonLink>
          </div>
          <ServicesGrid />
        </Container>
      </Section>
      <HowItWorks />
      <EducationSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
