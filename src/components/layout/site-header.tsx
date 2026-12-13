import { mainNav, routes } from "@/config/navigation";
import { getContent } from "@/content";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/whatsapp";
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
      bookHref={routes.book}
      bookLabel={common.bookAppointment}
      whatsappHref={whatsappLink(defaultWhatsappMessage)}
      whatsappLabel={common.bookOnWhatsapp}
      labels={{
        nav: layout.mainNavLabel,
        open: layout.openMenu,
        close: layout.closeMenu,
      }}
    />
  );
}
