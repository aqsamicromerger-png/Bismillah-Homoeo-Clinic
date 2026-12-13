import { cn } from "@/lib/utils";

/** Thin gold hairline with a small leaf ornament in the middle. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-4", className)}>
      <span className="to-gold-500/70 h-px w-16 bg-linear-to-r from-transparent" />
      <svg viewBox="0 0 24 24" className="text-gold-500 size-4" fill="currentColor">
        <path d="M12 2c4.5 3.4 5.4 9.6 0 16-5.4-6.4-4.5-12.6 0-16Z" />
        <path d="M12 18v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="to-gold-500/70 h-px w-16 bg-linear-to-l from-transparent" />
    </div>
  );
}
