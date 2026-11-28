import type { MetadataRoute } from "next";
import { COMMODITIES } from "@/data/products";

const BASE_URL = "https://greenpowerge.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/import-supply",
    "/quality",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const commodityRoutes = COMMODITIES.map((item) => ({
    url: `${BASE_URL}/products/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: item.category === "flagship" ? 0.9 : 0.75,
  }));

  return [...staticRoutes, ...commodityRoutes];
}
