import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Email tidak valid").max(160),
  password: z.string().min(6, "Kata sandi minimal 6 karakter").max(128),
});

export const categorySchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug kategori minimal 2 karakter")
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug hanya boleh huruf kecil, angka, dan tanda hubung"),
  nameId: z.string().trim().min(2, "Nama kategori minimal 2 karakter").max(120),
  nameEn: z.string().trim().max(120).optional().default(""),
  descriptionId: z.string().trim().max(500).optional().default(""),
  descriptionEn: z.string().trim().max(500).optional().default(""),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  showOnHome: z.boolean().optional().default(false),
});

export const categoryPatchSchema = categorySchema.partial();

export const productColorSchema = z.object({
  name: z.string().trim().min(1).max(60),
  hex: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Format warna harus hex #RRGGBB"),
});

export const productImageInputSchema = z.object({
  url: z.string().trim().min(1).max(400),
  altId: z.string().trim().max(200).optional().default(""),
  altEn: z.string().trim().max(200).optional().default(""),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  isPrimary: z.boolean().default(false),
});

export const productSchema = z.object({
  slug: z
    .string()
    .trim()
    .max(120)
    .regex(/^([a-z0-9-]+)?$/, "Slug hanya boleh huruf kecil, angka, dan tanda hubung")
    .optional()
    .default(""),
  categoryId: z.string().trim().min(1, "Kategori wajib dipilih"),
  nameId: z.string().trim().min(1, "Nama Produk wajib diisi").max(160),
  nameEn: z.string().trim().max(160).optional().default(""),
  shortDescId: z.string().trim().max(400).optional().default(""),
  shortDescEn: z.string().trim().max(400).optional().default(""),
  descriptionId: z.string().trim().max(4000).optional().default(""),
  descriptionEn: z.string().trim().max(4000).optional().default(""),
  fabric: z.string().trim().max(160).optional().default(""),
  gsm: z.string().trim().max(60).optional().default(""),
  standardCode: z.string().trim().max(160).optional().default(""),
  colors: z.array(productColorSchema).max(12).default([]),
  sizes: z.array(z.string().trim().min(1).max(16)).max(16).default([]),
  featuresId: z.array(z.string().trim().min(1).max(240)).max(20).default([]),
  featuresEn: z.array(z.string().trim().min(1).max(240)).max(20).default([]),
  moq: z.string().trim().max(80).optional().default(""),
  leadTimeId: z.string().trim().max(160).optional().default(""),
  leadTimeEn: z.string().trim().max(160).optional().default(""),
  customOptionsId: z.string().trim().max(500).optional().default(""),
  customOptionsEn: z.string().trim().max(500).optional().default(""),
  priceIdr: z.coerce.number().int().min(0).max(1_000_000_000).nullable().optional(),
  discountPercent: z.coerce.number().int().min(0).max(100).default(0),
  promoLabel: z.string().trim().max(60).optional().default(""),
  videoUrl: z
    .string()
    .trim()
    .max(400)
    .refine(
      (v) =>
        v === "" ||
        /^\/api\/media\/video\/[0-9a-f-]+\.(mp4|webm)$/i.test(v) ||
        /^https:\/\/[^\s]+\.(mp4|webm)(\?.*)?$/i.test(v),
      "Video tidak valid"
    )
    .optional()
    .default(""),
  show3D: z.boolean().default(false),
  default3DColor: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .default("#E85D04"),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  featured: z.boolean().default(false),
  allowIncompleteEn: z.boolean().optional().default(false),
  images: z.array(productImageInputSchema).max(12).optional(),
});

export const clientSchema = z.object({
  name: z.string().trim().min(2, "Nama client minimal 2 karakter").max(160),
  sector: z.string().trim().max(120).optional().default(""),
  city: z.string().trim().max(120).optional().default(""),
  contactName: z.string().trim().max(120).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  email: z
    .string()
    .trim()
    .max(160)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Email tidak valid")
    .optional()
    .default(""),
  notes: z.string().trim().max(1000).optional().default(""),
  logoUrl: z.string().trim().max(400).optional().default(""),
  showPublic: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const heroSlideInputSchema = z.object({
  imageUrl: z
    .string()
    .trim()
    .min(1, "URL gambar hero wajib diisi")
    .max(400)
    .refine(
      (v) =>
        v.startsWith("/hero/") ||
        v.startsWith("/api/media/hero/") ||
        v.startsWith("/api/media/") ||
        v.startsWith("https://"),
      "URL gambar hero tidak valid"
    ),
  alt: z.string().trim().max(200).optional().default(""),
});

export const heroSlidesUpdateSchema = z.object({
  slides: z
    .array(heroSlideInputSchema)
    .min(1, "Minimal harus ada 1 foto hero.")
    .max(10, "Maksimal 10 foto hero."),
});
