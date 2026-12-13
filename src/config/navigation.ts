/**
 * Route map for the site. Labels live in src/content/<locale>/layout.ts
 * so they can be translated; hrefs stay the same for every language.
 */
export const routes = {
  home: "/",
  about: "/about",
  homeopathy: "/about-homeopathy",
  consultation: "/online-consultation",
  concerns: "/health-concerns",
  book: "/book-appointment",
  faq: "/faq",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms",
} as const;

export type RouteKey = keyof typeof routes;

/** Order of links in the main navigation. */
export const mainNav: RouteKey[] = [
  "home",
  "about",
  "homeopathy",
  "consultation",
  "concerns",
  "faq",
  "contact",
];

export const footerExplore: RouteKey[] = ["about", "homeopathy", "consultation", "concerns"];
export const footerPatients: RouteKey[] = ["book", "faq", "contact", "privacy", "terms"];
