import type { MetadataRoute } from "next"

// 生成robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/", "/_next/"],
    },
    sitemap: "https://heluowenming.com/sitemap.xml",
  }
}
