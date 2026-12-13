import Link from "next/link";
import { Clock, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { anchors, mainNav, routes } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { callLink, defaultWhatsappMessage, whatsappLink } from "@/lib/whatsapp";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-gold-300 font-sans text-xs font-semibold tracking-[0.2em] uppercase">
      {children}
    </h2>
  );
}

const linkClass = "text-sage-200 transition-colors duration-200 hover:text-white";

export function SiteFooter() {
  const { layout, common } = getContent();
  const { footer, routeLabels } = layout;
  const { consultation, contact } = siteConfig;
  const year = new Date().getFullYear();

  const patientLinks = [
    { href: anchors.book, label: footer.links.book },
    { href: anchors.faq, label: footer.links.faq },
    { href: anchors.understanding, label: footer.links.understanding },
    { href: anchors.privacy, label: footer.links.privacy },
    { href: anchors.disclaimer, label: footer.links.disclaimer },
  ];

  return (
    <footer className="bg-forest-900 text-sage-200 relative overflow-hidden">
      <div
        aria-hidden
        className="bg-forest-700/40 pointer-events-none absolute -end-32 -top-40 size-[28rem] rounded-full blur-3xl"
      />
      <Container size="wide" className="relative pt-16 pb-28 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${siteConfig.name}, home`} className="inline-block">
              <Logo tone="white" />
            </Link>
            <p className="text-sage-200/90 mt-6 max-w-sm leading-relaxed">{footer.about}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <FooterHeading>{footer.pages}</FooterHeading>
              <ul className="mt-5 flex flex-col gap-3">
                {mainNav.map((key) => (
                  <li key={key}>
                    <Link href={routes[key]} className={linkClass}>
                      {routeLabels[key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <FooterHeading>{footer.patients}</FooterHeading>
              <ul className="mt-5 flex flex-col gap-3">
                {patientLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-4">
            <div className="rounded-card border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <FooterHeading>{footer.consultation}</FooterHeading>
              <dl className="mt-5 flex flex-col gap-4 text-sm">
                {consultation.hours ? (
                  <div className="flex gap-3">
                    <Clock aria-hidden className="text-gold-300 mt-0.5 size-4 shrink-0" />
                    <div>
                      <dt className="text-sage-300">{footer.hoursLabel}</dt>
                      <dd className="font-semibold text-white">
                        {consultation.hours}{" "}
                        <span className="text-sage-300 font-normal">({consultation.timeZone})</span>
                      </dd>
                      <dd className="text-sage-300">{common.byCallOnlineOnly}</dd>
                    </div>
                  </div>
                ) : null}
                <div className="flex gap-3">
                  <WhatsAppIcon className="text-gold-300 mt-0.5 size-4 shrink-0" />
                  <div>
                    <dt className="text-sage-300">{footer.whatsappLabel}</dt>
                    <dd>
                      <a
                        href={whatsappLink(defaultWhatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-white underline-offset-4 hover:underline"
                      >
                        {contact.whatsappDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone aria-hidden className="text-gold-300 mt-0.5 size-4 shrink-0" />
                  <div>
                    <dt className="text-sage-300">{footer.callLabel}</dt>
                    <dd>
                      <a
                        href={callLink}
                        className="font-semibold text-white underline-offset-4 hover:underline"
                      >
                        {contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-sage-300/90 max-w-4xl text-xs leading-relaxed">
            {common.medicalDisclaimer}
          </p>
          <p className="text-sage-300/80 mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs">
            <span>
              © {year} {siteConfig.name}. {footer.rights}
            </span>
            <span aria-hidden>·</span>
            <span>{footer.photoCredit}</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
