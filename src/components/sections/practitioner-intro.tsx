import Image from "next/image";
import { ArrowRight, Quote } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/typography";
import { routes } from "@/config/navigation";
import { getContent } from "@/content";

export function PractitionerIntro() {
  const { home } = getContent();
  const p = home.practitioner;
  return (
    <Section tone="ivory" spacing="lg">
      <Container size="wide" className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <FadeIn className="relative order-2 lg:order-1">
          <div className="rounded-card shadow-lift relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/clinic-bottles.jpg"
              alt={p.imageAlt}
              fill
              sizes="(min-width: 1024px) 40rem, 92vw"
              className="object-cover"
            />
          </div>
          {/* Name card (no portrait is used until a real photo is provided) */}
          <div className="rounded-card border-sage-200 shadow-lift absolute inset-x-6 -bottom-8 border bg-white/95 p-6 backdrop-blur sm:inset-x-auto sm:-end-8 sm:w-80">
            <div className="flex items-center gap-4">
              <span className="bg-sage-100 ring-gold-300 flex size-14 shrink-0 items-center justify-center rounded-full ring-1">
                <LogoMark className="size-8" />
              </span>
              <div>
                <p className="text-forest-900 font-serif text-xl leading-tight font-semibold">
                  {p.title}
                </p>
                <p className="text-gold-700 text-sm font-medium">{p.credentials}</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="order-1 flex flex-col gap-6 lg:order-2">
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <h2 className="text-h2 text-balance">{p.title}</h2>
          <p className="text-gold-700 -mt-2 font-semibold tracking-wide">{p.credentials}</p>
          {p.text.map((t) => (
            <p key={t} className="text-ink-500 text-lg leading-relaxed">
              {t}
            </p>
          ))}
          <figure className="rounded-card border-gold-500 bg-sage-50 relative border-s-4 p-6">
            <Quote aria-hidden className="text-sage-300 absolute end-5 top-5 size-8" />
            <blockquote className="text-forest-800 pe-10 font-serif text-xl leading-snug italic">
              {p.quote}
            </blockquote>
            <figcaption className="text-ink-500 mt-3 text-sm">{p.quoteNote}</figcaption>
          </figure>
          <div>
            <ButtonLink href={routes.about} variant="outline">
              {p.cta} <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
