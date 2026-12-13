import Image from "next/image";
import { Check, ClipboardCheck, TriangleAlert } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { ActionButtons, CtaBand, EducationSection, PageHero } from "@/components/sections";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/typography";
import { getContent } from "@/content";
import { getIcon } from "@/lib/icons";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const { services, layout, common } = getContent();

export const metadata = pageMetadata({
  title: services.meta.title,
  description: services.meta.description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        {...services.hero}
        image="/images/amber-bottle.jpg"
        imageAlt="An amber glass dropper bottle used for liquid remedies"
        current={layout.routeLabels.services}
      >
        <ActionButtons size="md" className="pt-2" />
      </PageHero>

      {/* Quick index */}
      <Section tone="ivory" spacing="sm">
        <Container size="wide" className="flex flex-col gap-8">
          <SectionHeading
            eyebrow={services.intro.eyebrow}
            title={services.intro.title}
            description={services.intro.description}
            align="center"
          />
          <nav aria-label="Services on this page" className="flex flex-wrap justify-center gap-2">
            {services.items.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-pill border-sage-200 text-forest-800 hover:border-forest-600 hover:bg-sage-50 border bg-white px-4 py-2 text-sm font-medium transition-colors"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </Container>
      </Section>

      {/* Detailed services, alternating layout */}
      <Section tone="ivory" spacing="sm" className="pb-20 sm:pb-28">
        <Container size="wide" className="flex flex-col gap-20 sm:gap-28">
          {services.items.map((s, i) => {
            const Icon = getIcon(s.icon);
            const flip = i % 2 === 1;
            return (
              <article
                key={s.id}
                id={s.id}
                className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <FadeIn className={cn("relative", flip && "lg:order-2")}>
                  <div className="rounded-card shadow-lift relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 38rem, 92vw"
                      className={cn(
                        "object-cover",
                        "focus" in s && s.focus === "top" && "object-[center_20%]",
                      )}
                    />
                  </div>
                  <span
                    aria-hidden
                    className={cn(
                      "bg-forest-700 text-gold-300 shadow-lift ring-ivory absolute -bottom-5 flex size-16 items-center justify-center rounded-2xl ring-4",
                      flip ? "end-6" : "start-6",
                    )}
                  >
                    <Icon className="size-7" />
                  </span>
                </FadeIn>
                <FadeIn delay={0.1} className="flex flex-col gap-5">
                  <p className="text-gold-700 font-serif text-lg font-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="text-h2">{s.title}</h2>
                  <p className="text-forest-700 text-lg font-medium">{s.summary}</p>
                  <p className="text-ink-500 leading-relaxed">{s.text}</p>
                  <ul className="flex flex-wrap gap-2">
                    {s.points.map((pt) => (
                      <li
                        key={pt}
                        className="rounded-pill bg-sage-100 text-forest-800 flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium"
                      >
                        <Check aria-hidden className="size-4" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              </article>
            );
          })}
        </Container>
      </Section>

      {/* What to prepare */}
      <Section tone="sage" spacing="md">
        <Container size="wide" className="grid items-center gap-10 lg:grid-cols-12">
          <div className="rounded-card shadow-soft relative hidden aspect-square overflow-hidden lg:col-span-4 lg:block">
            <Image
              src="/images/dropper-chamomile.jpg"
              alt="An amber dropper bottle among dried chamomile flowers"
              fill
              sizes="24rem"
              className="object-cover"
            />
          </div>
          <FadeIn className="flex flex-col gap-6 lg:col-span-8">
            <SectionHeading eyebrow={services.prepare.eyebrow} title={services.prepare.title} />
            <ul className="grid gap-4 sm:grid-cols-2">
              {services.prepare.items.map((item) => (
                <li
                  key={item}
                  className="shadow-soft ring-sage-200 flex gap-3 rounded-2xl bg-white p-5 ring-1"
                >
                  <ClipboardCheck aria-hidden className="text-forest-600 mt-0.5 size-5 shrink-0" />
                  <span className="text-ink-700">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-ink-500 text-sm">{common.feesNote}</p>
          </FadeIn>
        </Container>
      </Section>

      <EducationSection id="understanding-homeopathy" />

      {/* Disclaimer */}
      <Section id="disclaimer" tone="ivory" spacing="sm" className="scroll-mt-24">
        <Container>
          <div className="rounded-card border-gold-300/70 bg-gold-100/50 flex flex-col gap-4 border p-7 sm:p-9">
            <h2 className="text-forest-900 flex items-center gap-3 font-serif text-2xl font-semibold">
              <TriangleAlert aria-hidden className="text-gold-700 size-6" />
              {services.disclaimer.title}
            </h2>
            {services.disclaimer.text.map((t) => (
              <p key={t} className="text-ink-700 leading-relaxed">
                {t}
              </p>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
