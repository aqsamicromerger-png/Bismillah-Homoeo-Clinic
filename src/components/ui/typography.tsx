import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small uppercase label above a heading, with a short gold rule. */
export function Eyebrow({ className, children, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-gold-700 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="bg-gold-500 h-px w-8" />
      {children}
    </p>
  );
}

type Level = "h1" | "h2" | "h3";
const levelClasses: Record<Level, string> = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
};

interface HeadingProps extends Omit<ComponentProps<"h2">, "children"> {
  as?: Level;
  size?: Level | "display";
  children: ReactNode;
}

export function Heading({ as: Tag = "h2", size, className, children, ...props }: HeadingProps) {
  const sizeClass = size === "display" ? "text-display" : levelClasses[size ?? Tag];
  return (
    <Tag className={cn(sizeClass, "text-balance", className)} {...props}>
      {children}
    </Tag>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  as?: Level;
  className?: string;
}

/** Eyebrow + heading + supporting paragraph, used to open most sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  as = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading as={as}>{title}</Heading>
      {description ? (
        <p className="text-ink-500 text-lg leading-relaxed text-pretty">{description}</p>
      ) : null}
    </div>
  );
}
