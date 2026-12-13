import { MessageCircle } from "lucide-react";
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
      className="group rounded-pill bg-forest-700 shadow-lift ease-gentle hover:bg-forest-600 fixed end-4 bottom-4 z-30 flex items-center gap-0 p-3.5 text-white ring-4 ring-white/70 transition-all duration-300 hover:gap-2.5 hover:pe-5 focus-visible:gap-2.5 focus-visible:pe-5 motion-safe:animate-[float-in_0.6s_ease-out_0.8s_both] sm:end-6 sm:bottom-6"
    >
      <span className="relative flex">
        <MessageCircle aria-hidden className="text-whatsapp size-6" />
        <span
          aria-hidden
          className="bg-gold-300 ring-forest-700 absolute -end-0.5 -top-0.5 size-2.5 rounded-full ring-2"
        />
      </span>
      <span className="ease-gentle max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40 group-focus-visible:max-w-40">
        {layout.floatingWhatsapp.label}
      </span>
    </a>
  );
}
