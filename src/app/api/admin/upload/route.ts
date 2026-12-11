import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import {
  saveSafeHeroImage,
  saveSafeProductImage,
  saveSafeProductVideo,
} from "@/lib/upload";

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File tidak ditemukan." },
        { status: 400 }
      );
    }

    const rawKind = formData.get("kind");
    const saved =
      rawKind === "video"
        ? await saveSafeProductVideo(file)
        : rawKind === "hero"
        ? await saveSafeHeroImage(file)
        : await saveSafeProductImage(file);
    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload gagal." },
      { status: 400 }
    );
  }
}
