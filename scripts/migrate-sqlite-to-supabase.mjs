import fs from "node:fs/promises";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { PrismaClient } from "@prisma/client";

if (typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(".env");
  } catch {
    // .env may already be injected by environment
  }
}

const prisma = new PrismaClient();

const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "")
  .trim()
  .replace(/\/$/, "");
const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
const bucket = (process.env.SUPABASE_STORAGE_BUCKET || "media").trim() || "media";
const uploadRoot = path.resolve(process.cwd(), process.env.UPLOAD_DIR || "./uploads");
const sqlitePath = path.resolve(process.cwd(), "prisma/dev.db");

const uploadedUrlCache = new Map();

function mimeForExt(ext) {
  switch (ext.toLowerCase()) {
    case ".webp":
      return "image/webp";
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".mp4":
      return "video/mp4";
    case ".webm":
      return "video/webm";
    default:
      return "application/octet-stream";
  }
}

async function ensureBucket() {
  if (!supabaseUrl || !serviceRoleKey) return;
  await fetch(`${supabaseUrl}/storage/v1/bucket`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceRoleKey}`,
      apikey: serviceRoleKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: bucket, name: bucket, public: true }),
  });
}

async function migrateLocalMediaUrl(rawUrl) {
  if (!rawUrl || !rawUrl.startsWith("/api/media/")) return rawUrl || "";
  if (uploadedUrlCache.has(rawUrl)) return uploadedUrlCache.get(rawUrl);
  if (!supabaseUrl || !serviceRoleKey) return rawUrl;

  let localRel = "";
  let storagePath = "";

  if (rawUrl.startsWith("/api/media/hero/")) {
    const file = path.basename(rawUrl);
    localRel = path.join("hero", file);
    storagePath = `hero/${file}`;
  } else if (rawUrl.startsWith("/api/media/video/")) {
    const file = path.basename(rawUrl);
    localRel = path.join("videos", file);
    storagePath = `videos/${file}`;
  } else {
    const file = path.basename(rawUrl);
    localRel = path.join("products", file);
    storagePath = `products/${file}`;
  }

  const fullPath = path.join(uploadRoot, localRel);
  try {
    const data = await fs.readFile(fullPath);
    const endpoint = `${supabaseUrl}/storage/v1/object/${bucket}/${storagePath}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${serviceRoleKey}`,
        apikey: serviceRoleKey,
        "Content-Type": mimeForExt(path.extname(fullPath)),
        "x-upsert": "true",
      },
      body: new Uint8Array(data),
    });

    if (!res.ok) {
      const msg = await res.text().catch(() => "");
      console.warn(`Upload media gagal (${localRel}): ${res.status} ${msg}`);
      return rawUrl;
    }

    const publicUrl = `${supabaseUrl}/storage/v1/object/public/${bucket}/${storagePath}`;
    uploadedUrlCache.set(rawUrl, publicUrl);
    return publicUrl;
  } catch {
    console.warn(`File lokal tidak ditemukan (${fullPath}), mempertahankan URL: ${rawUrl}`);
    return rawUrl;
  }
}

async function main() {
  if (!process.env.DATABASE_URL?.startsWith("postgres")) {
    throw new Error("DATABASE_URL di .env harus diisi connection string PostgreSQL Supabase.");
  }

  await ensureBucket();
  const db = new DatabaseSync(sqlitePath, { readOnly: true });

  const admins = db.prepare('SELECT * FROM "AdminUser"').all();
  for (const a of admins) {
    await prisma.adminUser.upsert({
      where: { email: a.email },
      update: { name: a.name, passwordHash: a.passwordHash, role: a.role },
      create: {
        id: a.id,
        email: a.email,
        name: a.name,
        passwordHash: a.passwordHash,
        role: a.role,
      },
    });
  }
  console.log(`AdminUser selesai: ${admins.length}`);

  const categories = db.prepare('SELECT * FROM "Category"').all();
  for (const c of categories) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: {
        nameId: c.nameId,
        nameEn: c.nameEn,
        descriptionId: c.descriptionId ?? "",
        descriptionEn: c.descriptionEn ?? "",
        sortOrder: Number(c.sortOrder || 0),
        showOnHome: Boolean(c.showOnHome),
      },
      create: {
        id: c.id,
        slug: c.slug,
        nameId: c.nameId,
        nameEn: c.nameEn,
        descriptionId: c.descriptionId ?? "",
        descriptionEn: c.descriptionEn ?? "",
        sortOrder: Number(c.sortOrder || 0),
        showOnHome: Boolean(c.showOnHome),
      },
    });
  }
  console.log(`Category selesai: ${categories.length}`);

  const products = db.prepare('SELECT * FROM "Product"').all();
  for (const p of products) {
    const nextVideoUrl = await migrateLocalMediaUrl(p.videoUrl || "");
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        categoryId: p.categoryId,
        nameId: p.nameId,
        nameEn: p.nameEn,
        shortDescId: p.shortDescId,
        shortDescEn: p.shortDescEn,
        descriptionId: p.descriptionId,
        descriptionEn: p.descriptionEn,
        fabric: p.fabric,
        gsm: p.gsm,
        standardCode: p.standardCode || "",
        colorsJson: p.colorsJson || "[]",
        sizesJson: p.sizesJson || "[]",
        featuresIdJson: p.featuresIdJson || "[]",
        featuresEnJson: p.featuresEnJson || "[]",
        moq: p.moq,
        leadTimeId: p.leadTimeId,
        leadTimeEn: p.leadTimeEn,
        customOptionsId: p.customOptionsId,
        customOptionsEn: p.customOptionsEn,
        priceIdr: p.priceIdr ?? null,
        discountPercent: Number(p.discountPercent || 0),
        promoLabel: p.promoLabel || "",
        videoUrl: nextVideoUrl,
        show3D: Boolean(p.show3D),
        default3DColor: p.default3DColor || "#E85D04",
        status: p.status || "draft",
        featured: Boolean(p.featured),
      },
      create: {
        id: p.id,
        slug: p.slug,
        categoryId: p.categoryId,
        nameId: p.nameId,
        nameEn: p.nameEn,
        shortDescId: p.shortDescId,
        shortDescEn: p.shortDescEn,
        descriptionId: p.descriptionId,
        descriptionEn: p.descriptionEn,
        fabric: p.fabric,
        gsm: p.gsm,
        standardCode: p.standardCode || "",
        colorsJson: p.colorsJson || "[]",
        sizesJson: p.sizesJson || "[]",
        featuresIdJson: p.featuresIdJson || "[]",
        featuresEnJson: p.featuresEnJson || "[]",
        moq: p.moq,
        leadTimeId: p.leadTimeId,
        leadTimeEn: p.leadTimeEn,
        customOptionsId: p.customOptionsId,
        customOptionsEn: p.customOptionsEn,
        priceIdr: p.priceIdr ?? null,
        discountPercent: Number(p.discountPercent || 0),
        promoLabel: p.promoLabel || "",
        videoUrl: nextVideoUrl,
        show3D: Boolean(p.show3D),
        default3DColor: p.default3DColor || "#E85D04",
        status: p.status || "draft",
        featured: Boolean(p.featured),
      },
    });
  }
  console.log(`Product selesai: ${products.length}`);

  const images = db.prepare('SELECT * FROM "ProductImage"').all();
  for (const img of images) {
    const nextUrl = await migrateLocalMediaUrl(img.url);
    await prisma.productImage.upsert({
      where: { id: img.id },
      update: {
        productId: img.productId,
        url: nextUrl,
        altId: img.altId || "",
        altEn: img.altEn || "",
        sortOrder: Number(img.sortOrder || 0),
        isPrimary: Boolean(img.isPrimary),
      },
      create: {
        id: img.id,
        productId: img.productId,
        url: nextUrl,
        altId: img.altId || "",
        altEn: img.altEn || "",
        sortOrder: Number(img.sortOrder || 0),
        isPrimary: Boolean(img.isPrimary),
      },
    });
  }
  console.log(`ProductImage selesai: ${images.length}`);

  const clients = db.prepare('SELECT * FROM "Client"').all();
  for (const cl of clients) {
    const existing = await prisma.client.findUnique({ where: { id: cl.id } });
    if (!existing) {
      await prisma.client.create({
        data: {
          id: cl.id,
          name: cl.name,
          sector: cl.sector || "",
          city: cl.city || "",
          contactName: cl.contactName || "",
          phone: cl.phone || "",
          email: cl.email || "",
          notes: cl.notes || "",
          logoUrl: cl.logoUrl || "",
          showPublic: Boolean(cl.showPublic),
          sortOrder: Number(cl.sortOrder || 0),
        },
      });
    }
  }
  console.log(`Client selesai: ${clients.length}`);

  const heroSlides = db.prepare('SELECT * FROM "HeroSlide"').all();
  for (const h of heroSlides) {
    const nextUrl = await migrateLocalMediaUrl(h.imageUrl);
    await prisma.heroSlide.upsert({
      where: { id: h.id },
      update: {
        imageUrl: nextUrl,
        alt: h.alt || "",
        sortOrder: Number(h.sortOrder || 0),
      },
      create: {
        id: h.id,
        imageUrl: nextUrl,
        alt: h.alt || "",
        sortOrder: Number(h.sortOrder || 0),
      },
    });
  }
  console.log(`HeroSlide selesai: ${heroSlides.length}`);

  db.close();
  await prisma.$disconnect();
  console.log("Migrasi SQLite -> Supabase selesai!");
}

main().catch(async (err) => {
  console.error("Migrasi gagal:", err);
  await prisma.$disconnect();
  process.exit(1);
});
