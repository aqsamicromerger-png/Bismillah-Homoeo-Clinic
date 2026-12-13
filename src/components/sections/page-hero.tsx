import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/typography";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  current: string;
  children?: React.ReactNode;
}

/** Inner-page header: text on ivory with an arch-shaped photo, plus a breadcrumb. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  current,
  children,
}: PageHeroProps) {
  return (
    <section className="bg-sage-50 relative overflow-hidden">
      <div
        aria-hidden
        className="bg-sage-200/60 pointer-events-none absolute -start-24 top-10 size-80 rounded-full blur-3xl"
      />
      <Container
        size="wide"
        className="relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12"
      >
        <div className="flex flex-col gap-5 motion-safe:animate-[rise-in_0.7s_ease-out_both] lg:col-span-7">
          <nav aria-label="Breadcrumb">
            <ol className="text-ink-500 flex items-center gap-1.5 text-sm">
              <li>
                <Link href="/" className="hover:text-forest-700">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-forest-800 font-medium">
                {current}
              </li>
            </ol>
          </nav>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-h1 text-balance">{title}</h1>
          <p className="text-ink-500 max-w-xl text-lg leading-relaxed text-pretty">{description}</p>
          {children}
        </div>
        <div className="motion-safe:animate-[rise-in_0.7s_ease-out_0.12s_both] lg:col-span-5">
          <div className="rounded-b-card shadow-lift ring-sage-200 relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-t-[12rem] ring-1 lg:aspect-[4/5]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="from-forest-900/25 absolute inset-0 bg-linear-to-t to-transparent"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
