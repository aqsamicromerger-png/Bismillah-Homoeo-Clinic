import type { RouteKey } from "@/config/navigation";

export const layout = {
  skipToContent: "Skip to main content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNavLabel: "Main navigation",
  routeLabels: {
    home: "Home",
    about: "About",
    homeopathy: "Homeopathy",
    consultation: "Consultation",
    concerns: "Health Concerns",
    book: "Book Appointment",
    faq: "FAQ",
    contact: "Contact",
    privacy: "Privacy Policy",
    terms: "Terms & Disclaimer",
  } satisfies Record<RouteKey, string>,
  footer: {
    about:
      "Private, one-to-one homeopathic consultations by call, wherever you are in Pakistan or abroad.",
    explore: "Explore",
    patients: "For patients",
    consultation: "Consultation",
    hoursLabel: "Consultation hours",
    methodLabel: "Consultation",
    whatsappLabel: "WhatsApp",
    rights: "All rights reserved.",
  },
  floatingWhatsapp: {
    label: "Chat on WhatsApp",
    ariaLabel: "Book a consultation on WhatsApp (opens in a new tab)",
  },
  notFound: {
    eyebrow: "Page not found",
    title: "This page could not be found",
    description:
      "The page may have moved, or the link may be incorrect. You can return home or message us directly on WhatsApp.",
    home: "Back to home",
  },
} as const;
