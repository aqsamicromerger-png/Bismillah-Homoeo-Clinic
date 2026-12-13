import { siteConfig } from "@/config/site";

/** Build a wa.me link to the clinic, optionally with a pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage = `Assalam o Alaikum, I would like to book an online consultation with ${siteConfig.practitioner.name}.`;
