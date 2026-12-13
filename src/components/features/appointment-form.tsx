"use client";

import { useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CircleCheck, Info, RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { FormField, Input, Select, Textarea } from "@/components/ui/form-field";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { getContent } from "@/content";
import { buildConsultationMessage, whatsappLink } from "@/lib/whatsapp";
import { consultationSchema, todayInPakistan, type ConsultationForm } from "@/lib/validation";

/**
 * Consultation request form. Nothing is sent to a server or stored:
 * the details are turned into a WhatsApp message on the visitor's device.
 */
const noopSubscribe = () => () => {};

export function AppointmentForm() {
  const { contact } = getContent();
  const t = contact.form;
  const reduce = useReducedMotion();
  const [sentLink, setSentLink] = useState<string | null>(null);

  // Earliest allowed date: only known in the browser, so the server renders none.
  const minDate = useSyncExternalStore(noopSubscribe, todayInPakistan, () => undefined);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationForm>({
    resolver: zodResolver(consultationSchema),
    defaultValues: { name: "", phone: "", age: "", date: "", time: "", details: "" },
    mode: "onTouched",
  });

  const onSubmit = (data: ConsultationForm) => {
    const link = whatsappLink(buildConsultationMessage(data));
    setSentLink(link);
    // Note: passing "noopener" makes window.open return null, so detach the opener manually.
    const win = window.open(link, "_blank");
    if (win) {
      win.opener = null;
    } else {
      // A pop-up blocker stopped the new tab: open WhatsApp in this tab instead.
      window.location.assign(link);
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {sentLink ? (
          <motion.div
            key="sent"
            role="status"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-sage-50 ring-sage-200 flex flex-col items-start gap-5 rounded-2xl p-8 ring-1"
          >
            <span className="bg-forest-700 flex size-14 items-center justify-center rounded-full text-white">
              <CircleCheck aria-hidden className="size-7" />
            </span>
            <h3 className="text-h3">{t.success.title}</h3>
            <p className="text-ink-700">{t.success.text}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={sentLink} variant="whatsapp" external>
                <WhatsAppIcon /> {t.success.retry}
              </ButtonLink>
              <Button
                variant="outline"
                onClick={() => {
                  reset();
                  setSentLink(null);
                }}
              >
                <RotateCcw /> {t.success.reset}
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-5 sm:grid-cols-2"
            aria-describedby="form-note"
          >
            <FormField label={t.fields.name.label} required error={errors.name?.message}>
              {(f) => (
                <Input
                  {...f}
                  {...register("name")}
                  placeholder={t.fields.name.placeholder}
                  autoComplete="name"
                />
              )}
            </FormField>
            <FormField
              label={t.fields.phone.label}
              required
              hint={t.fields.phone.hint}
              error={errors.phone?.message}
            >
              {(f) => (
                <Input
                  {...f}
                  {...register("phone")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={t.fields.phone.placeholder}
                />
              )}
            </FormField>
            <FormField label={t.fields.age.label} required error={errors.age?.message}>
              {(f) => (
                <Input
                  {...f}
                  {...register("age")}
                  inputMode="numeric"
                  maxLength={3}
                  placeholder={t.fields.age.placeholder}
                />
              )}
            </FormField>
            <FormField label={t.fields.date.label} required error={errors.date?.message}>
              {(f) => <Input {...f} {...register("date")} type="date" min={minDate} />}
            </FormField>
            <FormField
              label={t.fields.time.label}
              required
              error={errors.time?.message}
              className="sm:col-span-2"
            >
              {(f) => (
                <Select {...f} {...register("time")}>
                  <option value="" disabled>
                    {t.fields.time.placeholder}
                  </option>
                  {t.timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot} (Pakistan time)
                    </option>
                  ))}
                </Select>
              )}
            </FormField>
            <FormField
              label={t.fields.details.label}
              required
              hint={t.fields.details.hint}
              error={errors.details?.message}
              className="sm:col-span-2"
            >
              {(f) => (
                <Textarea
                  {...f}
                  {...register("details")}
                  rows={5}
                  maxLength={1000}
                  placeholder={t.fields.details.placeholder}
                />
              )}
            </FormField>

            <div className="flex flex-col gap-4 sm:col-span-2">
              <Button
                type="submit"
                variant="whatsapp"
                size="lg"
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                <WhatsAppIcon /> {t.submit}
              </Button>
              <p id="form-note" className="text-ink-500 flex gap-2 text-sm">
                <Info aria-hidden className="text-gold-700 mt-0.5 size-4 shrink-0" />
                {t.note}
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
