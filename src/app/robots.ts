import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/brand"],
        disallow: [
          "/dashboard",
          "/projects",
          "/claims",
          "/documents",
          "/payments",
          "/retention",
          "/reports",
          "/settings",
        ],
      },
    ],
    sitemap: "https://claimflow-prototype.vercel.app/sitemap.xml",
    host: "https://claimflow-prototype.vercel.app",
  };
}
