import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // [PLACEHOLDER] — Replace with your actual domain
  const baseUrl = "https://ariksaha.vercel.app";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
