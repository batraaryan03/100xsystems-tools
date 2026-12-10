import type { MetadataRoute } from "next";
import { tools } from "@/application/constants/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tools.aryanbatras.com";

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/browser-ai`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/engineering`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    ...tools.map((tool) => ({
      url: `${baseUrl}${tool.href}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
