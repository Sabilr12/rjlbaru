import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_HERO_BYTES = 8 * 1024 * 1024; // 8 MB
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

export function getUploadRoot(): string {
  const configured = process.env.UPLOAD_DIR || "./uploads";
  return path.resolve(process.cwd(), configured);
}

interface SupabaseStorageConfig {
  url: string;
  serviceRoleKey: string;
  bucket: string;
}

function getSupabaseStorageConfig(): SupabaseStorageConfig | null {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  )
    .trim()
    .replace(/\/$/, "");
  const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  const bucket = (process.env.SUPABASE_STORAGE_BUCKET || "media").trim() || "media";

  if (!url || !serviceRoleKey) return null;
  return { url, serviceRoleKey, bucket };
}

async function ensurePublicSupabaseBucket(cfg: SupabaseStorageConfig): Promise<void> {
  await fetch(`${cfg.url}/storage/v1/bucket`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.serviceRoleKey}`,
      apikey: cfg.serviceRoleKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: cfg.bucket, name: cfg.bucket, public: true }),
  });
}

async function storeMediaBuffer(options: {
  folder: "products" | "hero" | "videos";
  filename: string;
  buffer: Buffer;
  contentType: string;
  localUrlPrefix: string;
}): Promise<{ filename: string; url: string }> {
  const cfg = getSupabaseStorageConfig();
  if (cfg) {
    const objectPath = `${options.folder}/${options.filename}`;
    const endpoint = `${cfg.url}/storage/v1/object/${cfg.bucket}/${objectPath}`;
    const headers = {
      Authorization: `Bearer ${cfg.serviceRoleKey}`,
      apikey: cfg.serviceRoleKey,
      "Content-Type": options.contentType,
      "x-upsert": "true",
    };

    const bodyBytes = new Uint8Array(options.buffer);
    let res = await fetch(endpoint, { method: "POST", headers, body: bodyBytes });
    if (res.status === 404) {
      await ensurePublicSupabaseBucket(cfg);
      res = await fetch(endpoint, { method: "POST", headers, body: bodyBytes });
    }

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(
        `Gagal mengunggah ke Supabase Storage (${res.status}): ${detail || res.statusText}`
      );
    }

    return {
      filename: options.filename,
      url: `${cfg.url}/storage/v1/object/public/${cfg.bucket}/${objectPath}`,
    };
  }

  if (process.env.VERCEL === "1") {
    throw new Error(
      "SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY wajib diisi di Vercel agar upload tersimpan permanen."
    );
  }

  const dir = path.join(getUploadRoot(), options.folder);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, options.filename), options.buffer);

  return {
    filename: options.filename,
    url: `${options.localUrlPrefix}/${options.filename}`,
  };
}

export function detectMagicFileType(
  buffer: Buffer
): "jpeg" | "png" | "webp" | "pdf" | "mp4" | "webm" | null {
  if (buffer.length < 12) return null;

  // MP4 / MOV: ....ftyp
  if (buffer.subarray(4, 8).toString("ascii") === "ftyp") {
    return "mp4";
  }

  // WebM / Matroska: 1A 45 DF A3
  if (
    buffer[0] === 0x1a &&
    buffer[1] === 0x45 &&
    buffer[2] === 0xdf &&
    buffer[3] === 0xa3
  ) {
    return "webm";
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "jpeg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "png";
  }

  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }

  // PDF: %PDF-
  if (buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    return "pdf";
  }

  return null;
}

export async function saveSafeProductImage(file: File): Promise<{
  filename: string;
  url: string;
}> {
  if (file.size === 0 || file.size > MAX_FILE_BYTES) {
    throw new Error("Image size must be between 1 byte and 5 MB.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const detected = detectMagicFileType(buffer);

  if (detected !== "jpeg" && detected !== "png" && detected !== "webp") {
    throw new Error(
      "Invalid image format. Only JPEG, PNG, and WebP files are accepted."
    );
  }

  // Re-encode with sharp to strip EXIF metadata & keep portrait/landscape sharp
  const sanitizedWebp = await sharp(buffer)
    .rotate()
    .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 92 })
    .toBuffer();

  const filename = `${crypto.randomUUID()}.webp`;
  return storeMediaBuffer({
    folder: "products",
    filename,
    buffer: sanitizedWebp,
    contentType: "image/webp",
    localUrlPrefix: "/api/media",
  });
}

/**
 * Validates, optimizes (up to 1920px HD WebP), and stores a hero banner image.
 */
export async function saveSafeHeroImage(file: File): Promise<{
  filename: string;
  url: string;
}> {
  if (file.size === 0 || file.size > MAX_HERO_BYTES) {
    throw new Error("Ukuran foto hero harus antara 1 byte dan 8 MB.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = detectMagicFileType(buffer);

  if (detected !== "jpeg" && detected !== "png" && detected !== "webp") {
    throw new Error(
      "Format foto tidak valid. Hanya JPEG, PNG, dan WebP yang diterima."
    );
  }

  const sanitizedWebp = await sharp(buffer)
    .rotate()
    .resize({ width: 1920, height: 1280, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 86 })
    .toBuffer();

  const filename = `${crypto.randomUUID()}.webp`;
  return storeMediaBuffer({
    folder: "hero",
    filename,
    buffer: sanitizedWebp,
    contentType: "image/webp",
    localUrlPrefix: "/api/media/hero",
  });
}

export async function saveSafeProductVideo(file: File): Promise<{
  filename: string;
  url: string;
}> {
  if (file.size === 0 || file.size > MAX_VIDEO_BYTES) {
    throw new Error("Ukuran video harus antara 1 byte dan 50 MB.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = detectMagicFileType(buffer);

  if (detected !== "mp4" && detected !== "webm") {
    throw new Error("Format video tidak valid. Gunakan MP4 atau WebM.");
  }

  const filename = `${crypto.randomUUID()}.${detected}`;
  return storeMediaBuffer({
    folder: "videos",
    filename,
    buffer,
    contentType: detected === "webm" ? "video/webm" : "video/mp4",
    localUrlPrefix: "/api/media/video",
  });
}

export function isValidSafeFilename(
  filename: string,
  allowedExtensionPattern: RegExp
): boolean {
  const base = path.basename(filename);
  if (base !== filename) return false;
  return new RegExp(
    `^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.${allowedExtensionPattern.source}$`,
    "i"
  ).test(base);
}
