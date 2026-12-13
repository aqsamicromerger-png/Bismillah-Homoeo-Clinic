import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"div"> & {
  interactive?: boolean;
  tone?: "white" | "sage" | "ivory";
};

const tones = {
  white: "bg-white",
  sage: "bg-sage-50",
  ivory: "bg-ivory",
};

export function Card({ interactive, tone = "white", className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border-sage-200/70 shadow-soft border p-6 sm:p-8",
        tones[tone],
        interactive &&
          "ease-gentle hover:border-sage-300 hover:shadow-lift transition-all duration-300 hover:-translate-y-1",
        className,
      )}
      {...props}
    />
  );
}

/** Round soft-green tile that holds a Lucide icon. */
export function IconTile({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      className={cn(
        "bg-sage-100 text-forest-700 ring-sage-200 inline-flex size-12 items-center justify-center rounded-2xl ring-1 [&_svg]:size-6",
        className,
      )}
      {...props}
    />
  );
}
