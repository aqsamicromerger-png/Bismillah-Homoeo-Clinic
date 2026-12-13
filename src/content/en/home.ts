export const home = {
  meta: {
    title: "Online Homeopathic Consultation | Bismillah Homeopathic",
    description:
      "Personalized online homeopathic consultation by call with Syed Aamir Hassan Sami (DHMS, 10+ years of experience). Book on WhatsApp, 10:00 AM – 1:00 PM Pakistan time.",
  },
  hero: {
    eyebrow: "Bismillah Homeopathic",
    title: "Personalized Homeopathic Consultation, From the Comfort of Your Home.",
    description:
      "Connect with Syed Aamir Hassan Sami for online homeopathic consultation and individualized attention.",
    imageAlt:
      "Homeopathic remedy bottles with white globules and fresh wild flowers on a wooden table",
    secondaryImageAlt: "A glass dropper releasing a drop of liquid into an amber bottle",
    hoursCard: { label: "Consultation hours", value: "10:00 AM – 1:00 PM", note: "Pakistan time" },
  },
  trust: [
    {
      icon: "GraduationCap",
      title: "DHMS qualified",
      text: "Diploma in Homoeopathic Medical System",
    },
    { icon: "Award", title: "10+ years", text: "of experience in homeopathic practice" },
    { icon: "Phone", title: "Online consultation", text: "By call, from wherever you are" },
    { icon: "MessageCircle", title: "Easy booking", text: "Request your appointment on WhatsApp" },
  ],
  practitioner: {
    eyebrow: "Meet the practitioner",
    title: "Syed Aamir Hassan Sami",
    credentials: "DHMS · 10+ Years of Experience",
    text: [
      "Syed Aamir Hassan Sami is a homeopathic practitioner with a DHMS (Diploma in Homoeopathic Medical System) and more than ten years of experience.",
      "Through Bismillah Homeopathic, he offers online consultations by call, giving each person time to explain their concerns and receive individual attention without needing to travel.",
    ],
    quote:
      "Every consultation begins by listening carefully to the person, not only to the symptoms.",
    quoteNote: "Our approach to consultation",
    cta: "Read more about us",
    imageAlt: "Amber glass remedy bottles with white caps on a wooden table",
  },
  remedies: {
    eyebrow: "The world of homeopathy",
    title: "Rooted in nature and careful preparation",
    description:
      "Homeopathic remedies are traditionally prepared from plant, mineral and other natural sources through careful dilution, and are often given as small sugar globules or liquid drops.",
    tiles: [
      {
        image: "/images/dropper-flowers.jpg",
        alt: "Amber dropper bottles beside fresh white flowers on a wooden table",
        label: "Tinctures & dropper bottles",
      },
      {
        image: "/images/remedy-kit.jpg",
        alt: "A traditional case of labelled homeopathic remedy vials",
        label: "Traditional remedy case",
      },
      {
        image: "/images/globules-spoon.jpg",
        alt: "A wooden spoon scooping small white pills into an amber glass jar",
        label: "Globules & wooden spoon",
      },
      {
        image: "/images/dropper-vials.jpg",
        alt: "A glass dropper releasing a drop above small amber vials",
        label: "Liquid drops",
      },
      {
        image: "/images/herbs-spoons.jpg",
        alt: "Dried medicinal herbs and flowers on wooden spoons",
        label: "Medicinal herbs",
      },
    ],
  },
  services: {
    eyebrow: "Consultation services",
    title: "How we can help you",
    description: "All consultations take place online, by call, in a private one-to-one setting.",
    cta: "View all services",
  },
  steps: {
    eyebrow: "Simple process",
    title: "How online consultation works",
    description: "Four simple steps from your first message to follow-up.",
    items: [
      {
        icon: "MessageCircle",
        title: "Send a request",
        text: "Message us on WhatsApp or fill in the booking form with your preferred date and time.",
      },
      {
        icon: "CalendarCheck",
        title: "Confirm your time",
        text: "We reply on WhatsApp to confirm a consultation time between 10:00 AM and 1:00 PM.",
      },
      {
        icon: "PhoneCall",
        title: "Consultation by call",
        text: "Speak one-to-one with the practitioner about your concerns and health history.",
      },
      {
        icon: "RefreshCcw",
        title: "Follow-up",
        text: "Stay in touch on WhatsApp and arrange follow-up consultations when needed.",
      },
    ],
    imageAlt: "A woman at home on a phone call, sitting comfortably on a sofa",
  },
  cta: {
    eyebrow: "Book your consultation",
    title: "Ready to speak with the practitioner?",
    description:
      "Request an online consultation today. Consultations are held by call between 10:00 AM and 1:00 PM, Pakistan time.",
  },
} as const;
