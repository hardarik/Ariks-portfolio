import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // [PLACEHOLDER] — Replace with your actual domain
  const baseUrl = "https://ariksaha.vercel.app";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
