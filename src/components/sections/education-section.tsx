import Image from "next/image";
import { ExternalLink, Info, ShieldCheck } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/typography";
import { getContent } from "@/content";
import { getIcon } from "@/lib/icons";

/** Balanced educational overview of homeopathy, with sources. */
export function EducationSection({ id }: { id?: string }) {
  const { education: e } = getContent();
  return (
    <Section id={id} tone="white" spacing="lg" className="scroll-mt-24">
      <Container size="wide" className="flex flex-col gap-14">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <SectionHeading eyebrow={e.eyebrow} title={e.title} description={e.description} />
          <FadeIn className="rounded-card relative hidden aspect-[16/9] overflow-hidden lg:block">
            <Image
              src="/images/mortar-pestle.jpg"
              alt=""
              fill
              sizes="40rem"
              className="object-cover"
            />
          </FadeIn>
        </div>

        <Stagger className="grid gap-6 md:grid-cols-3">
          {e.principles.map((p) => {
            const Icon = getIcon(p.icon);
            return (
              <StaggerItem
                key={p.title}
                className="rounded-card border-sage-200 bg-ivory flex flex-col gap-4 border p-7"
              >
                <span className="bg-sage-100 text-forest-700 ring-sage-200 flex size-12 items-center justify-center rounded-2xl ring-1">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="text-h3">{p.title}</h3>
                <p className="text-ink-500">{p.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>

        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn className="rounded-card bg-gold-100/70 ring-gold-300/60 flex flex-col gap-4 p-7 ring-1 sm:p-9">
            <p className="text-forest-900 flex items-center gap-3 font-serif text-2xl font-semibold">
              <Info aria-hidden className="text-gold-700 size-6" />
              {e.evidence.title}
            </p>
            <p className="text-ink-700 leading-relaxed">{e.evidence.text}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-sm">
              <span className="text-ink-700 font-semibold">{e.sourcesLabel}:</span>
              {e.sources.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest-700 hover:text-forest-600 inline-flex items-center gap-1 font-medium underline underline-offset-4"
                >
                  {s.label}
                  <ExternalLink aria-hidden className="size-3.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          </FadeIn>
          <FadeIn
            delay={0.1}
            className="rounded-card bg-sage-50 ring-sage-200 flex flex-col gap-4 p-7 ring-1 sm:p-9"
          >
            <p className="text-forest-900 flex items-center gap-3 font-serif text-2xl font-semibold">
              <ShieldCheck aria-hidden className="text-forest-600 size-6" />
              {e.safety.title}
            </p>
            <ul className="flex flex-col gap-3">
              {e.safety.points.map((pt) => (
                <li key={pt} className="text-ink-700 flex gap-3">
                  <span aria-hidden className="bg-gold-500 mt-2.5 size-1.5 shrink-0 rounded-full" />
                  {pt}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
