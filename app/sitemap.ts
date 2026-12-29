import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/products/bsm",
    "/products/sentinll",
    "/products/bubll-command",
    "/products/ibos",
    "/solutions",
    "/features",
    "/industries",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
  ];

  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/products") ? 0.9 : 0.8,
  }));
}
