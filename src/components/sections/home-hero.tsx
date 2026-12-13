import Image from "next/image";
import { Award, Clock, GraduationCap, Wifi } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { ActionButtons } from "./action-buttons";

export function HomeHero() {
  const { home, common } = getContent();
  const { hero } = home;
  const { practitioner } = siteConfig;

  const badges = [
    {
      icon: GraduationCap,
      label: practitioner.qualification,
      note: "Qualification",
    },
    { icon: Award, label: `${practitioner.experienceYears}+ Years`, note: "of experience" },
    { icon: Wifi, label: "Online", note: "Consultation available" },
  ];

  return (
    <section className="bg-ivory relative overflow-hidden">
      {/* Soft decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-sage-100 absolute -end-24 -top-32 size-[34rem] rounded-full blur-3xl" />
        <div className="bg-gold-100/70 absolute -start-32 -bottom-40 size-[26rem] rounded-full blur-3xl" />
      </div>

      <Container
        size="wide"
        className="relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24"
      >
        <div className="flex flex-col gap-7 motion-safe:animate-[rise-in_0.7s_ease-out_both] lg:col-span-6">
          <div className="flex items-center gap-3">
            <LogoMark className="size-12" />
            <div className="leading-tight">
              <p className="text-forest-800 font-serif text-xl font-semibold">{siteConfig.name}</p>
              <p className="text-gold-700 text-xs font-semibold tracking-[0.2em] uppercase">
                {common.onlineOnly}
              </p>
            </div>
          </div>

          <h1 className="text-display text-balance">{hero.title}</h1>
          <p className="text-ink-500 max-w-xl text-lg leading-relaxed text-pretty sm:text-xl">
            {hero.description}
          </p>

          <div className="flex flex-col gap-1">
            <p className="text-forest-800 font-serif text-2xl font-semibold">{practitioner.name}</p>
            <p className="text-ink-500 text-sm font-medium">
              {practitioner.qualification} · {practitioner.experienceYears}+ Years of Experience
            </p>
          </div>

          <ul className="grid grid-cols-3 gap-2 sm:gap-3">
            {badges.map((b) => (
              <li
                key={b.label}
                className="border-sage-200 shadow-soft flex flex-col items-start gap-2 rounded-2xl border bg-white/80 px-3 py-3 sm:flex-row sm:items-center sm:gap-3 sm:px-4"
              >
                <span className="bg-sage-100 text-forest-700 flex size-9 shrink-0 items-center justify-center rounded-xl">
                  <b.icon aria-hidden className="size-[1.1rem]" />
                </span>
                <span className="leading-tight">
                  <span className="text-forest-900 block text-sm font-bold">{b.label}</span>
                  <span className="text-ink-500 block text-xs">{b.note}</span>
                </span>
              </li>
            ))}
          </ul>

          <ActionButtons />
        </div>

        <div className="relative motion-safe:animate-[rise-in_0.7s_ease-out_0.12s_both] lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            <div className="shadow-lift ring-sage-200 relative aspect-[4/5] overflow-hidden rounded-t-[16rem] rounded-b-[2rem] ring-1 sm:aspect-[5/6]">
              <Image
                src="/images/hero-remedies.jpg"
                alt={hero.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 36rem, 92vw"
                className="object-cover object-[60%_center]"
              />
              <div
                aria-hidden
                className="from-forest-900/30 absolute inset-0 bg-linear-to-t via-transparent to-transparent"
              />
            </div>
            <div
              aria-hidden
              className="border-gold-300/70 absolute -inset-3 -z-10 rounded-t-[17rem] rounded-b-[2.5rem] border"
            />

            {/* Secondary photo */}
            <div className="shadow-lift absolute -start-6 bottom-10 hidden w-40 overflow-hidden rounded-2xl border-4 border-white sm:block lg:-start-14 lg:w-48">
              <div className="relative aspect-square">
                <Image
                  src="/images/drop-amber-bottle.jpg"
                  alt={hero.secondaryImageAlt}
                  fill
                  sizes="12rem"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Hours card */}
            <div className="border-sage-200 shadow-lift absolute -end-2 top-10 flex items-center gap-3 rounded-2xl border bg-white/95 px-4 py-3 backdrop-blur sm:-end-6">
              <span className="bg-forest-700 flex size-10 items-center justify-center rounded-xl text-white">
                <Clock aria-hidden className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="text-ink-500 block text-[0.7rem] font-semibold tracking-wider uppercase">
                  {hero.hoursCard.label}
                </span>
                <span className="text-forest-900 block font-bold">{hero.hoursCard.value}</span>
                <span className="text-ink-500 block text-xs">{hero.hoursCard.note}</span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
