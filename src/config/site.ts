/**
 * Central, configurable site information.
 * Only confirmed details belong here. Leave unconfirmed fields as null:
 * components hide anything that is null.
 */

export const siteConfig = {
  name: "Bismillah Homeopathic",
  shortName: "Bismillah",
  tagline: "Personal homeopathic care, wherever you are",
  description:
    "Online homeopathic consultations with Syed Aamir Hassan Sami (DHMS). Book your private consultation through WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bismillah-homoeo-clinic.vercel.app",

  practitioner: {
    name: "Syed Aamir Hassan Sami",
    qualification: "DHMS",
    qualificationFull: "Diploma in Homoeopathic Medical System",
    experienceYears: 10, // displayed as "10+ years"
  },

  consultation: {
    mode: "online" as const,
    /** Consultations take place by phone/WhatsApp call. Confirmed 13 Dec 2026. */
    method: "Call consultation",
    /** Confirmed 13 Dec 2026. Days not specified yet, so none are shown. */
    hours: "10:00 AM – 1:00 PM" as string | null,
    timeZone: "Pakistan time",
    /** To be confirmed. Keep null until Aqsa confirms. */
    fee: null as string | null,
  },

  contact: {
    /** The single clinic number, used for WhatsApp and calls everywhere. */
    phoneDisplay: "0300 2795168",
    whatsappDisplay: "0300 2795168",
    /** International format without "+" for wa.me links. */
    whatsappNumber: "923002795168",
    /** E.164 format for tel: links. */
    phoneE164: "+923002795168",
    email: null as string | null,
  },

  social: {} as Partial<Record<"facebook" | "instagram" | "youtube", string>>,
} as const;

export type SiteConfig = typeof siteConfig;
