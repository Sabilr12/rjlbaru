-- ============================================================================
-- RJL Group Wearpack - Supabase PostgreSQL & Storage Setup
-- Jalankan di Supabase SQL Editor (Dashboard -> SQL Editor -> New Query)
-- atau gunakan `npx prisma db push` setelah mengisi DATABASE_URL & DIRECT_URL.
-- ============================================================================

CREATE TABLE IF NOT EXISTS "Category" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "nameId" TEXT NOT NULL,
  "nameEn" TEXT NOT NULL,
  "descriptionId" TEXT,
  "descriptionEn" TEXT,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "showOnHome" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Category_slug_key" ON "Category"("slug");

CREATE TABLE IF NOT EXISTS "Product" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "categoryId" TEXT NOT NULL,
  "nameId" TEXT NOT NULL,
  "nameEn" TEXT NOT NULL,
  "shortDescId" TEXT NOT NULL,
  "shortDescEn" TEXT NOT NULL,
  "descriptionId" TEXT NOT NULL,
  "descriptionEn" TEXT NOT NULL,
  "fabric" TEXT NOT NULL,
  "gsm" TEXT NOT NULL,
  "standardCode" TEXT NOT NULL DEFAULT '',
  "colorsJson" TEXT NOT NULL DEFAULT '[]',
  "sizesJson" TEXT NOT NULL DEFAULT '[]',
  "featuresIdJson" TEXT NOT NULL DEFAULT '[]',
  "featuresEnJson" TEXT NOT NULL DEFAULT '[]',
  "moq" TEXT NOT NULL,
  "leadTimeId" TEXT NOT NULL,
  "leadTimeEn" TEXT NOT NULL,
  "customOptionsId" TEXT NOT NULL,
  "customOptionsEn" TEXT NOT NULL,
  "priceIdr" INTEGER,
  "discountPercent" INTEGER NOT NULL DEFAULT 0,
  "promoLabel" TEXT NOT NULL DEFAULT '',
  "videoUrl" TEXT NOT NULL DEFAULT '',
  "show3D" BOOLEAN NOT NULL DEFAULT true,
  "default3DColor" TEXT NOT NULL DEFAULT '#E85D04',
  "status" TEXT NOT NULL DEFAULT 'draft',
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Product_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Product_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS "Product_slug_key" ON "Product"("slug");
CREATE INDEX IF NOT EXISTS "Product_categoryId_idx" ON "Product"("categoryId");
CREATE INDEX IF NOT EXISTS "Product_status_idx" ON "Product"("status");
CREATE INDEX IF NOT EXISTS "Product_featured_idx" ON "Product"("featured");

CREATE TABLE IF NOT EXISTS "ProductImage" (
  "id" TEXT NOT NULL,
  "productId" TEXT NOT NULL,
  "url" TEXT NOT NULL,
  "altId" TEXT NOT NULL DEFAULT '',
  "altEn" TEXT NOT NULL DEFAULT '',
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "isPrimary" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ProductImage_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "ProductImage_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "ProductImage_productId_idx" ON "ProductImage"("productId");

CREATE TABLE IF NOT EXISTS "AdminUser" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "role" TEXT NOT NULL DEFAULT 'owner',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "AdminUser_email_key" ON "AdminUser"("email");

CREATE TABLE IF NOT EXISTS "Client" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "sector" TEXT NOT NULL DEFAULT '',
  "city" TEXT NOT NULL DEFAULT '',
  "contactName" TEXT NOT NULL DEFAULT '',
  "phone" TEXT NOT NULL DEFAULT '',
  "email" TEXT NOT NULL DEFAULT '',
  "notes" TEXT NOT NULL DEFAULT '',
  "logoUrl" TEXT NOT NULL DEFAULT '',
  "showPublic" BOOLEAN NOT NULL DEFAULT false,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Client_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "Client_showPublic_idx" ON "Client"("showPublic");

CREATE TABLE IF NOT EXISTS "HeroSlide" (
  "id" TEXT NOT NULL,
  "imageUrl" TEXT NOT NULL,
  "alt" TEXT NOT NULL DEFAULT '',
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HeroSlide_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "HeroSlide_sortOrder_idx" ON "HeroSlide"("sortOrder");

-- Keamanan Row-Level Security: semua akses tabel hanya lewat server Next.js (Prisma)
ALTER TABLE "Category" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Product" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProductImage" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AdminUser" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Client" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "HeroSlide" ENABLE ROW LEVEL SECURITY;

-- Bucket Supabase Storage publik untuk foto produk, foto hero, dan video
INSERT INTO storage.buckets ("id", "name", "public")
VALUES ('media', 'media', true)
ON CONFLICT ("id") DO UPDATE SET "public" = true;

DROP POLICY IF EXISTS "Public read media bucket" ON storage.objects;
CREATE POLICY "Public read media bucket"
ON storage.objects FOR SELECT
USING (bucket_id = 'media');
