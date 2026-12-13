import Image from "next/image";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/typography";
import { getContent } from "@/content";
import { getIcon } from "@/lib/icons";
import { ActionButtons } from "./action-buttons";

export function HowItWorks() {
  const { home } = getContent();
  const s = home.steps;
  return (
    <section className="bg-forest-800 text-sage-100 relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <Image src="/images/herbs-hands.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div
        aria-hidden
        className="bg-forest-600/40 pointer-events-none absolute -end-40 -top-40 size-[30rem] rounded-full blur-3xl"
      />
      <Container size="wide" className="relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="flex flex-col gap-6 lg:col-span-5">
          <Eyebrow className="text-gold-300 [&>span]:bg-gold-300">{s.eyebrow}</Eyebrow>
          <h2 className="text-h2 text-balance text-white">{s.title}</h2>
          <p className="text-sage-200 text-lg">{s.description}</p>
          <div className="rounded-card relative mt-2 aspect-[16/10] overflow-hidden ring-1 ring-white/10 lg:aspect-[4/3]">
            <Image
              src="/images/consultation-call-home.jpg"
              alt={s.imageAlt}
              fill
              sizes="(min-width: 1024px) 32rem, 92vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
        <div className="flex flex-col gap-8 lg:col-span-7">
          <Stagger className="grid gap-5 sm:grid-cols-2">
            {s.items.map((item, i) => {
              const Icon = getIcon(item.icon);
              return (
                <StaggerItem
                  key={item.title}
                  className="rounded-card relative flex flex-col gap-4 border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm"
                >
                  <span
                    aria-hidden
                    className="absolute end-6 top-5 font-serif text-5xl font-semibold text-white/10"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="bg-gold-500/15 text-gold-300 ring-gold-300/30 flex size-12 items-center justify-center rounded-2xl ring-1">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    <span className="sr-only">Step {i + 1}: </span>
                    {item.title}
                  </h3>
                  <p className="text-sage-200">{item.text}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
          <ActionButtons tone="dark" showCall />
        </div>
      </Container>
    </section>
  );
}
