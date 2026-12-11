import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { translateIdToEn } from "@/lib/translate";
import { productSchema } from "@/lib/validators";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function createUniqueProductSlug(raw: string): Promise<string> {
  const base = slugify(raw) || `produk-${Date.now()}`;
  let candidate = base;
  let suffix = 2;
  while (await prisma.product.findUnique({ where: { slug: candidate } })) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}

function revalidateCatalogPaths(slug?: string) {
  revalidatePath("/id");
  revalidatePath("/en");
  revalidatePath("/id/produk");
  revalidatePath("/en/products");
  if (slug) {
    revalidatePath(`/id/produk/${slug}`);
    revalidatePath(`/en/products/${slug}`);
  }
}

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  const products = await prisma.product.findMany({
    orderBy: [{ updatedAt: "desc" }],
    include: {
      category: true,
      images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
    },
  });

  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data produk tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const uniqueSlug = await createUniqueProductSlug(d.slug || d.nameId);

    const [nameEn, shortDescEn, descriptionEn, leadTimeEn, customOptionsEn, featuresEn] =
      await Promise.all([
        d.nameEn?.trim() ? Promise.resolve(d.nameEn.trim()) : translateIdToEn(d.nameId),
        d.shortDescEn?.trim()
          ? Promise.resolve(d.shortDescEn.trim())
          : translateIdToEn(d.shortDescId),
        d.descriptionEn?.trim()
          ? Promise.resolve(d.descriptionEn.trim())
          : translateIdToEn(d.descriptionId),
        d.leadTimeEn?.trim()
          ? Promise.resolve(d.leadTimeEn.trim())
          : translateIdToEn(d.leadTimeId),
        d.customOptionsEn?.trim()
          ? Promise.resolve(d.customOptionsEn.trim())
          : translateIdToEn(d.customOptionsId),
        d.featuresEn && d.featuresEn.length > 0
          ? Promise.resolve(d.featuresEn)
          : Promise.all((d.featuresId || []).map((f) => translateIdToEn(f))),
      ]);

    const images = d.images || [];
    const created = await prisma.product.create({
      data: {
        slug: uniqueSlug,
        categoryId: d.categoryId,
        nameId: d.nameId,
        nameEn,
        shortDescId: d.shortDescId,
        shortDescEn,
        descriptionId: d.descriptionId,
        descriptionEn,
        fabric: d.fabric,
        gsm: d.gsm,
        standardCode: d.standardCode,
        colorsJson: JSON.stringify(d.colors),
        sizesJson: JSON.stringify(d.sizes),
        featuresIdJson: JSON.stringify(d.featuresId),
        featuresEnJson: JSON.stringify(featuresEn),
        moq: d.moq,
        leadTimeId: d.leadTimeId,
        leadTimeEn,
        customOptionsId: d.customOptionsId,
        customOptionsEn,
        priceIdr: d.priceIdr ?? null,
        discountPercent: d.discountPercent,
        promoLabel: d.promoLabel,
        videoUrl: d.videoUrl,
        show3D: d.show3D,
        default3DColor: d.default3DColor,
        status: d.status,
        featured: d.featured,
        images: {
          create: images.map((img, idx) => ({
            url: img.url,
            altId: img.altId,
            altEn: img.altEn,
            sortOrder: img.sortOrder ?? idx,
            isPrimary: img.isPrimary ?? idx === 0,
          })),
        },
      },
      include: { images: true, category: true },
    });

    revalidateCatalogPaths(created.slug);
    return NextResponse.json({ product: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menyimpan produk." },
      { status: 500 }
    );
  }
}
