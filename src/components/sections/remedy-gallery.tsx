import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/typography";
import { getContent } from "@/content";
import { cn } from "@/lib/utils";

const layout = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
];

export function RemedyGallery() {
  const { home } = getContent();
  const r = home.remedies;
  return (
    <Section tone="sage" spacing="lg">
      <Container size="wide" className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={r.eyebrow}
          title={r.title}
          description={r.description}
          align="center"
        />
        <Stagger className="grid auto-rows-[14rem] gap-4 sm:auto-rows-[16rem] md:grid-cols-4">
          {r.tiles.map((t, i) => (
            <StaggerItem
              key={t.image}
              className={cn("group rounded-card shadow-soft relative overflow-hidden", layout[i])}
            >
              <Image
                src={t.image}
                alt={t.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 92vw" : "(min-width: 768px) 25vw, 92vw"}
                className="ease-gentle object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="from-forest-900/70 via-forest-900/5 absolute inset-0 bg-linear-to-t to-transparent"
              />
              <p className="absolute start-5 bottom-4 flex items-center gap-2 text-sm font-semibold text-white">
                <span aria-hidden className="bg-gold-300 h-px w-6" />
                {t.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
