import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPairs = [
    { id: "/id", en: "/en" },
    { id: "/id/produk", en: "/en/products" },
    { id: "/id/standar-bahan", en: "/en/standards-materials" },
    { id: "/id/klien", en: "/en/clients" },
    { id: "/id/tentang-kami", en: "/en/about" },
    { id: "/id/kontak", en: "/en/contact" },
    { id: "/id/privasi", en: "/en/privacy" },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const pair of staticPairs) {
    entries.push({
      url: `${SITE_URL}${pair.id}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          id: `${SITE_URL}${pair.id}`,
          en: `${SITE_URL}${pair.en}`,
        },
      },
    });
    entries.push({
      url: `${SITE_URL}${pair.en}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          id: `${SITE_URL}${pair.id}`,
          en: `${SITE_URL}${pair.en}`,
        },
      },
    });
  }

  try {
    const products = await prisma.product.findMany({
      where: { status: "published" },
      select: { slug: true, updatedAt: true },
    });

    for (const prod of products) {
      const idUrl = `${SITE_URL}/id/produk/${prod.slug}`;
      const enUrl = `${SITE_URL}/en/products/${prod.slug}`;
      entries.push({
        url: idUrl,
        lastModified: prod.updatedAt,
        alternates: { languages: { id: idUrl, en: enUrl } },
      });
      entries.push({
        url: enUrl,
        lastModified: prod.updatedAt,
        alternates: { languages: { id: idUrl, en: enUrl } },
      });
    }
  } catch {
    // Ignore DB errors at build time if DB isn't initialized yet
  }

  return entries;
}
