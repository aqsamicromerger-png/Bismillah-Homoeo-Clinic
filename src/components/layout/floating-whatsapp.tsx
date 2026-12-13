import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { getContent } from "@/content";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/whatsapp";

/** Always-visible WhatsApp shortcut. Expands to show its label on hover or focus. */
export function FloatingWhatsApp() {
  const { layout } = getContent();
  return (
    <a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={layout.floatingWhatsapp.ariaLabel}
      className="group rounded-pill bg-whatsapp-dark shadow-lift ease-gentle hover:bg-forest-700 fixed end-4 bottom-4 z-30 flex items-center p-3.5 text-white ring-4 ring-white/80 transition-all duration-300 hover:gap-2.5 hover:pe-5 focus-visible:gap-2.5 focus-visible:pe-5 motion-safe:animate-[float-in_0.6s_ease-out_0.8s_both] sm:end-6 sm:bottom-6"
    >
      <span
        aria-hidden
        className="rounded-pill bg-whatsapp/40 absolute inset-0 -z-10 [animation-duration:2.6s] [animation-iteration-count:4] motion-safe:animate-ping"
      />
      <WhatsAppIcon className="size-7" />
      <span className="ease-gentle max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40 group-focus-visible:max-w-40">
        {layout.floatingWhatsapp.label}
      </span>
    </a>
  );
}
