import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { categoryPatchSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await params;
  try {
    const body = await request.json();
    const parsed = categoryPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data kategori tidak valid." },
        { status: 400 }
      );
    }

    const category = await prisma.category.update({
      where: { id },
      data: {
        ...parsed.data,
        ...(parsed.data.nameId !== undefined
          ? { nameEn: parsed.data.nameEn?.trim() || parsed.data.nameId }
          : {}),
      },
    });

    revalidatePath("/admin/categories");
    revalidatePath("/id");
    revalidatePath("/en");
    revalidatePath("/id/produk");
    revalidatePath("/en/products");
    return NextResponse.json({ category });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengubah kategori." },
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
    const count = await prisma.product.count({ where: { categoryId: id } });
    if (count > 0) {
      return NextResponse.json(
        { error: "Kategori masih memiliki produk. Pindahkan produk terlebih dahulu." },
        { status: 400 }
      );
    }
    await prisma.category.delete({ where: { id } });
    revalidatePath("/admin/categories");
    revalidatePath("/id");
    revalidatePath("/en");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Kategori tidak ditemukan." },
      { status: 404 }
    );
  }
}
