import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://claimflow-prototype.vercel.app";
  const lastModified = new Date("2026-12-10");

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/brand`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
