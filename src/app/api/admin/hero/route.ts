import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { ensureHeroSlidesSeeded } from "@/lib/catalog";
import { heroSlidesUpdateSchema } from "@/lib/validators";

function revalidateHeroPages() {
  revalidatePath("/id");
  revalidatePath("/en");
}

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const slides = await ensureHeroSlidesSeeded();
    return NextResponse.json({ slides });
  } catch {
    return NextResponse.json(
      { error: "Gagal memuat foto hero." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = await request.json();
    const parsed = heroSlidesUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data foto hero tidak valid." },
        { status: 400 }
      );
    }

    const hasDelegate =
      typeof (prisma as unknown as { heroSlide?: unknown }).heroSlide === "object";

    const updated = await prisma.$transaction(async (tx) => {
      const created = [];
      if (hasDelegate) {
        await tx.heroSlide.deleteMany({});
        for (let i = 0; i < parsed.data.slides.length; i += 1) {
          const s = parsed.data.slides[i];
          const row = await tx.heroSlide.create({
            data: {
              imageUrl: s.imageUrl,
              alt: s.alt || "RJL Group wearpack coverall FRC",
              sortOrder: i,
            },
          });
          created.push({
            id: row.id,
            src: row.imageUrl,
            alt: row.alt,
            sortOrder: row.sortOrder,
          });
        }
      } else {
        await tx.$executeRaw`DELETE FROM "HeroSlide"`;
        for (let i = 0; i < parsed.data.slides.length; i += 1) {
          const s = parsed.data.slides[i];
          const id = `hero_${crypto.randomUUID()}`;
          const alt = s.alt || "RJL Group wearpack coverall FRC";
          await tx.$executeRaw`
            INSERT INTO "HeroSlide" ("id", "imageUrl", "alt", "sortOrder", "createdAt", "updatedAt")
            VALUES (${id}, ${s.imageUrl}, ${alt}, ${i}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `;
          created.push({ id, src: s.imageUrl, alt, sortOrder: i });
        }
      }
      return created;
    });

    revalidateHeroPages();
    return NextResponse.json({ slides: updated });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Gagal menyimpan foto hero.",
      },
      { status: 500 }
    );
  }
}
