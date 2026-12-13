import Image from "next/image";
import { Check } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { ActionButtons, CtaBand, PageHero } from "@/components/sections";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow, SectionHeading } from "@/components/ui/typography";
import { getContent } from "@/content";
import { getIcon } from "@/lib/icons";
import { pageMetadata } from "@/lib/seo";

const { about, layout } = getContent();

export const metadata = pageMetadata({
  title: about.meta.title,
  description: about.meta.description,
  path: "/about",
});

export default function AboutPage() {
  const { profile, approach, communication, values } = about;
  return (
    <>
      <PageHero
        {...about.hero}
        image="/images/apothecary-shelf.jpg"
        imageAlt="Rows of glass apothecary bottles on wooden shelves"
        current={layout.routeLabels.about}
      />

      {/* Practitioner profile */}
      <Section tone="ivory" spacing="lg">
        <Container size="wide" className="grid items-start gap-14 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <div className="rounded-b-card shadow-lift relative aspect-[4/5] overflow-hidden rounded-t-[14rem]">
              <Image
                src="/images/apothecary-jars.jpg"
                alt={profile.imageAlt}
                fill
                sizes="(min-width: 1024px) 32rem, 92vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="from-forest-900/80 via-forest-900/10 absolute inset-0 bg-linear-to-t to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="font-serif text-3xl font-semibold">{profile.name}</p>
                <p className="text-gold-300 mt-1 text-sm font-semibold tracking-wide">
                  {profile.credentials}
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="flex flex-col gap-6 lg:col-span-7">
            <Eyebrow>{profile.eyebrow}</Eyebrow>
            <h2 className="text-h2">{profile.name}</h2>
            <p className="text-gold-700 -mt-3 text-lg font-semibold">{profile.credentials}</p>
            {profile.intro.map((p) => (
              <p key={p} className="text-ink-500 text-lg leading-relaxed">
                {p}
              </p>
            ))}
            <dl className="grid gap-4 sm:grid-cols-3">
              {profile.facts.map((f) => {
                const Icon = getIcon(f.icon);
                return (
                  <div
                    key={f.label}
                    className="rounded-card border-sage-200 shadow-soft flex flex-col gap-2 border bg-white p-5"
                  >
                    <Icon aria-hidden className="text-forest-600 size-6" />
                    <dt className="text-ink-500 text-xs font-semibold tracking-wider uppercase">
                      {f.label}
                    </dt>
                    <dd className="text-forest-900 font-serif text-2xl font-semibold">{f.value}</dd>
                    <dd className="text-ink-500 text-sm">{f.note}</dd>
                  </div>
                );
              })}
            </dl>
            <ActionButtons showCall />
          </FadeIn>
        </Container>
      </Section>

      {/* Consultation approach */}
      <Section tone="sage" spacing="lg">
        <Container size="wide" className="flex flex-col gap-12">
          <SectionHeading eyebrow={approach.eyebrow} title={approach.title} align="center" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.items.map((a) => {
              const Icon = getIcon(a.icon);
              return (
                <StaggerItem
                  key={a.title}
                  className="rounded-card border-sage-200 shadow-soft flex flex-col gap-4 border bg-white p-7"
                >
                  <span className="bg-forest-700 text-gold-300 flex size-12 items-center justify-center rounded-2xl">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="text-h3">{a.title}</h3>
                  <p className="text-ink-500">{a.text}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </Section>

      {/* Communication and follow-up */}
      <Section tone="ivory" spacing="lg">
        <Container size="wide" className="grid items-center gap-14 lg:grid-cols-2">
          <FadeIn className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={communication.eyebrow}
              title={communication.title}
              description={communication.description}
            />
            <ol className="border-gold-300 relative flex flex-col gap-7 border-s ps-8">
              {communication.steps.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className="bg-forest-700 ring-ivory absolute -start-[2.85rem] top-0 flex size-9 items-center justify-center rounded-full font-serif text-lg font-semibold text-white ring-4">
                    {i + 1}
                  </span>
                  <h3 className="text-forest-900 font-serif text-xl font-semibold">{s.title}</h3>
                  <p className="text-ink-500 mt-1">{s.text}</p>
                </li>
              ))}
            </ol>
          </FadeIn>
          <FadeIn delay={0.1} className="grid grid-cols-2 gap-4">
            <div className="rounded-card shadow-soft relative col-span-2 aspect-[16/10] overflow-hidden">
              <Image
                src="/images/dropper-hands.jpg"
                alt="Hands using a glass dropper with small amber bottles"
                fill
                sizes="(min-width: 1024px) 36rem, 92vw"
                className="object-cover"
              />
            </div>
            <div className="rounded-card shadow-soft relative aspect-square overflow-hidden">
              <Image
                src="/images/herbs-tray.jpg"
                alt="Dried herbs in small white bowls on a wooden tray"
                fill
                sizes="18rem"
                className="object-cover"
              />
            </div>
            <div className="rounded-card shadow-soft relative aspect-square overflow-hidden">
              <Image
                src="/images/amber-herbs.jpg"
                alt="Amber glass bottles among dried herbs and flowers"
                fill
                sizes="18rem"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Values */}
      <Section tone="white" spacing="md">
        <Container size="wide" className="flex flex-col gap-10">
          <SectionHeading eyebrow={values.eyebrow} title={values.title} align="center" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.items.map((v) => (
              <div
                key={v.title}
                className="rounded-card bg-ivory ring-sage-200 flex gap-4 p-7 ring-1"
              >
                <Check aria-hidden className="text-gold-700 mt-1 size-5 shrink-0" />
                <div>
                  <h3 className="text-forest-900 font-serif text-xl font-semibold">{v.title}</h3>
                  <p className="text-ink-500 mt-1">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
