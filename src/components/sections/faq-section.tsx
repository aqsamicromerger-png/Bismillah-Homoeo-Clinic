import { Plus } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/typography";
import { getContent } from "@/content";

/** Accessible FAQ using native details/summary (works without JavaScript). */
export function FaqSection({ id = "faq", limit }: { id?: string; limit?: number }) {
  const { faq } = getContent();
  const items = limit ? faq.items.slice(0, limit) : faq.items;
  return (
    <Section id={id} tone="ivory" spacing="lg" className="scroll-mt-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading eyebrow={faq.eyebrow} title={faq.title} description={faq.description} />
          </div>
        </div>
        <FadeIn className="flex flex-col gap-3 lg:col-span-8">
          {items.map((item) => (
            <details
              key={item.q}
              className="group border-sage-200 shadow-soft open:border-sage-300 rounded-2xl border bg-white transition-colors"
            >
              <summary className="text-forest-900 focus-visible:outline-forest-600 flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 text-start font-semibold marker:hidden focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="bg-sage-100 text-forest-700 flex size-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-open:rotate-45">
                  <Plus aria-hidden className="size-4" />
                </span>
              </summary>
              <p className="text-ink-500 px-6 pb-6 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </FadeIn>
      </Container>
    </Section>
  );
}
