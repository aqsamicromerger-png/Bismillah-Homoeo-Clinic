import type { RouteKey } from "@/config/navigation";

export const layout = {
  skipToContent: "Skip to main content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNavLabel: "Main navigation",
  topBar: {
    hours: "Online consultations · 10:00 AM – 1:00 PM (Pakistan time)",
    byCall: "Consultation by call",
  },
  routeLabels: {
    home: "Home",
    about: "About Us",
    services: "Services",
    contact: "Contact & Booking",
  } satisfies Record<RouteKey, string>,
  footer: {
    about:
      "Private, one-to-one online homeopathic consultations by call with Syed Aamir Hassan Sami, DHMS.",
    pages: "Pages",
    patients: "For patients",
    links: {
      book: "Book Online Consultation",
      faq: "Frequently Asked Questions",
      understanding: "Understanding Homeopathy",
      privacy: "Privacy",
      disclaimer: "Medical Disclaimer",
    },
    consultation: "Consultation",
    hoursLabel: "Consultation hours",
    methodLabel: "Consultation",
    whatsappLabel: "WhatsApp",
    callLabel: "Call",
    photoCredit: "Photography from Unsplash and Pexels.",
    rights: "All rights reserved.",
  },
  floatingWhatsapp: {
    label: "Chat on WhatsApp",
    ariaLabel: "Chat with Bismillah Homeopathic on WhatsApp (opens in a new tab)",
  },
  notFound: {
    eyebrow: "Page not found",
    title: "We couldn't find that page",
    description:
      "The address may be mistyped or the page may have moved. Here are the main pages of the website, or you can reach us directly on WhatsApp.",
    home: "Back to home",
  },
} as const;
