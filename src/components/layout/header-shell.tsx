"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, MessageCircle, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

export interface NavItem {
  href: string;
  label: string;
}

interface HeaderShellProps {
  items: NavItem[];
  bookHref: string;
  bookLabel: string;
  whatsappHref: string;
  whatsappLabel: string;
  labels: { nav: string; open: string; close: string };
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderShell({
  items,
  bookHref,
  bookLabel,
  whatsappHref,
  whatsappLabel,
  labels,
}: HeaderShellProps) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu after navigation (adjusting state during render, no effect needed).
  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll, close on Escape, and keep focus inside the open menu.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const toggle = toggleRef.current;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a, button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      {/* Background lives on its own layer: a backdrop-filter on the header itself
          would become the containing block for the fixed mobile menu. */}
      <div
        aria-hidden
        className={cn(
          "ease-gentle absolute inset-0 -z-10 border-b transition-all duration-300",
          scrolled || open
            ? "border-sage-200/80 bg-ivory/90 shadow-[0_1px_0_rgb(15_46_34/0.02)] backdrop-blur-md"
            : "bg-ivory border-transparent",
        )}
      />
      <div className="relative mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          aria-label="Bismillah Homeopathic, home"
          className="shrink-0 rounded-lg focus-visible:outline-offset-4"
        >
          <Logo />
        </Link>

        <nav aria-label={labels.nav} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-pill relative px-3.5 py-2 text-[0.92rem] font-medium transition-colors duration-200",
                      active ? "text-forest-800" : "text-ink-500 hover:text-forest-800",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={cn(
                        "bg-gold-500 ease-gentle absolute inset-x-3.5 -bottom-0.5 h-px origin-center transition-transform duration-300",
                        active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href={bookHref} size="sm" className="hidden sm:inline-flex">
            {bookLabel}
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => {
              setOpenedAt(pathname);
              setOpen((v) => !v);
            }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? labels.close : labels.open}
            className="rounded-pill text-forest-800 hover:bg-sage-100 inline-flex size-11 items-center justify-center transition-colors xl:hidden"
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={labels.nav}
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-sage-200 bg-ivory fixed inset-x-0 top-18 bottom-0 overflow-y-auto border-t xl:hidden"
          >
            <nav aria-label={labels.nav} className="mx-auto flex max-w-xl flex-col gap-1 px-5 py-6">
              {items.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3.5 font-serif text-2xl font-semibold transition-colors",
                      active ? "bg-sage-100 text-forest-800" : "text-forest-900 hover:bg-sage-50",
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span aria-hidden className="bg-gold-500 size-1.5 rounded-full" />
                    ) : null}
                  </Link>
                );
              })}
              <div className="border-sage-200 mt-6 flex flex-col gap-3 border-t pt-6">
                <ButtonLink href={bookHref} size="lg" onClick={() => setOpen(false)}>
                  {bookLabel}
                </ButtonLink>
                <ButtonLink href={whatsappHref} variant="outline" size="lg" external>
                  <MessageCircle /> {whatsappLabel}
                </ButtonLink>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
