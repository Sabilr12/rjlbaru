import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { clientSchema } from "@/lib/validators";

function revalidateClientPages() {
  revalidatePath("/id/klien");
  revalidatePath("/en/clients");
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await params;
  try {
    const parsed = clientSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data client tidak valid." },
        { status: 400 }
      );
    }
    const client = await prisma.client.update({
      where: { id },
      data: parsed.data,
    });
    revalidateClientPages();
    return NextResponse.json({ client });
  } catch {
    return NextResponse.json(
      { error: "Client tidak ditemukan." },
      { status: 404 }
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
    await prisma.client.delete({ where: { id } });
    revalidateClientPages();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Client tidak ditemukan." },
      { status: 404 }
    );
  }
}
