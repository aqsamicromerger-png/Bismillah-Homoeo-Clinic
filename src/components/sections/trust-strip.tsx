import { Stagger, StaggerItem } from "@/components/motion";
import { Container } from "@/components/ui/container";
import { getContent } from "@/content";
import { getIcon } from "@/lib/icons";

export function TrustStrip() {
  const { home } = getContent();
  return (
    <section aria-label="Key facts" className="relative z-10 -mt-6 pb-4 sm:-mt-10">
      <Container size="wide">
        <Stagger className="rounded-card border-sage-200 bg-sage-200 shadow-lift grid grid-cols-2 gap-px overflow-hidden border lg:grid-cols-4">
          {home.trust.map((t) => {
            const Icon = getIcon(t.icon);
            return (
              <StaggerItem
                key={t.title}
                className="flex flex-col items-start gap-3 bg-white p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-6"
              >
                <span className="bg-forest-700 text-gold-300 flex size-10 shrink-0 items-center justify-center rounded-full sm:size-12">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="text-forest-900 block font-serif text-lg font-semibold sm:text-xl">
                    {t.title}
                  </span>
                  <span className="text-ink-500 block text-sm">{t.text}</span>
                </span>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
