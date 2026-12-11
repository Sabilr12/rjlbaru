import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ status: "ok", db: "connected" });
  } catch (err) {
    const code =
      typeof err === "object" && err !== null && "code" in err
        ? String((err as { code?: unknown }).code || "")
        : "";
    const rawMsg = err instanceof Error ? err.message : "";
    const hint = rawMsg.includes("DIRECT_URL")
      ? "missing_direct_url"
      : rawMsg.includes("DATABASE_URL")
      ? "missing_database_url"
      : rawMsg.includes("postgresql://")
      ? "invalid_database_url_protocol"
      : rawMsg.includes("Authentication failed") || rawMsg.includes("password authentication")
      ? "auth_failed"
      : rawMsg.includes("Can't reach database server") || rawMsg.includes("ECONNREFUSED")
      ? "unreachable"
      : "query_error";

    return NextResponse.json(
      { status: "error", db: "disconnected", code: code || hint },
      { status: 500 }
    );
  }
}
