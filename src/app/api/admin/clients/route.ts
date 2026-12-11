import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { clientSchema } from "@/lib/validators";

function revalidateClientPages() {
  revalidatePath("/id/klien");
  revalidatePath("/en/clients");
}

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  const clients = await prisma.client.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return NextResponse.json({ clients });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const parsed = clientSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data client tidak valid." },
        { status: 400 }
      );
    }
    const client = await prisma.client.create({ data: parsed.data });
    revalidateClientPages();
    return NextResponse.json({ client }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambah client." },
      { status: 500 }
    );
  }
}
