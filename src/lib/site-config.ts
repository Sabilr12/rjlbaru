export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "6281270858729";

export const CONTACT_EMAIL = "cv.rjlmulyaberkarya@gmail.com";
export const CONTACT_PHONE_RAW = "081270858729";
export const CONTACT_PHONE_TEL = "+6281270858729";

export const WORKSHOP_ADDRESS =
  "Jln. Hang Tuah No.04 Tambusai Batang Duri, DURI-Mandau. Bengkalis-RIAU";

export const WORKSHOP_LAT = "1.290332";
export const WORKSHOP_LNG = "101.178881";

export const WORKSHOP_MAPS_URL = `https://www.google.com/maps?q=${WORKSHOP_LAT},${WORKSHOP_LNG}`;

export const WORKSHOP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${WORKSHOP_LAT},${WORKSHOP_LNG}`;

export const WORKSHOP_MAPS_EMBED_URL = `https://www.google.com/maps?q=${WORKSHOP_LAT},${WORKSHOP_LNG}&z=18&output=embed`;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface SocialLink {
  id: "instagram" | "tiktok" | "youtube" | "facebook";
  label: string;
  url: string;
}

export function getSocialLinks(): SocialLink[] {
  const candidates: Array<{
    id: SocialLink["id"];
    label: string;
    url: string | undefined;
  }> = [
    {
      id: "instagram",
      label: "Instagram",
      url: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM,
    },
    {
      id: "tiktok",
      label: "TikTok",
      url: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK,
    },
    {
      id: "youtube",
      label: "YouTube",
      url: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE,
    },
    {
      id: "facebook",
      label: "Facebook",
      url: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK,
    },
  ];

  return candidates.filter(
    (item): item is SocialLink =>
      Boolean(item.url && item.url.trim().startsWith("http"))
  );
}

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface ProductColorOption {
  name: string;
  hex: string;
}

export function formatRupiah(value: number): string {
  return "Rp " + Math.round(value).toLocaleString("id-ID");
}
