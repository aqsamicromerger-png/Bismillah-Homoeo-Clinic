import { useId } from "react";
import { cn } from "@/lib/utils";

type LogoTone = "default" | "white";

interface LogoMarkProps {
  tone?: LogoTone;
  className?: string;
  title?: string;
}

/**
 * Bismillah Homeopathic mark: a leaf inside a soft arch.
 * The leaf's central vein curves like a crescent, drawn in subtle gold.
 * Original artwork for this clinic.
 */
export function LogoMark({ tone = "default", className, title }: LogoMarkProps) {
  const id = useId();
  const arch = tone === "white" ? "#ffffff" : "#1f4d3a";
  const leaf = tone === "white" ? "#1f4d3a" : "#fbfaf6";
  const gold = tone === "white" ? "#b8954a" : "#d9c08a";

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-10 w-10 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-labelledby={title ? `${id}-t` : undefined}
    >
      {title ? <title id={`${id}-t`}>{title}</title> : null}
      {/* Soft arch */}
      <path d="M10 60V30a22 22 0 0 1 44 0v30H10Z" fill={arch} />
      {/* Thin inner arch line */}
      <path
        d="M15 56V30.5a17 17 0 0 1 34 0V56"
        fill="none"
        stroke={gold}
        strokeOpacity="0.55"
        strokeWidth="0.9"
      />
      <g transform="rotate(-14 32 36)">
        {/* Leaf */}
        <path d="M32 15c10.5 8 12.5 22.5 0 37C19.5 37.5 21.5 23 32 15Z" fill={leaf} />
        {/* Crescent vein */}
        <path
          d="M32.5 49c-5.2-7.6-5.4-19.6-.4-30"
          fill="none"
          stroke={gold}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Side veins */}
        <path
          d="M29.6 38.5 25.8 35M29.2 30.5l-3.1-2.6M30.6 43.6l5.4-4.2M30.4 34.8l5.2-4"
          fill="none"
          stroke={gold}
          strokeOpacity="0.75"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

interface LogoProps {
  variant?: "horizontal" | "stacked";
  tone?: LogoTone;
  className?: string;
}

/** Full logo: mark + serif wordmark. Rendered as live text for crisp, accessible output. */
export function Logo({ variant = "horizontal", tone = "default", className }: LogoProps) {
  const white = tone === "white";
  return (
    <span
      className={cn(
        "inline-flex items-center",
        variant === "stacked" ? "flex-col gap-2 text-center" : "gap-3",
        className,
      )}
    >
      <LogoMark tone={tone} className={variant === "stacked" ? "h-14 w-14" : "h-11 w-11"} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.65rem] font-semibold tracking-tight",
            white ? "text-white" : "text-forest-800",
          )}
        >
          Bismillah
        </span>
        <span
          className={cn(
            "mt-1 font-sans text-[0.62rem] font-semibold tracking-[0.32em] uppercase",
            white ? "text-gold-300" : "text-sage-700",
          )}
        >
          Homeopathic
        </span>
      </span>
    </span>
  );
}
