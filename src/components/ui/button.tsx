import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  "primary" | "secondary" | "outline" | "ghost" | "whatsapp" | "light" | "outlineLight";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-pill font-semibold whitespace-nowrap transition-all duration-300 ease-gentle focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.1em] [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-forest-700 text-white shadow-soft hover:bg-forest-600 hover:shadow-lift hover:-translate-y-0.5 focus-visible:outline-forest-600",
  secondary: "bg-sage-100 text-forest-800 hover:bg-sage-200 focus-visible:outline-forest-600",
  outline:
    "border border-forest-700/25 bg-white/60 text-forest-800 hover:border-forest-700 hover:bg-white focus-visible:outline-forest-600",
  ghost: "text-forest-700 hover:bg-sage-100 focus-visible:outline-forest-600",
  whatsapp:
    "bg-whatsapp-dark text-white shadow-soft hover:bg-forest-700 hover:shadow-lift hover:-translate-y-0.5 focus-visible:outline-forest-600",
  outlineLight:
    "border border-white/40 text-white hover:bg-white/10 hover:border-white focus-visible:outline-white",
  light:
    "bg-white text-forest-800 shadow-soft hover:bg-ivory hover:-translate-y-0.5 focus-visible:outline-white",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-13 px-8 text-base",
};

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: Omit<StyleProps, "children">): string {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = StyleProps & Omit<ComponentProps<"button">, "className" | "children">;

export function Button({
  variant,
  size,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}

type ButtonLinkProps = StyleProps &
  Omit<ComponentProps<"a">, "className" | "children" | "href"> & {
    href: string;
    /** Opens in a new tab with safe rel attributes (used for WhatsApp links). */
    external?: boolean;
  };

/** A link styled as a button. Internal paths use next/link. */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  href,
  external,
  ...props
}: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className });
  if (external || /^https?:|^mailto:|^tel:/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
