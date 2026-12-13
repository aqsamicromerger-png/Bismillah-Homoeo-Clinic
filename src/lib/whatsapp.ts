import { siteConfig } from "@/config/site";

/** Build a wa.me link to the clinic number, optionally with a pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** tel: link that opens the phone dialer with the clinic number. */
export const callLink = `tel:${siteConfig.contact.phoneE164}`;

export const defaultWhatsappMessage = `Assalam o Alaikum. I would like to request an online homeopathic consultation with ${siteConfig.practitioner.name}. Please let me know the available time.`;

export interface ConsultationRequest {
  name: string;
  phone: string;
  age: string;
  date: string; // yyyy-mm-dd
  time: string;
  details: string;
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Formats the booking form into a clear WhatsApp message for the clinic. */
export function buildConsultationMessage(r: ConsultationRequest): string {
  return [
    "Assalam o Alaikum,",
    "I would like to request an online homeopathic consultation.",
    "",
    `*Consultation Request: ${siteConfig.name}*`,
    `Name: ${r.name}`,
    `Contact number: ${r.phone}`,
    `Age: ${r.age}`,
    `Preferred date: ${formatDate(r.date)}`,
    `Preferred time: ${r.time} (${siteConfig.consultation.timeZone})`,
    "",
    "*Consultation details:*",
    r.details,
    "",
    "I understand this is a request and the appointment will be confirmed by reply.",
  ].join("\n");
}
