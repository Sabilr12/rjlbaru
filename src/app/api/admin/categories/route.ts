import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { translateIdToEn } from "@/lib/translate";
import { categorySchema } from "@/lib/validators";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { nameId: "asc" }],
    include: { _count: { select: { products: true } } },
  });
  return NextResponse.json({ categories });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = await request.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data kategori tidak valid." },
        { status: 400 }
      );
    }

    const existing = await prisma.category.findUnique({
      where: { slug: parsed.data.slug },
    });
    if (existing) {
      return NextResponse.json(
        { error: "Slug kategori sudah digunakan." },
        { status: 409 }
      );
    }

    const [nameEn, descriptionEn] = await Promise.all([
      parsed.data.nameEn?.trim() && parsed.data.nameEn.trim() !== parsed.data.nameId.trim()
        ? Promise.resolve(parsed.data.nameEn.trim())
        : translateIdToEn(parsed.data.nameId),
      parsed.data.descriptionEn?.trim()
        ? Promise.resolve(parsed.data.descriptionEn.trim())
        : translateIdToEn(parsed.data.descriptionId || ""),
    ]);

    const category = await prisma.category.create({
      data: {
        ...parsed.data,
        nameEn,
        descriptionEn,
      },
      include: { _count: { select: { products: true } } },
    });

    revalidatePath("/admin/categories");
    revalidatePath("/admin/products/new");
    revalidatePath("/id");
    revalidatePath("/en");
    revalidatePath("/id/produk");
    revalidatePath("/en/products");
    return NextResponse.json({ category }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambah kategori." },
      { status: 500 }
    );
  }
}
