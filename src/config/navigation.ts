/**
 * Route map for the site. Labels live in src/content/<locale>/layout.ts
 * so they can be translated; hrefs stay the same for every language.
 */
export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  contact: "/contact",
} as const;

/** In-page anchors used by buttons and footer links. */
export const anchors = {
  book: "/contact#book",
  privacy: "/contact#privacy",
  disclaimer: "/services#disclaimer",
  faq: "/#faq",
  understanding: "/services#understanding-homeopathy",
} as const;

export type RouteKey = keyof typeof routes;

/** Order of links in the main navigation. */
export const mainNav: RouteKey[] = ["home", "about", "services", "contact"];
