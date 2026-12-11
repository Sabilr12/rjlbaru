import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { setAdminSessionCookie } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`admin-login:${ip}`, 8, 15 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan login. Tunggu 15 menit." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Email atau sandi tidak valid." },
        { status: 400 }
      );
    }

    const adminCount = await prisma.adminUser.count();
    if (adminCount === 0) {
      const seedEmail = (process.env.SEED_ADMIN_EMAIL || "admin@rjlkonveksi.co.id").toLowerCase();
      const seedPassword = process.env.SEED_ADMIN_PASSWORD || "RjlAdmin2026!";
      const passwordHash = await bcrypt.hash(seedPassword, 12);
      await prisma.adminUser.create({
        data: {
          email: seedEmail,
          name: "Admin RJL",
          passwordHash,
          role: "owner",
        },
      });
    }

    const user = await prisma.adminUser.findUnique({
      where: { email: parsed.data.email.toLowerCase() },
    });

    // Constant-time-like check even if user not found
    const dummyHash =
      "$2a$12$abcdefghijklmnopqrstuvwxyzABCDEFGH12345678901234567890";
    const valid = await bcrypt.compare(
      parsed.data.password,
      user?.passwordHash || dummyHash
    );

    if (!user || !valid) {
      return NextResponse.json(
        { error: "Email atau kata sandi salah." },
        { status: 401 }
      );
    }

    await setAdminSessionCookie({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return NextResponse.json({
      ok: true,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses login." },
      { status: 500 }
    );
  }
}
