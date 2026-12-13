import { CalendarCheck, Phone } from "lucide-react";
import { ButtonLink, type ButtonSize } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { anchors } from "@/config/navigation";
import { getContent } from "@/content";
import { callLink, defaultWhatsappMessage, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface ActionButtonsProps {
  size?: ButtonSize;
  tone?: "light" | "dark";
  showCall?: boolean;
  showBook?: boolean;
  className?: string;
}

/** The three main actions: Book Consultation, Chat on WhatsApp and Call Now. */
export function ActionButtons({
  size = "lg",
  tone = "light",
  showCall = false,
  showBook = true,
  className,
}: ActionButtonsProps) {
  const { common } = getContent();
  const dark = tone === "dark";
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {showBook ? (
        <ButtonLink href={anchors.book} size={size} variant={dark ? "light" : "primary"}>
          <CalendarCheck /> {common.bookConsultation}
        </ButtonLink>
      ) : null}
      <ButtonLink
        href={whatsappLink(defaultWhatsappMessage)}
        size={size}
        variant="whatsapp"
        external
      >
        <WhatsAppIcon /> {common.chatOnWhatsapp}
      </ButtonLink>
      {showCall ? (
        <ButtonLink href={callLink} size={size} variant={dark ? "outlineLight" : "outline"}>
          <Phone /> {common.callNow}
        </ButtonLink>
      ) : null}
    </div>
  );
}
