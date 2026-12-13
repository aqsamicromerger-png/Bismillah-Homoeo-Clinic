import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = ComponentProps<"span"> & { tone?: "sage" | "gold" | "white" };

const tones = {
  sage: "bg-sage-100 text-forest-700 ring-sage-200",
  gold: "bg-gold-100 text-gold-700 ring-gold-300/60",
  white: "bg-white text-forest-700 ring-sage-200",
};

export function Badge({ tone = "sage", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "rounded-pill inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold ring-1 [&_svg]:size-3.5",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
