import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@rjlkonveksi.co.id";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "RjlAdmin2026!";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Admin RJL",
      passwordHash,
      role: "owner",
    },
  });

  const catFrc = await prisma.category.upsert({
    where: { slug: "wearpack-frc" },
    update: {},
    create: {
      slug: "wearpack-frc",
      nameId: "Wearpack & Coverall FRC",
      nameEn: "FRC Coveralls & Workwear",
      descriptionId:
        "Pakaian kerja tahan api (Flame Retardant Cloth) untuk sektor migas, petrokimia, dan pertambangan.",
      descriptionEn:
        "Flame Retardant Cloth (FRC) protective coveralls built for oil & gas, petrochemical, and mining operations.",
      sortOrder: 1,
    },
  });

  const catUniform = await prisma.category.upsert({
    where: { slug: "seragam-kantor" },
    update: {},
    create: {
      slug: "seragam-kantor",
      nameId: "Seragam Kantor & Lapangan",
      nameEn: "Corporate & Field Uniforms",
      descriptionId:
        "Kemeja kerja, seragam engineering, dan seragam HRD/kantor dengan bordir logo presisi.",
      descriptionEn:
        "Work shirts, engineering uniforms, and corporate office wear with precision logo embroidery.",
      sortOrder: 2,
    },
  });

  const catSafety = await prisma.category.upsert({
    where: { slug: "rompi-jaket-safety" },
    update: {},
    create: {
      slug: "rompi-jaket-safety",
      nameId: "Rompi & Jaket Safety",
      nameEn: "Safety Vests & Jackets",
      descriptionId:
        "Rompi pengawas proyek dan jaket kerja industrial dengan pita reflektif visibilitas tinggi.",
      descriptionEn:
        "Site supervisor vests and industrial work jackets equipped with high-visibility reflective strips.",
      sortOrder: 3,
    },
  });

  const sizesFull = JSON.stringify(["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"]);

  const products = [
    {
      slug: "coverall-frc-aramid-pro-240",
      categoryId: catFrc.id,
      nameId: "Coverall FRC Aramid Pro 240 GSM",
      nameEn: "FRC Aramid Pro Coverall 240 GSM",
      shortDescId:
        "Coverall terusan tahan api dengan pita reflektif 2 inci, ritsleting kuningan dua arah, dan ukuran lengkap S–5XL.",
      shortDescEn:
        "Flame-retardant one-piece coverall with 2-inch reflective tape, heavy-duty two-way brass zipper, and sizes S–5XL.",
      descriptionId:
        "Dirancang khusus untuk pekerja rig pengeboran, kilang migas, dan area berisiko percikan api di Riau dan seluruh Indonesia. Menggunakan kain FRC inherent/treated berkualitas tinggi yang nyaman dipakai di iklim tropis namun tetap menjaga proteksi termal sesuai acuan standar industri.",
      descriptionEn:
        "Engineered for drilling rig crews, oil & gas refineries, and flash-fire hazard zones. Built with breathable flame-retardant twill suited for tropical field conditions while maintaining industrial thermal protection.",
      fabric: "FRC Cotton-Aramid Blend / Proban Treated Twill",
      gsm: "240 GSM",
      standardCode: "NFPA 2112 / EN ISO 11612 (Acuan Bahan)",
      colorsJson: JSON.stringify([
        { name: "Safety Orange", hex: "#E85D04" },
        { name: "Offshore Navy", hex: "#1B365D" },
        { name: "Pertamina Red", hex: "#C81E1E" },
        { name: "Royal Blue", hex: "#1D4ED8" },
      ]),
      sizesJson: sizesFull,
      featuresIdJson: JSON.stringify([
        "Pita reflektif 2 inci di bahu, dada, lengan, dan kaki",
        "Ritsleting kuningan two-way heavy duty dengan storm flap velcro",
        "2 saku dada berpenutup, 2 saku samping, 2 saku belakang & saku pulpen lengan",
        "Lipatan punggung (action back) dan karet pinggang untuk mobilitas penuh",
        "Jahitan rantai ganda (double-stitch) dengan benang aramid tahan panas",
      ]),
      featuresEnJson: JSON.stringify([
        "2-inch high-visibility reflective strips across chest, back, sleeves, and legs",
        "Heavy-duty two-way brass zipper with protective storm flap",
        "2 flapped chest pockets, 2 side pockets, 2 rear pockets & sleeve pen slot",
        "Action-back pleat and elasticized waistband for full field mobility",
        "Double-stitched seams using heat-resistant aramid sewing thread",
      ]),
      moq: "24 pcs / desain",
      leadTimeId: "14–21 hari kerja (tergantung antrean & bordir)",
      leadTimeEn: "14–21 business days (depending on volume & embroidery)",
      customOptionsId:
        "Bordir logo perusahaan di dada/punggung, patch nama karyawan, kode unit, dan pilihan warna reflektif silver atau kuning-silver.",
      customOptionsEn:
        "Custom company logo embroidery on chest/back, employee name patches, unit badges, and silver or lime-silver reflective tape options.",
      show3D: true,
      default3DColor: "#E85D04",
      status: "published",
      featured: true,
    },
    {
      slug: "wearpack-frc-offshore-navy-220",
      categoryId: catFrc.id,
      nameId: "Wearpack FRC Offshore Navy 220 GSM",
      nameEn: "FRC Offshore Navy Coverall 220 GSM",
      shortDescId:
        "Wearpack FRC bobot ringan 220 GSM yang sejuk untuk inspeksi lapangan, HSE officer, dan operator plant.",
      shortDescEn:
        "Lightweight 220 GSM FRC coverall optimized for tropical site inspections, HSE officers, and plant operators.",
      descriptionId:
        "Pilihan favorit kontraktor migas dan tim HSE yang membutuhkan mobilitas tinggi sepanjang shift. Bobot 220 GSM mengurangi rasa gerah di area kerja outdoor tanpa mengorbankan ketahanan konstruksi jahitan.",
      descriptionEn:
        "Preferred by oilfield contractors and HSE teams requiring full-shift comfort. The 220 GSM weave reduces heat stress in humid outdoor environments without compromising seam durability.",
      fabric: "FRC Lightweight Cotton-Nylon Twill",
      gsm: "220 GSM",
      standardCode: "EN ISO 11612 / ASTM F1506 (Acuan Bahan)",
      colorsJson: JSON.stringify([
        { name: "Offshore Navy", hex: "#1B365D" },
        { name: "Royal Blue", hex: "#1D4ED8" },
        { name: "Desert Khaki", hex: "#A68A64" },
      ]),
      sizesJson: sizesFull,
      featuresIdJson: JSON.stringify([
        "Kain breathable 220 GSM nyaman untuk cuaca panas",
        "Lubang akses gas detector & radio loop di dada",
        "Penguat lutut ganda (reinforced knee panel)",
        "Kancing snap tertutup agar tidak menggores peralatan",
      ]),
      featuresEnJson: JSON.stringify([
        "Breathable 220 GSM weave designed for tropical climates",
        "Dedicated gas-detector loop and chest radio tab",
        "Double-layer reinforced knee panels",
        "Concealed snap closures to prevent equipment snagging",
      ]),
      moq: "24 pcs / desain",
      leadTimeId: "14–18 hari kerja",
      leadTimeEn: "14–18 business days",
      customOptionsId:
        "Bordir komputer presisi tinggi, label woven merek internal, dan opsi ukuran jumbo hingga 5XL.",
      customOptionsEn:
        "High-density computer embroidery, custom woven size/brand labels, and extended sizing up to 5XL.",
      show3D: true,
      default3DColor: "#1B365D",
      status: "published",
      featured: true,
    },
    {
      slug: "wearpack-setelan-heavy-duty-drill",
      categoryId: catFrc.id,
      nameId: "Wearpack Lapangan Heavy-Duty Drill",
      nameEn: "Heavy-Duty Industrial Workwear Drill",
      shortDescId:
        "Wearpack kerja non-FRC berbahan American/Japan Drill tebal untuk bengkel alat berat, logistik, dan tambang.",
      shortDescEn:
        "Non-FRC heavy-duty American/Japan Drill workwear tailored for workshops, logistics, and mining maintenance.",
      descriptionId:
        "Solusi ekonomis dan tahan banting untuk tim mekanik, fabrikasi, dan operasional umum yang tidak mewajibkan spesifikasi FRC namun tetap membutuhkan tampilan seragam profesional dengan pita reflektif.",
      descriptionEn:
        "Cost-effective, abrasion-resistant workwear for mechanical workshops, fabrication crews, and general operations that require durable uniforms with high-visibility striping.",
      fabric: "American Drill / Japan Drill Premium",
      gsm: "250 GSM",
      standardCode: "Industrial Heavy-Duty Grade",
      colorsJson: JSON.stringify([
        { name: "Royal Blue", hex: "#1D4ED8" },
        { name: "Safety Orange", hex: "#E85D04" },
        { name: "Charcoal", hex: "#2D3748" },
      ]),
      sizesJson: sizesFull,
      featuresIdJson: JSON.stringify([
        "Tersedia model terusan (coverall) atau setelan baju-celana",
        "Kain tebal tahan gesekan oli dan komponen mekanik",
        "Saku kargo samping besar untuk kunci pas dan catatan kerja",
      ]),
      featuresEnJson: JSON.stringify([
        "Available as one-piece coverall or two-piece jacket & trouser set",
        "Abrasion-resistant weave suitable for mechanical & workshop duty",
        "Large side cargo pockets for tools and field pads",
      ]),
      moq: "20 pcs / desain",
      leadTimeId: "10–14 hari kerja",
      leadTimeEn: "10–14 business days",
      customOptionsId:
        "Kombinasi 2 warna korporat, bordir logo perusahaan & K3, serta penamaan individu.",
      customOptionsEn:
        "Two-tone corporate color blocking, company & HSE logo embroidery, and individual name tags.",
      show3D: true,
      default3DColor: "#1D4ED8",
      status: "published",
      featured: true,
    },
    {
      slug: "kemeja-seragam-korporat-pdh-field",
      categoryId: catUniform.id,
      nameId: "Kemeja Seragam Kantor & Engineering",
      nameEn: "Corporate & Engineering Uniform Shirt",
      shortDescId:
        "Kemeja kerja lengan pendek/panjang berbahan Ripstop atau Tropical Drill dengan potongan rapi untuk tim kantor & site engineer.",
      shortDescEn:
        "Short or long-sleeve corporate work shirt in Ripstop or Tropical Drill tailored for office staff and site engineers.",
      descriptionId:
        "Seragam kantor dan seragam dinas lapangan yang memadukan kerapian formal dengan ketahanan kerja proyek. Cocok untuk kunjungan direksi, tim HRD/Admin, hingga pengawas proyek.",
      descriptionEn:
        "Combines crisp corporate presentation with field-ready durability. Ideal for management visits, HR/admin teams, and site supervisors.",
      fabric: "Ripstop / Tropical Drill",
      gsm: "180–210 GSM",
      standardCode: "Corporate Tailor Grade",
      colorsJson: JSON.stringify([
        { name: "Desert Khaki", hex: "#A68A64" },
        { name: "Offshore Navy", hex: "#1B365D" },
        { name: "Slate Grey", hex: "#475569" },
      ]),
      sizesJson: sizesFull,
      featuresIdJson: JSON.stringify([
        "Ventilasi punggung tersembunyi untuk sirkulasi udara",
        "Dua saku dada dengan sekat pulpen",
        "Opsi list reflektif tipis untuk kebutuhan site visit",
      ]),
      featuresEnJson: JSON.stringify([
        "Concealed back air-vent mesh for breathability",
        "Dual chest pockets with dedicated pen slot",
        "Optional slim reflective piping for site visits",
      ]),
      moq: "24 pcs / desain",
      leadTimeId: "12–16 hari kerja",
      leadTimeEn: "12–16 business days",
      customOptionsId:
        "Bordir logo perusahaan resolusi tinggi, kancing grafir/polos, dan pilihan lengan panjang berkancing lipat.",
      customOptionsEn:
        "High-resolution logo embroidery, custom sleeve length, and roll-up sleeve tab option.",
      show3D: false,
      default3DColor: "#A68A64",
      status: "published",
      featured: false,
    },
    {
      slug: "rompi-safety-high-vis-pengawas",
      categoryId: catSafety.id,
      nameId: "Rompi Safety Multi-Pocket High-Vis",
      nameEn: "High-Vis Multi-Pocket Safety Vest",
      shortDescId:
        "Rompi pengawas proyek dengan banyak saku fungsional, holder ID card transparan, dan reflektor 360 derajat.",
      shortDescEn:
        "Site supervisor safety vest featuring multi-utility pockets, clear ID holder, and 360-degree reflective bands.",
      descriptionId:
        "Dirancang untuk HSE, mandor, dan pengunjung proyek agar mudah dikenali dari jarak jauh di area operasi maupun malam hari.",
      descriptionEn:
        "Built for HSE officers, supervisors, and site visitors for high daytime and nighttime visibility across active work zones.",
      fabric: "American Drill / Polyester Mesh Combo (Opsional FRC)",
      gsm: "210 GSM",
      standardCode: "ANSI/ISEA 107 Visual Reference",
      colorsJson: JSON.stringify([
        { name: "Safety Orange", hex: "#E85D04" },
        { name: "Pertamina Red", hex: "#C81E1E" },
        { name: "Offshore Navy", hex: "#1B365D" },
      ]),
      sizesJson: JSON.stringify(["M", "L", "XL", "2XL", "3XL", "4XL", "5XL"]),
      featuresIdJson: JSON.stringify([
        "Slot ID Card mika transparan di dada kanan",
        "Saku HT/walkie-talkie dan gantungan klip",
        "Reflektor 2 inci keliling depan dan belakang",
      ]),
      featuresEnJson: JSON.stringify([
        "Clear chest ID card window pocket",
        "Walkie-talkie pocket and mic clip loop",
        "360-degree 2-inch reflective strips front and back",
      ]),
      moq: "30 pcs / desain",
      leadTimeId: "10–14 hari kerja",
      leadTimeEn: "10–14 business days",
      customOptionsId:
        "Bordir nama perusahaan di punggung dan penanda jabatan (HSE, Supervisor, Visitor).",
      customOptionsEn:
        "Back company embroidery and role badges (HSE, Supervisor, Visitor).",
      show3D: false,
      default3DColor: "#E85D04",
      status: "published",
      featured: false,
    },
  ];

  for (const prod of products) {
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {},
      create: prod,
    });
  }

  const clientEntries = [
    { name: "PT. PERTAMINA HULU ROKAN", sector: "Migas & Energi" },
    { name: "SKK MIGAS SUMBAGUT", sector: "Migas & Energi" },
    { name: "PT. ASIA PETROCOM SERVICE", sector: "Migas & Energi" },
    { name: "PT. MAHARANI PRIMA", sector: "Korporat & Jasa Industri" },
    { name: "PT. RAVINDO PUTRA MANDIRI - RPM", sector: "Konstruksi & Engineering" },
    { name: "PT. ARJUNA PETROGAS INDONESIA", sector: "Migas & Energi" },
    { name: "PT. HARATIONICA WATERPARK", sector: "Korporat & Jasa Industri" },
    { name: "PT. KARISMA JAYA", sector: "Korporat & Jasa Industri" },
    { name: "PT. ELNUSA", sector: "Migas & Energi" },
    { name: "PT. PERTAMINA POWER INDONESIA", sector: "Migas & Energi" },
    { name: "PT. GHAZALI BAWAVI", sector: "Korporat & Jasa Industri" },
    { name: "PT. DUTA HITA JAYA", sector: "Konstruksi & Engineering" },
    { name: "PT. RIFANSI", sector: "Konstruksi & Engineering" },
    { name: "PT. AWAL BROS", sector: "Korporat & Jasa Industri" },
    { name: "PT. SERTCO QUALITY - SQ", sector: "Inspeksi, K3 & Sertifikasi" },
    { name: "PT. BOHAI DRILLING SERVICE INDONESIA", sector: "Drilling & Rig Servis" },
    { name: "PT. SUCOFINDO", sector: "Inspeksi, K3 & Sertifikasi" },
    { name: "PT. ANDALAS KARYA MULYA", sector: "Konstruksi & Engineering" },
    { name: "PT. BINA REKAYASA ANUGRAH", sector: "Konstruksi & Engineering" },
    { name: "PT. HARAP PANJANG", sector: "Konstruksi & Engineering" },
    { name: "PT. PLN - P2 TL", sector: "Migas & Energi" },
    { name: "PT. PBS", sector: "Korporat & Jasa Industri" },
    { name: "PT. SIGMA CAKRAWALA INTERNATIONAL", sector: "Konstruksi & Engineering" },
    { name: "PT. VADHANA INTERNATIONAL", sector: "Drilling & Rig Servis" },
    { name: "PT. BORMINDO NUSANTARA", sector: "Drilling & Rig Servis" },
    { name: "PT. PATRA DRILLING CONTRACTOR - PDC", sector: "Drilling & Rig Servis" },
    { name: "PT. CHAS", sector: "Korporat & Jasa Industri" },
    { name: "PT. BRIJ", sector: "Korporat & Jasa Industri" },
    { name: "PT. RGS", sector: "Korporat & Jasa Industri" },
    { name: "PT. TRIPATRA", sector: "Drilling & Rig Servis" },
    { name: "PT. UNGGUL BRATA", sector: "Korporat & Jasa Industri" },
    { name: "PT. RSI - SECURITY", sector: "Inspeksi, K3 & Sertifikasi" },
    { name: "PT. MPAS", sector: "Korporat & Jasa Industri" },
    { name: "PT. SUBAYANG SERANTAU S.", sector: "Konstruksi & Engineering" },
    { name: "PT. TUV", sector: "Inspeksi, K3 & Sertifikasi" },
  ];

  for (let i = 0; i < clientEntries.length; i++) {
    const entry = clientEntries[i];
    const existing = await prisma.client.findFirst({
      where: { name: entry.name },
    });
    if (!existing) {
      await prisma.client.create({
        data: {
          name: entry.name,
          sector: entry.sector,
          showPublic: true,
          sortOrder: i + 1,
        },
      });
    }
  }

  console.log("Seed completed successfully!");
  console.log(`Admin login: ${adminEmail} / ${adminPassword}`);
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
