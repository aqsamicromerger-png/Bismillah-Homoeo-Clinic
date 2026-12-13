import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/whatsapp";

/** Stage 1 placeholder: confirms tokens, fonts and config. Replaced in stage 4. */
export default function HomePage() {
  const { common } = getContent();
  return (
    <div className="mx-auto flex min-h-[70dvh] max-w-3xl flex-col justify-center gap-6 px-6 py-20">
      <p className="text-gold-700 text-sm font-semibold tracking-[0.2em] uppercase">
        {common.onlineOnly}
      </p>
      <h1 className="text-display">{siteConfig.name}</h1>
      <p className="text-ink-500 text-lg">{siteConfig.tagline}</p>
      <div className="flex flex-wrap gap-3">
        <a
          href={whatsappLink(defaultWhatsappMessage)}
          className="rounded-pill bg-forest-700 hover:bg-forest-600 px-6 py-3 font-semibold text-white transition-colors"
        >
          {common.bookOnWhatsapp}
        </a>
        <span className="rounded-pill border-sage-200 text-forest-700 border bg-white px-6 py-3">
          {siteConfig.practitioner.name}, {siteConfig.practitioner.qualification}
        </span>
      </div>
    </div>
  );
}
