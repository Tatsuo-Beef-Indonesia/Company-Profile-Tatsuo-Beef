import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { articles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://tatsuobeef.co.id",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://tatsuobeef.co.id/produk",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://tatsuobeef.co.id/distribusi",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://tatsuobeef.co.id/tentang",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://tatsuobeef.co.id/kontak",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://tatsuobeef.co.id/artikel",
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...articles.map(({ slug, publishedAt }) => ({
      url: `https://tatsuobeef.co.id/artikel/${slug}`,
      lastModified: publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...products.map(({ slug }) => ({
      url: `https://tatsuobeef.co.id/produk/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
