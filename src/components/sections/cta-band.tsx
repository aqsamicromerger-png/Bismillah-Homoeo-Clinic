import Image from "next/image";
import { Clock } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { getContent } from "@/content";
import { ActionButtons } from "./action-buttons";

export function CtaBand() {
  const { home } = getContent();
  const c = home.cta;
  return (
    <section className="bg-ivory py-16 sm:py-24">
      <Container size="wide">
        <FadeIn className="bg-forest-800 shadow-lift relative overflow-hidden rounded-[2rem]">
          <div aria-hidden className="absolute inset-y-0 end-0 hidden w-1/2 lg:block">
            <Image
              src="/images/dried-flowers.jpg"
              alt=""
              fill
              sizes="50vw"
              className="object-cover"
            />
            <div className="from-forest-800 via-forest-800/60 absolute inset-0 bg-linear-to-r to-transparent rtl:bg-linear-to-l" />
          </div>
          <div className="relative flex flex-col gap-6 p-8 sm:p-14 lg:max-w-[60%]">
            <LogoMark tone="white" className="size-12" />
            <p className="text-gold-300 text-xs font-semibold tracking-[0.22em] uppercase">
              {c.eyebrow}
            </p>
            <h2 className="text-h2 text-balance text-white">{c.title}</h2>
            <p className="text-sage-200 flex items-start gap-2 text-lg">
              <Clock aria-hidden className="text-gold-300 mt-1.5 size-5 shrink-0" />
              {c.description}
            </p>
            <ActionButtons tone="dark" showCall className="pt-2" />
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
