import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Internal deploy health check, not a page.
      disallow: "/_deploy/",
    },
    sitemap: "https://tatsuobeef.co.id/sitemap.xml",
    host: "https://tatsuobeef.co.id",
  };
}
