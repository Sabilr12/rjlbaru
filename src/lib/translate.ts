/**
 * Indonesian-to-English translation helpers for catalog items created via Admin.
 * Uses a fast phrase/glossary translator synchronously on render fallback and
 * attempts full-sentence translation via Google Translate API when saving in Admin.
 */

const PHRASE_RULES: Array<[RegExp, string]> = [
  [/\bWearpack Coverall FRC\b/gi, "FRC Coverall Workwear"],
  [/\bSeragam Satpam\b/gi, "Security Guard Uniform"],
  [/\bSeragam Kantor\b/gi, "Corporate Office Uniform"],
  [/\bSeragam Lapangan\b/gi, "Field Work Uniform"],
  [/\bSeragam Sekolah\b/gi, "School Uniform"],
  [/\bSeragam Kerja\b/gi, "Work Uniform"],
  [/\bRompi Safety\b/gi, "Safety Vest"],
  [/\bJaket Safety\b/gi, "Safety Jacket"],
  [/\bSepatu Safety\b/gi, "Safety Shoes"],
  [/\bCelana Kerja\b/gi, "Work Pants"],
  [/\bKemeja Kerja\b/gi, "Work Shirt"],
  [/\bBaju Melayu\b/gi, "Traditional Baju Melayu"],
  [/\bPromo Pengadaan Proyek\b/gi, "Project Procurement Promo"],
  [/\bPromo Akhir Tahun\b/gi, "Year-End Promo"],
  [/\bAkhir Tahun\b/gi, "Year-End"],
  [/\bDiskon Spesial\b/gi, "Special Discount"],
  [/\bStandar K3 Migas\b/gi, "Oil & Gas OSH/K3 Standard"],
  [/\bStandar K3\b/gi, "OSH/K3 Standard"],
  [/\bUkuran S hingga 5XL\b/gi, "Sizes S to 5XL"],
  [/\bhari kerja\b/gi, "business days"],
  [/\bantrean bordir\b/gi, "embroidery queue"],
  [/\bjumlah pesanan\b/gi, "order quantity"],
  [/\btergantung\b/gi, "depending on"],
  [/\bkelengkapan atribut bordir\b/gi, "embroidery badge requirements"],
  [/\bBordir komputer\b/gi, "Computerized embroidery"],
  [/\blogo perusahaan\b/gi, "company logo"],
  [/\bpita reflektif\b/gi, "reflective tape"],
  [/\blengan panjang\b/gi, "long sleeve"],
  [/\blengan pendek\b/gi, "short sleeve"],
  [/\btahan api\b/gi, "flame resistant"],
  [/\btahan panas\b/gi, "heat resistant"],
  [/\bperubahan atas\b/gi, "amendment to"],
  [/\bpam swakarsa\b/gi, "private security"],
  [/\bPerpol No\.\s*(\d+)\s*Tahun\s*(\d{4})\b/gi, "Perpol No. $1 of $2"],
  [/\bTahun\s*(\d{4})\b/gi, "of $1"],
];

const WORD_MAP: Record<string, string> = {
  stel: "sets",
  desain: "design",
  ukuran: "size",
  hingga: "to",
  sampai: "to",
  dan: "and",
  atau: "or",
  dengan: "with",
  untuk: "for",
  yang: "that",
  serta: "as well as",
  pilihan: "options",
  model: "model",
  warna: "color",
  korporat: "corporate",
  perusahaan: "company",
  nama: "name",
  jabatan: "title",
  personel: "personnel",
  bendera: "flag",
  posisi: "position",
  reflektor: "reflector",
  penyesuaian: "adjustment",
  bordir: "embroidery",
  timbul: "3D",
  hitam: "Black",
  oren: "Orange",
  oranye: "Orange",
  merah: "Red",
  biru: "Blue",
  putih: "White",
  kuning: "Yellow",
  hijau: "Green",
  "abu-abu": "Gray",
  cokelat: "Brown",
  coklat: "Brown",
  dongker: "Navy",
  tentang: "on",
  tahun: "year",
  bulan: "month",
  minggu: "week",
  hari: "day",
  promo: "Promo",
};

/**
 * Fast synchronous Indonesian -> English glossary replacement for short specs,
 * MOQ, color names, and offline fallbacks.
 */
export function translateIdToEnSync(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";

  let out = trimmed;
  for (const [pattern, replacement] of PHRASE_RULES) {
    out = out.replace(pattern, replacement);
  }

  out = out.replace(/\b[a-zA-Z-]+\b/g, (word) => {
    const mapped = WORD_MAP[word.toLowerCase()];
    return mapped ?? word;
  });

  return out;
}

/**
 * Translates Indonesian product/category text to English on admin save.
 * Uses Google Translate public endpoint with a short timeout and falls back
 * cleanly to the local glossary translator when offline.
 */
export async function translateIdToEn(input: string): Promise<string> {
  const trimmed = input.trim();
  if (!trimmed) return "";

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=id&tl=en&dt=t&q=${encodeURIComponent(
      trimmed
    )}`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(3000),
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const data = (await res.json()) as unknown;
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const joined = (data[0] as unknown[])
          .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
          .join("")
          .trim();
        if (joined.length > 0) return joined;
      }
    }
  } catch {
    // Offline or timeout — fall back cleanly below
  }

  return translateIdToEnSync(trimmed);
}
