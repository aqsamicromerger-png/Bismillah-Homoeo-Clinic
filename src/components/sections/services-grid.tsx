import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { getContent } from "@/content";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

/** Card grid of the five consultation services. */
export function ServicesGrid({ linkToDetails = true }: { linkToDetails?: boolean }) {
  const { services } = getContent();
  return (
    <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
      {services.items.map((s, i) => {
        const Icon = getIcon(s.icon);
        const wide = i < 2;
        const last = i === services.items.length - 1;
        return (
          <StaggerItem
            key={s.id}
            className={cn(
              wide ? "lg:col-span-3" : "lg:col-span-2",
              last && "md:col-span-2 lg:col-span-2",
            )}
          >
            <article className="group rounded-card border-sage-200/80 shadow-soft ease-gentle hover:shadow-lift flex h-full flex-col overflow-hidden border bg-white transition-all duration-300 hover:-translate-y-1">
              <div
                className={cn("relative", wide ? "aspect-[16/9] lg:aspect-[2/1]" : "aspect-[16/9]")}
              >
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 92vw"
                  className={cn(
                    "ease-gentle object-cover transition-transform duration-700 group-hover:scale-105",
                    "focus" in s && s.focus === "top" && "object-[center_20%]",
                  )}
                />
                <span className="bg-forest-700 text-gold-300 shadow-lift absolute start-5 -bottom-6 flex size-12 items-center justify-center rounded-2xl ring-4 ring-white">
                  <Icon aria-hidden className="size-5" />
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6 pt-10">
                <h3 className="text-h3">{s.title}</h3>
                <p className="text-ink-500">{s.summary}</p>
                <ul className="mt-1 flex flex-col gap-1.5">
                  {s.points.map((pt) => (
                    <li key={pt} className="text-ink-700 flex items-center gap-2 text-sm">
                      <Check aria-hidden className="text-sage-600 size-4" />
                      {pt}
                    </li>
                  ))}
                </ul>
                {linkToDetails ? (
                  <Link
                    href={`/services#${s.id}`}
                    className="text-forest-700 hover:text-forest-600 mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold"
                  >
                    Learn more <span className="sr-only">about {s.title}</span>
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                ) : null}
              </div>
            </article>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
