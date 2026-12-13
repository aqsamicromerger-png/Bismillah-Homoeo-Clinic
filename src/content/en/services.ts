export const services = {
  meta: {
    title: "Services",
    description:
      "Online homeopathic consultation services by call with Syed Aamir Hassan Sami (DHMS): initial, individualized, follow-up and general wellness consultations.",
  },
  hero: {
    eyebrow: "Our services",
    title: "Online homeopathic consultation services",
    description:
      "Every consultation takes place by call, giving you unhurried, one-to-one time with the practitioner from the comfort of your home.",
  },
  intro: {
    eyebrow: "Consultation services",
    title: "Care that begins with listening",
    description:
      "Choose the consultation that fits where you are. If you are not sure, simply message us on WhatsApp and we will guide you.",
  },
  items: [
    {
      id: "initial",
      icon: "MessageCircleHeart",
      image: "/images/consultation-call-window.jpg",
      /** Keep the subject's face in frame when the photo is cropped. */
      focus: "top",
      imageAlt: "A woman on a phone call beside a bright window at home",
      title: "Initial Online Consultation",
      summary: "Your first, detailed conversation with the practitioner.",
      text: "The first consultation focuses on understanding you. The practitioner listens to your main concerns and asks about your health history, routine and general wellbeing, so that the consultation reflects your individual situation.",
      points: ["Detailed health history", "Unhurried one-to-one call", "Clear next steps"],
    },
    {
      id: "individualized",
      icon: "UserRoundCheck",
      image: "/images/remedy-bottles-caps.jpg",
      imageAlt: "Amber glass remedy bottles with white caps on a wooden table",
      title: "Individualized Homeopathic Consultation",
      summary: "A consultation focused on you as a whole person.",
      text: "In homeopathy, two people with similar complaints may be approached differently. This consultation looks at your symptoms together with your lifestyle and overall wellbeing, in line with the individual approach of homeopathic practice.",
      points: ["Whole-person approach", "Based on your own history", "Questions welcome"],
    },
    {
      id: "follow-up",
      icon: "CalendarCheck",
      image: "/images/dropper-bottle.jpg",
      imageAlt: "A hand holding a small amber glass dropper bottle",
      title: "Follow-up Consultation",
      summary: "Regular check-ins to review how you are doing.",
      text: "Follow-up calls give you the chance to share any changes since your last consultation, ask questions and discuss the way forward with the practitioner.",
      points: ["Review of changes", "Time for your questions", "Arranged on WhatsApp"],
    },
    {
      id: "wellness",
      icon: "Leaf",
      image: "/images/chamomile-herbs.jpg",
      imageAlt: "Dried chamomile flowers and green medicinal herbs",
      title: "General Wellness Consultation",
      summary: "A conversation about your general health and routine.",
      text: "For those interested in homeopathy as part of their general wellbeing, this consultation offers time to discuss your routine, lifestyle and health goals in a calm, supportive setting.",
      points: ["Lifestyle and routine", "Supportive conversation", "Practical guidance"],
    },
    {
      id: "guidance",
      icon: "BookOpenText",
      image: "/images/apothecary-vintage.jpg",
      imageAlt: "Vintage apothecary bottles on a wooden shelf in warm light",
      title: "Patient Guidance",
      summary: "Clear information before and after your consultation.",
      text: "We help you understand how online consultation works, what to prepare, and how to keep in touch afterwards. We always encourage you to continue any treatment prescribed by your doctor.",
      points: ["How to prepare", "How to stay in touch", "Honest, clear answers"],
    },
  ],
  prepare: {
    eyebrow: "Before your call",
    title: "What to prepare",
    items: [
      "A quiet, comfortable place for the call",
      "A short note of your main concerns and how long you have had them",
      "A list of any medicines or supplements you currently take",
      "Any relevant medical reports, if you have them",
    ],
  },
  disclaimer: {
    title: "Medical disclaimer",
    text: [
      "The information on this website is for general education only. It does not claim that homeopathy cures any disease, and no specific results are promised or guaranteed.",
      "Homeopathic consultation is not a substitute for diagnosis or treatment by a qualified medical doctor. Please do not stop or change any prescribed medicine without consulting your doctor.",
      "If you have a medical emergency or severe, sudden or worsening symptoms, contact your nearest hospital immediately.",
    ],
  },
} as const;
