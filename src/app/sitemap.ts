import type { MetadataRoute } from "next";
import { tools } from "@/application/constants/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://100x.tools";

  const toolPages = tools.map((tool) => ({
    url: `${baseUrl}${tool.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...toolPages,
  ];
}
