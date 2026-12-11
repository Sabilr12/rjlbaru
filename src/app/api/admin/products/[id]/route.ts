import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { translateIdToEn } from "@/lib/translate";
import { productSchema } from "@/lib/validators";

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

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
    },
  });

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ product });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await params;

  try {
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const nextSlug = d.slug || existing.slug;

    if (nextSlug !== existing.slug) {
      const slugConflict = await prisma.product.findUnique({
        where: { slug: nextSlug },
      });
      if (slugConflict) {
        return NextResponse.json(
          { error: "Slug sudah dipakai produk lain." },
          { status: 409 }
        );
      }
    }

    const [nameEn, shortDescEn, descriptionEn, leadTimeEn, customOptionsEn, featuresEn] =
      await Promise.all([
        d.nameId !== existing.nameId || !existing.nameEn.trim()
          ? translateIdToEn(d.nameId)
          : Promise.resolve(d.nameEn?.trim() || existing.nameEn),
        d.shortDescId !== existing.shortDescId || !existing.shortDescEn.trim()
          ? translateIdToEn(d.shortDescId)
          : Promise.resolve(d.shortDescEn?.trim() || existing.shortDescEn),
        d.descriptionId !== existing.descriptionId || !existing.descriptionEn.trim()
          ? translateIdToEn(d.descriptionId)
          : Promise.resolve(d.descriptionEn?.trim() || existing.descriptionEn),
        d.leadTimeId !== existing.leadTimeId || !existing.leadTimeEn.trim()
          ? translateIdToEn(d.leadTimeId)
          : Promise.resolve(d.leadTimeEn?.trim() || existing.leadTimeEn),
        d.customOptionsId !== existing.customOptionsId || !existing.customOptionsEn.trim()
          ? translateIdToEn(d.customOptionsId)
          : Promise.resolve(d.customOptionsEn?.trim() || existing.customOptionsEn),
        d.featuresEn && d.featuresEn.length > 0
          ? Promise.resolve(d.featuresEn)
          : Promise.all((d.featuresId || []).map((f) => translateIdToEn(f))),
      ]);

    const updated = await prisma.$transaction(async (tx) => {
      if (d.images) {
        await tx.productImage.deleteMany({ where: { productId: id } });
      }

      return tx.product.update({
        where: { id },
        data: {
          slug: nextSlug,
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
          ...(d.images
            ? {
                images: {
                  create: d.images.map((img, idx) => ({
                    url: img.url,
                    altId: img.altId,
                    altEn: img.altEn,
                    sortOrder: img.sortOrder ?? idx,
                    isPrimary: img.isPrimary ?? idx === 0,
                  })),
                },
              }
            : {}),
        },
        include: { images: true, category: true },
      });
    });

    revalidateCatalogPaths(existing.slug);
    revalidateCatalogPaths(updated.slug);
    return NextResponse.json({ product: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal update produk." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await params;
  try {
    const deleted = await prisma.product.delete({ where: { id } });
    revalidateCatalogPaths(deleted.slug);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
}
