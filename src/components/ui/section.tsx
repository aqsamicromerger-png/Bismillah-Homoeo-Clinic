import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Tone = "ivory" | "white" | "sage" | "forest";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory",
  white: "bg-white",
  sage: "bg-sage-50",
  forest: "bg-forest-800 text-sage-100 [&_h2]:text-white [&_h3]:text-white",
};

type SectionProps = ComponentProps<"section"> & {
  tone?: Tone;
  spacing?: "sm" | "md" | "lg";
};

const spacings = {
  sm: "py-12 sm:py-16",
  md: "py-16 sm:py-24",
  lg: "py-20 sm:py-32",
};

/** Page section with consistent vertical rhythm and background tone. */
export function Section({ tone = "ivory", spacing = "md", className, ...props }: SectionProps) {
  return <section className={cn(tones[tone], spacings[spacing], className)} {...props} />;
}
