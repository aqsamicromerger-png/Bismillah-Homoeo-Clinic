import Image from "next/image";
import { Clock, Globe, Lock, Phone } from "lucide-react";
import { AppointmentForm } from "@/components/features/appointment-form";
import { FadeIn } from "@/components/motion";
import { FaqSection, PageHero } from "@/components/sections";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/typography";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { callLink, defaultWhatsappMessage, whatsappLink } from "@/lib/whatsapp";

const { contact, layout, common } = getContent();

export const metadata = pageMetadata({
  title: contact.meta.title,
  description: contact.meta.description,
  path: "/contact",
});

export default function ContactPage() {
  const { cards, form, next, privacy } = contact;
  const { contact: c, consultation } = siteConfig;

  return (
    <>
      <PageHero
        {...contact.hero}
        image="/images/droppers-trio.jpg"
        imageAlt="Glass droppers held above three amber bottles"
        current={layout.routeLabels.contact}
      />

      {/* Contact options */}
      <Section tone="ivory" spacing="sm" className="pt-14">
        <Container size="wide">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-card border-sage-200 shadow-soft flex flex-col gap-3 border bg-white p-6">
              <span className="bg-whatsapp-dark flex size-12 items-center justify-center rounded-2xl text-white">
                <WhatsAppIcon className="size-6" />
              </span>
              <h2 className="text-forest-900 font-serif text-2xl font-semibold">
                {cards.whatsapp.title}
              </h2>
              <p className="text-ink-500 text-sm">{cards.whatsapp.text}</p>
              <p className="text-forest-900 font-semibold">{c.whatsappDisplay}</p>
              <ButtonLink
                href={whatsappLink(defaultWhatsappMessage)}
                variant="whatsapp"
                size="sm"
                external
                className="mt-auto self-start"
              >
                <WhatsAppIcon /> {common.chatOnWhatsapp}
              </ButtonLink>
            </div>
            <div className="rounded-card border-sage-200 shadow-soft flex flex-col gap-3 border bg-white p-6">
              <span className="bg-forest-700 flex size-12 items-center justify-center rounded-2xl text-white">
                <Phone aria-hidden className="size-6" />
              </span>
              <h2 className="text-forest-900 font-serif text-2xl font-semibold">
                {cards.call.title}
              </h2>
              <p className="text-ink-500 text-sm">{cards.call.text}</p>
              <p className="text-forest-900 font-semibold">{c.phoneDisplay}</p>
              <ButtonLink href={callLink} size="sm" className="mt-auto self-start">
                <Phone /> {common.callNow}
              </ButtonLink>
            </div>
            <div className="rounded-card border-sage-200 shadow-soft flex flex-col gap-3 border bg-white p-6">
              <span className="bg-gold-100 text-gold-700 ring-gold-300 flex size-12 items-center justify-center rounded-2xl ring-1">
                <Clock aria-hidden className="size-6" />
              </span>
              <h2 className="text-forest-900 font-serif text-2xl font-semibold">
                {cards.hours.title}
              </h2>
              <p className="text-forest-900 text-lg font-semibold">{consultation.hours}</p>
              <p className="text-ink-500 text-sm">{cards.hours.text}</p>
            </div>
            <div className="rounded-card border-sage-200 shadow-soft flex flex-col gap-3 border bg-white p-6">
              <span className="bg-sage-100 text-forest-700 ring-sage-200 flex size-12 items-center justify-center rounded-2xl ring-1">
                <Globe aria-hidden className="size-6" />
              </span>
              <h2 className="text-forest-900 font-serif text-2xl font-semibold">
                {cards.online.title}
              </h2>
              <p className="text-ink-500 text-sm">{cards.online.text}</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Booking form */}
      <Section id="book" tone="ivory" spacing="md" className="scroll-mt-24">
        <Container size="wide" className="grid gap-10 lg:grid-cols-12">
          <FadeIn className="border-sage-200 shadow-lift rounded-[2rem] border bg-white p-6 sm:p-10 lg:col-span-8">
            <Eyebrow>{form.eyebrow}</Eyebrow>
            <h2 className="text-h2 mt-4">{form.title}</h2>
            <p className="text-ink-500 mt-3 mb-8">{form.description}</p>
            <AppointmentForm />
          </FadeIn>

          <aside className="flex flex-col gap-6 lg:col-span-4">
            <FadeIn delay={0.1} className="rounded-card bg-forest-800 text-sage-100 p-7">
              <h2 className="font-serif text-2xl font-semibold text-white">{next.title}</h2>
              <ol className="mt-5 flex flex-col gap-4">
                {next.steps.map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="bg-gold-500/20 text-gold-300 flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                      {i + 1}
                    </span>
                    <span className="text-sage-200">{s}</span>
                  </li>
                ))}
              </ol>
            </FadeIn>
            <FadeIn
              delay={0.15}
              id="privacy"
              className="rounded-card border-sage-200 bg-sage-50 scroll-mt-28 border p-7"
            >
              <h2 className="text-forest-900 flex items-center gap-2 font-serif text-2xl font-semibold">
                <Lock aria-hidden className="text-forest-600 size-5" />
                {privacy.title}
              </h2>
              <p className="text-ink-700 mt-3 text-sm leading-relaxed">{privacy.text}</p>
            </FadeIn>
            <div className="rounded-card relative hidden aspect-[4/3] overflow-hidden lg:block">
              <Image
                src="/images/mortar-flowers.jpg"
                alt="A marble mortar and pestle with fresh herbs and flowers"
                fill
                sizes="24rem"
                className="object-cover"
              />
            </div>
          </aside>
        </Container>
      </Section>

      <FaqSection id="faq" limit={5} />
    </>
  );
}
