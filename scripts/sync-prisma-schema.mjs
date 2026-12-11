import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

if (typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(".env");
  } catch {
    // Env may already be provided by Vercel/host
  }
}

const dbUrl = (process.env.DATABASE_URL || "").trim();
const isPostgres =
  dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://");

const sourceRel = isPostgres
  ? "prisma/schema.postgres.prisma"
  : "prisma/schema.sqlite.prisma";
const targetRel = "prisma/schema.prisma";

const sourcePath = path.resolve(process.cwd(), sourceRel);
const targetPath = path.resolve(process.cwd(), targetRel);

const desired = fs.readFileSync(sourcePath, "utf8");
const current = fs.existsSync(targetPath)
  ? fs.readFileSync(targetPath, "utf8")
  : "";

const clientExists = fs.existsSync(
  path.resolve(process.cwd(), "node_modules/.prisma/client/index.js")
);

if (desired !== current || !clientExists) {
  fs.writeFileSync(targetPath, desired, "utf8");
  console.log(
    `[sync-prisma-schema] Synced ${targetRel} from ${sourceRel} (${isPostgres ? "postgresql" : "sqlite"}).`
  );
  execSync("npx prisma generate", { stdio: "inherit" });
}
