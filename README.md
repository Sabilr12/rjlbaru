# Website RJL Konveksi Wearpack / Coverall (Rumah Jahit Lestari)

Website company profile B2B, katalog produk dua bahasa (`/id` dan `/en`), simulasi **3D Coverall Interaktif**, form **Permintaan Penawaran (RFQ)**, serta **Admin Panel** khusus katalog produk untuk Rumah Jahit Lestari (Duri, Riau).

## Fitur Utama

- **Multi Bahasa (`next-intl`):** Bahasa Indonesia (`/id`) dan Bahasa Inggris (`/en`), pengalih bahasa tetap di halaman setara, dukungan `hreflang`, sitemap multi-bahasa, serta fallback otomatis ke ID bila terjemahan EN belum lengkap.
- **3D Coverall Studio (Three.js):** Simulasi 3D interaktif 360°, pilihan warna kain, toggle pita reflektif 2 inci, preset kamera (Depan/Samping/Belakang), dan hotspot detail konstruksi.
- **Katalog & Detail Produk:** Filter kategori, pencarian, spesifikasi teknis (bahan, GSM, standar, MOQ, lead time, tabel ukuran S–5XL), tombol share sosial media + Open Graph dinamis.
- **Admin Katalog (`/admin`):** Login aman (`httpOnly` JWT cookie + `bcryptjs` + rate limit), CRUD produk tab ID/EN, upload multi-foto otomatis dikompres ke `.webp` via `sharp`, kelola kategori, dan daftar RFQ masuk.
- **Keamanan:** Proteksi anti-SQL Injection (Prisma ORM + validasi Zod), validasi magic-bytes pada upload file, penyimpanan lampiran RFQ secara privat, honeypot & opsional Cloudflare Turnstile, serta Security Headers (CSP, `X-Frame-Options`, `nosniff`).

## Menjalankan di Komputer Lokal

```bash
npm install
npx prisma generate
npx prisma db push
node prisma/seed.mjs
npm run dev
```

Buka:
- Situs publik (ID): `http://localhost:3000/id`
- Situs publik (EN): `http://localhost:3000/en`
- Admin Panel: `http://localhost:3000/admin`
  - Email default seed: `admin@rjlkonveksi.co.id`
  - Kata sandi default seed: `RjlAdmin2026!` *(wajib ganti di server produksi!)*

## Upload ke GitHub (Repository Private)

Pastikan file `.env` tidak pernah ikut ter-commit (sudah diblokir oleh `.gitignore`):

```bash
git init
git add .
git commit -m "Initial RJL Konveksi Wearpack web app"
git branch -M main
git remote add origin https://github.com/USERNAME/rjl-konveksi-wearpack.git
git push -u origin main
```

## Deploy ke VPS (Coolify / Docker Compose)

1. Siapkan VPS (disarankan minimal 2 vCPU, 4 GB RAM, lokasi Singapura/Indonesia) dengan Coolify atau Docker Compose.
2. Sambungkan repository GitHub Private kamu dan gunakan `docker-compose.yml` (atau `Dockerfile` dengan `DB_PROVIDER=postgresql`).
3. Isi Environment Variables di Coolify/VPS mengacu pada `.env.example` (wajib set `AUTH_SECRET`, `POSTGRES_PASSWORD`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, serta konfigurasi email `RESEND_API_KEY` atau `SMTP_*`).
4. Setelah container berjalan pertama kali, jalankan migrasi & seed database di container `app`:
   ```bash
   npx prisma db push
   SEED_ADMIN_EMAIL="admin@domainanda.co.id" SEED_ADMIN_PASSWORD="PasswordKuatAnda!" node prisma/seed.mjs
   ```
5. Pasang domain di Cloudflare (Proxy ON) arahkan ke IP VPS, lalu aktifkan SSL HTTPS.
