import type { MetadataRoute } from "next";
import { mainNav, routes } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return mainNav.map((key) => ({
    url: `${siteConfig.url}${routes[key] === "/" ? "" : routes[key]}`,
    changeFrequency: "monthly",
    priority: key === "home" ? 1 : 0.8,
  }));
}
