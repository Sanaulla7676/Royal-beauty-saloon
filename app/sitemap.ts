import type { MetadataRoute } from "next"
export const dynamic = "force-static"


const siteUrl = "https://sanaulla7676.github.io/pallkhi"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: siteUrl + "/",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: siteUrl + "/privacy/",
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: siteUrl + "/terms/",
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ]
}