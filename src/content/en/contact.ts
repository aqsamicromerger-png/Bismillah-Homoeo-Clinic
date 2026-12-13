import { siteConfig } from "@/config/site";

const phone = siteConfig.contact.phoneDisplay;

export const contact = {
  meta: {
    title: "Contact & Book Online Consultation",
    description: `Book an online homeopathic consultation with Syed Aamir Hassan Sami. Chat on WhatsApp or call ${phone}. Consultations ${siteConfig.consultation.hours} Pakistan time.`,
  },
  hero: {
    eyebrow: "Contact & booking",
    title: "Book your online consultation",
    description:
      "Request a consultation through the form, chat with us on WhatsApp, or call us directly. We will reply to confirm your appointment.",
  },
  cards: {
    whatsapp: {
      title: "WhatsApp",
      text: "Message us to request a consultation or ask a question.",
    },
    call: { title: "Call", text: "Call during consultation hours to speak with us." },
    hours: { title: "Consultation hours", text: "Pakistan time" },
    online: {
      title: "Online only",
      text: "All consultations take place by call. There is no walk-in clinic.",
    },
  },
  form: {
    eyebrow: "Consultation request",
    title: "Request an online consultation",
    description: `Fill in your details and press the button. WhatsApp will open with your request ready to send to ${siteConfig.contact.whatsappDisplay}.`,
    fields: {
      name: { label: "Patient name", placeholder: "Full name" },
      phone: {
        label: "Contact number",
        placeholder: "e.g. 0300 1234567",
        hint: "We will reply on this number.",
      },
      age: { label: "Age", placeholder: "e.g. 32" },
      date: { label: "Preferred date" },
      time: { label: "Preferred time", placeholder: "Choose a time" },
      details: {
        label: "Consultation details",
        placeholder: "Briefly describe your main concern and how long you have had it.",
        hint: "Please do not include sensitive information you are not comfortable sharing on WhatsApp.",
      },
    },
    timeSlots: ["10:00 – 11:00 AM", "11:00 AM – 12:00 PM", "12:00 – 1:00 PM"],
    submit: "Send request on WhatsApp",
    note: "Submitting this form does not confirm an appointment. Your appointment is confirmed only when we reply on WhatsApp.",
    errors: {
      name: "Please enter the patient's name.",
      phone: "Please enter a valid contact number (10 to 15 digits).",
      age: "Please enter an age between 0 and 120.",
      date: "Please choose today or a future date.",
      time: "Please choose a preferred time.",
      details: "Please describe your concern in at least 10 characters.",
    },
    success: {
      title: "WhatsApp is opening with your request",
      text: "Please press send in WhatsApp to deliver your request. Your appointment is not confirmed yet. We will reply on WhatsApp to confirm a time.",
      retry: "Open WhatsApp again",
      reset: "Start a new request",
    },
  },
  next: {
    title: "What happens next",
    steps: [
      "WhatsApp opens with your request already written.",
      "You review it and press send.",
      "We reply on WhatsApp to confirm a time.",
      "Your consultation takes place by call.",
    ],
  },
  privacy: {
    title: "Your privacy",
    text: "This website does not save or store the details you enter. They are only placed into a WhatsApp message on your own device, and nothing is sent until you press send in WhatsApp. Please share only what you are comfortable sharing.",
  },
} as const;
