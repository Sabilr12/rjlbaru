import { prisma } from "./prisma";
import { safeJsonParse, type ProductColorOption } from "./site-config";
import { translateIdToEnSync } from "./translate";
import type { AppLocale } from "@/i18n/routing";

export interface LocalizedProduct {
  id: string;
  slug: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  name: string;
  shortDesc: string;
  description: string;
  fabric: string;
  gsm: string;
  standardCode: string;
  colors: ProductColorOption[];
  sizes: string[];
  features: string[];
  moq: string;
  leadTime: string;
  customOptions: string;
  priceIdr: number | null;
  discountPercent: number;
  finalPriceIdr: number | null;
  promoLabel: string;
  videoUrl: string;
  show3D: boolean;
  default3DColor: string;
  featured: boolean;
  usedFallbackToId: boolean;
  images: Array<{
    id: string;
    url: string;
    alt: string;
    isPrimary: boolean;
  }>;
}

export interface LocalizedCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  productCount: number;
  coverImageUrl: string;
  showOnHome: boolean;
}

const CATEGORY_FALLBACK_IMAGES = [
  "/hero/foto1.jpeg",
  "/hero/foto2.jpeg",
  "/hero/foto3.jpeg",
  "/logo_tempat.png",
];

function pickLocalized(
  locale: AppLocale,
  idText: string,
  enText: string
): { value: string; fallback: boolean } {
  if (locale === "en") {
    const trimmed = enText.trim();
    if (trimmed.length > 0 && trimmed !== idText.trim()) {
      return { value: trimmed, fallback: false };
    }
    return { value: translateIdToEnSync(idText), fallback: trimmed.length === 0 };
  }
  return { value: idText, fallback: false };
}

export async function getPublishedCategories(
  locale: AppLocale
): Promise<LocalizedCategory[]> {
  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { nameId: "asc" }],
    include: {
      products: {
        where: { status: "published" },
        orderBy: [{ featured: "desc" }, { updatedAt: "desc" }],
        take: 1,
        select: {
          images: {
            orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
            take: 1,
            select: { url: true },
          },
        },
      },
      _count: {
        select: {
          products: {
            where: { status: "published" },
          },
        },
      },
    },
  });

  return categories.map((c, idx) => ({
    id: c.id,
    slug: c.slug,
    name: pickLocalized(locale, c.nameId, c.nameEn).value,
    description: pickLocalized(locale, c.descriptionId || "", c.descriptionEn || "").value,
    productCount: c._count.products,
    coverImageUrl:
      c.products[0]?.images[0]?.url ||
      CATEGORY_FALLBACK_IMAGES[idx % CATEGORY_FALLBACK_IMAGES.length],
    showOnHome: Boolean(c.showOnHome),
  }));
}

export async function getPublishedProducts(options: {
  locale: AppLocale;
  categorySlug?: string;
  search?: string;
  featuredOnly?: boolean;
}): Promise<LocalizedProduct[]> {
  const where: Record<string, unknown> = {
    status: "published",
  };

  if (options.featuredOnly) {
    where.featured = true;
  }

  if (options.categorySlug && options.categorySlug !== "all") {
    where.category = { slug: options.categorySlug };
  }

  if (options.search && options.search.trim().length > 0) {
    const q = options.search.trim();
    const isPostgres = (process.env.DATABASE_URL || "").startsWith("postgres");
    const filter = isPostgres
      ? { contains: q, mode: "insensitive" }
      : { contains: q };
    where.OR = [
      { nameId: filter },
      { nameEn: filter },
      { fabric: filter },
      { shortDescId: filter },
      { shortDescEn: filter },
    ];
  }

  const rows = await prisma.product.findMany({
    where,
    orderBy: [{ featured: "desc" }, { updatedAt: "desc" }],
    include: {
      category: true,
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
      },
    },
  });

  return rows.map((p) => formatProductForLocale(p, options.locale));
}

export async function getPublishedProductBySlug(
  slug: string,
  locale: AppLocale
): Promise<LocalizedProduct | null> {
  const product = await prisma.product.findFirst({
    where: {
      slug,
      status: "published",
    },
    include: {
      category: true,
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
      },
    },
  });

  if (!product) return null;
  return formatProductForLocale(product, locale);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function formatProductForLocale(p: any, locale: AppLocale): LocalizedProduct {
  const name = pickLocalized(locale, p.nameId, p.nameEn);
  const shortDesc = pickLocalized(locale, p.shortDescId, p.shortDescEn);
  const desc = pickLocalized(locale, p.descriptionId, p.descriptionEn);
  const leadTime = pickLocalized(locale, p.leadTimeId, p.leadTimeEn);
  const customOptions = pickLocalized(
    locale,
    p.customOptionsId,
    p.customOptionsEn
  );

  const featuresId = safeJsonParse<string[]>(p.featuresIdJson, []);
  const featuresEn = safeJsonParse<string[]>(p.featuresEnJson, []);
  const useEnFeatures = locale === "en" && featuresEn.length > 0;

  const usedFallbackToId =
    locale === "en" &&
    (name.fallback || shortDesc.fallback || desc.fallback || !useEnFeatures);

  const parsedColors = safeJsonParse<ProductColorOption[]>(p.colorsJson, []);
  const localizedColors =
    locale === "en"
      ? parsedColors.map((c) => ({ ...c, name: translateIdToEnSync(c.name) }))
      : parsedColors;

  return {
    id: p.id,
    slug: p.slug,
    categoryId: p.categoryId,
    categorySlug: p.category.slug,
    categoryName: pickLocalized(locale, p.category.nameId, p.category.nameEn).value,
    name: name.value,
    shortDesc: shortDesc.value,
    description: desc.value,
    fabric: locale === "en" ? translateIdToEnSync(p.fabric) : p.fabric,
    gsm: p.gsm,
    standardCode:
      locale === "en" && p.standardCode
        ? translateIdToEnSync(p.standardCode)
        : p.standardCode,
    colors: localizedColors,
    sizes: safeJsonParse<string[]>(p.sizesJson, []),
    features: useEnFeatures
      ? featuresEn
      : locale === "en"
      ? featuresId.map((f) => translateIdToEnSync(f))
      : featuresId,
    moq: locale === "en" ? translateIdToEnSync(p.moq) : p.moq,
    leadTime: leadTime.value,
    customOptions: customOptions.value,
    priceIdr: typeof p.priceIdr === "number" ? p.priceIdr : null,
    discountPercent: p.discountPercent || 0,
    finalPriceIdr:
      typeof p.priceIdr === "number"
        ? Math.round(p.priceIdr * (1 - (p.discountPercent || 0) / 100))
        : null,
    promoLabel:
      locale === "en" && p.promoLabel
        ? translateIdToEnSync(p.promoLabel)
        : p.promoLabel || "",
    videoUrl: p.videoUrl || "",
    show3D: Boolean(p.show3D),
    default3DColor: p.default3DColor || "#E85D04",
    featured: Boolean(p.featured),
    usedFallbackToId,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    images: (p.images || []).map((img: any) => ({
      id: img.id,
      url: img.url,
      alt:
        locale === "en" && img.altEn?.trim()
          ? img.altEn
          : img.altId || name.value,
      isPrimary: Boolean(img.isPrimary),
    })),
  };
}

export interface PublicClient {
  id: string;
  name: string;
  sector: string;
  city: string;
  logoUrl: string;
}

export async function getPublicClients(): Promise<PublicClient[]> {
  const rows = await prisma.client.findMany({
    where: { showPublic: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: { id: true, name: true, sector: true, city: true, logoUrl: true },
  });
  return rows;
}

export interface HeroSlideItem {
  id: string;
  src: string;
  alt: string;
  sortOrder: number;
}

export const DEFAULT_HERO_SLIDES: Array<{ src: string; alt: string }> = [
  { src: "/hero/foto1.jpeg", alt: "RJL Group wearpack coverall FRC" },
  { src: "/hero/foto2.jpeg", alt: "RJL Group seragam kerja safety" },
  { src: "/hero/foto3.jpeg", alt: "RJL Group produksi konveksi" },
];

interface HeroSlideRow {
  id: string;
  imageUrl: string;
  alt: string;
  sortOrder: number;
}

async function listHeroSlideRows(): Promise<HeroSlideRow[]> {
  if (typeof (prisma as unknown as { heroSlide?: unknown }).heroSlide === "object") {
    return prisma.heroSlide.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: { id: true, imageUrl: true, alt: true, sortOrder: true },
    });
  }
  return prisma.$queryRaw<HeroSlideRow[]>`
    SELECT "id", "imageUrl", "alt", "sortOrder"
    FROM "HeroSlide"
    ORDER BY "sortOrder" ASC, "createdAt" ASC
  `;
}

/**
 * Ensures HeroSlide table starts populated with the 3 default hero photos
 * when accessed for the first time in Admin.
 */
export async function ensureHeroSlidesSeeded(): Promise<HeroSlideItem[]> {
  const existing = await listHeroSlideRows();
  if (existing.length > 0) {
    return existing.map((s) => ({
      id: s.id,
      src: s.imageUrl,
      alt: s.alt,
      sortOrder: s.sortOrder,
    }));
  }

  for (let idx = 0; idx < DEFAULT_HERO_SLIDES.length; idx += 1) {
    const s = DEFAULT_HERO_SLIDES[idx];
    if (typeof (prisma as unknown as { heroSlide?: unknown }).heroSlide === "object") {
      await prisma.heroSlide.create({
        data: { imageUrl: s.src, alt: s.alt, sortOrder: idx },
      });
    } else {
      const id = `hero_${Date.now()}_${idx}`;
      await prisma.$executeRaw`
        INSERT INTO "HeroSlide" ("id", "imageUrl", "alt", "sortOrder", "createdAt", "updatedAt")
        VALUES (${id}, ${s.src}, ${s.alt}, ${idx}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
      `;
    }
  }

  const created = await listHeroSlideRows();
  return created.map((s) => ({
    id: s.id,
    src: s.imageUrl,
    alt: s.alt,
    sortOrder: s.sortOrder,
  }));
}

/**
 * Returns published hero slides for the homepage, falling back cleanly
 * to the 3 static default images if no custom slides exist in DB.
 */
export async function getHeroSlides(): Promise<Array<{ src: string; alt: string }>> {
  try {
    const rows = await listHeroSlideRows();
    if (rows.length > 0) {
      return rows.map((r) => ({
        src: r.imageUrl,
        alt: r.alt || "RJL Group wearpack coverall FRC",
      }));
    }
  } catch {
    // Fall back to default slides if table not ready
  }
  return DEFAULT_HERO_SLIDES;
}
