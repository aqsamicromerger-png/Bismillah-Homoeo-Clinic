import { z } from "zod";
import { contact } from "@/content/en/contact";

const e = contact.form.errors;

/** Today's date in Pakistan as yyyy-mm-dd (consultations are scheduled in Pakistan time). */
export function todayInPakistan(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi" }).format(new Date());
}

export const consultationSchema = z.object({
  name: z.string().trim().min(2, e.name).max(80, e.name),
  phone: z
    .string()
    .trim()
    .refine((v) => /^\+?[\d\s-]+$/.test(v), e.phone)
    .refine((v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, e.phone),
  age: z
    .string()
    .trim()
    .refine((v) => /^\d{1,3}$/.test(v) && Number(v) <= 120, e.age),
  date: z
    .string()
    .refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v), e.date)
    .refine((v) => v >= todayInPakistan(), e.date),
  time: z.string().refine((v) => contact.form.timeSlots.includes(v as never), e.time),
  details: z.string().trim().min(10, e.details).max(1000, e.details),
});

export type ConsultationForm = z.infer<typeof consultationSchema>;
