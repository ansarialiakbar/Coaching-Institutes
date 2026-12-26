import type { MetadataRoute } from "next";
import { instituteData } from "@/data/institute";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = instituteData.siteUrl.replace(/\/$/, "");

  // In demo mode, block all crawlers so placeholder institute details never appear on Google.
  if (instituteData.isDemoMode) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
