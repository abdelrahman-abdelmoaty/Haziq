import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/_next/", "/dashboard/private/"],
      },
      {
        userAgent: "*",
        allow: "/api/og",
      },
    ],
    sitemap: "https://haziq.app/sitemap.xml",
  };
}
