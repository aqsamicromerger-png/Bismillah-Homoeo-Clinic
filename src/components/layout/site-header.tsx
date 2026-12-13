import { anchors, mainNav, routes } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { callLink, defaultWhatsappMessage, whatsappLink } from "@/lib/whatsapp";
import { HeaderShell, type NavItem } from "./header-shell";

/** Server wrapper: resolves copy and links, then hands them to the interactive shell. */
export function SiteHeader() {
  const { layout, common } = getContent();
  const items: NavItem[] = mainNav.map((key) => ({
    href: routes[key],
    label: layout.routeLabels[key],
  }));

  return (
    <HeaderShell
      items={items}
      topBar={layout.topBar.hours}
      phoneDisplay={siteConfig.contact.phoneDisplay}
      bookHref={anchors.book}
      callHref={callLink}
      whatsappHref={whatsappLink(defaultWhatsappMessage)}
      labels={{
        nav: layout.mainNavLabel,
        open: layout.openMenu,
        close: layout.closeMenu,
        book: common.bookConsultation,
        call: common.callNow,
        whatsapp: common.chatOnWhatsapp,
      }}
    />
  );
}
