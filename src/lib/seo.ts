import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Per-page metadata with canonical URL and Open Graph defaults. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: absoluteTitle ? title : `${title} | ${siteConfig.name}`,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_PK",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Structured data using confirmed details only. */
export function organizationJsonLd() {
  const { practitioner, contact } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    telephone: contact.phoneE164,
    medicalSpecialty: "Homeopathic",
    availableService: {
      "@type": "MedicalTherapy",
      name: "Online homeopathic consultation by call",
    },
    employee: {
      "@type": "Person",
      name: practitioner.name,
      jobTitle: "Homeopathic Practitioner",
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: practitioner.qualificationFull,
        credentialCategory: practitioner.qualification,
      },
    },
  };
}
