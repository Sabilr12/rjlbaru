# PRD: Website RJL Konveksi Wearpack/Coverall

**Usaha:** Rumah Jahit Lestari (RJL) · **Versi:** 1.2 (Draft) · **Tanggal:** 6 Desember 2026

> Catatan: PRD ini disusun dari hasil pembacaan halaman Home situs saat ini. Halaman Products, About Us, List Customer, dan Contact Us belum dibaca, jadi beberapa bagian berisi asumsi yang perlu divalidasi dengan pemilik usaha.

**Perubahan di versi 1.2:** ditambahkan halaman admin khusus untuk mengelola katalog produk, dan fitur multi bahasa (Indonesia dan Inggris).

## 1. Ringkasan

RJL adalah konveksi di Duri, Riau, yang memproduksi coverall/wearpack FRC (Flame Retardant Cloth) dan seragam kantor ukuran S sampai 5XL. Situs saat ini dibuat di Google Sites dan hanya berfungsi sebagai company profile sederhana. Dokumen ini mendefinisikan kebutuhan untuk membangun ulang situs dengan React (Next.js) agar menjadi alat penjualan B2B yang mampu menghasilkan permintaan penawaran (RFQ) dari perusahaan di sektor migas, pertambangan, dan industri. Situs tersedia dalam dua bahasa dan dilengkapi halaman admin agar pemilik usaha bisa mengelola katalog produk sendiri.

## 2. Latar Belakang dan Masalah

Kondisi situs saat ini:

- Halaman Home hanya berisi judul, tagline, satu paragraf, dan dua tombol.
- Tidak ada spesifikasi bahan, sertifikasi, harga acuan, minimal order, atau estimasi waktu produksi.
- Tidak ada form permintaan penawaran. Kontak hanya berupa teks nomor telepon dan email.
- Hanya tersedia dalam satu bahasa, sehingga kurang menjangkau perusahaan asing atau kontraktor internasional.
- Perubahan konten tidak bisa dikelola terstruktur, dan tidak ada katalog yang mudah diperbarui.
- Ada typo pada tagline ("REATARDANT" seharusnya "RETARDANT") dan satu halaman "Untitled page" yang kosong.
- Domain bawaan Google Sites kurang meyakinkan untuk calon pembeli korporat.

Dampaknya, calon pembeli B2B sulit menilai kredibilitas dan kelayakan produk, sehingga harus bertanya manual lewat telepon atau email sebelum bisa mengambil keputusan.

## 3. Tujuan dan Metrik Keberhasilan

### Tujuan bisnis

1. Meningkatkan jumlah permintaan penawaran yang masuk dari perusahaan.
2. Membangun kredibilitas sebagai produsen wearpack FRC yang terpercaya.
3. Mengurangi waktu tim penjualan menjawab pertanyaan dasar yang berulang.
4. Menjangkau pembeli berbahasa Inggris lewat versi dua bahasa.
5. Memungkinkan pemilik usaha memperbarui katalog sendiri tanpa bantuan developer.

### Metrik (target awal, perlu dikonfirmasi pemilik usaha)

| Metrik | Target 3 bulan setelah rilis |
|---|---|
| Jumlah RFQ via form atau WhatsApp per bulan | 20 |
| Rasio klik tombol WhatsApp/RFQ terhadap pengunjung | minimal 4% |
| Skor Lighthouse mobile (performa) | di atas 80 |
| Halaman produk muncul di Google untuk kata kunci "wearpack FRC Riau" | 10 besar |
| Waktu admin menambah satu produk baru (dua bahasa) | di bawah 10 menit |
| Produk yang punya terjemahan lengkap (ID dan EN) | 100% produk yang dipublikasikan |

## 4. Target Pengguna

| Persona | Deskripsi | Kebutuhan utama |
|---|---|---|
| Purchasing/Procurement perusahaan | Staf pengadaan di perusahaan migas, kontraktor, atau pabrik di Riau dan sekitarnya | Spesifikasi bahan, sertifikasi, harga, MOQ, lead time, referensi klien |
| HSE/Safety Officer | Penanggung jawab keselamatan kerja | Bukti standar FRC, detail perlindungan, hasil uji bahan |
| Admin/HRD kantor | Pemesan seragam kantor | Pilihan model, ukuran, kemudahan pesan jumlah besar |
| Pembeli internasional | Kontraktor atau perusahaan asing yang beroperasi di Indonesia | Informasi produk dalam bahasa Inggris |
| Admin RJL | Staf atau pemilik yang mengelola katalog | Menambah, mengubah, menyembunyikan produk dengan mudah lewat halaman admin |

## 5. Ruang Lingkup

### Termasuk (MVP)

- Situs company profile dan katalog produk, tanpa pembayaran online.
- Form permintaan penawaran dan tombol WhatsApp.
- Halaman produk dengan spesifikasi lengkap.
- Halaman klien, tentang kami, dan kontak.
- **Multi bahasa: Indonesia (default) dan Inggris.**
- **Halaman admin khusus untuk mengelola katalog produk (login, tambah, ubah, hapus, unggah foto, publish/draft).**
- SEO dasar (termasuk SEO multi bahasa), analitik, dan domain sendiri.

### Tidak termasuk (di luar MVP)

- Halaman admin untuk hal selain katalog (misalnya mengubah teks halaman Home, Tentang Kami, atau mengelola RFQ). RFQ cukup dikirim ke email dan WhatsApp.
- Keranjang belanja dan pembayaran online.
- Akun pelanggan dan riwayat pesanan.
- Pelacakan status produksi.
- Bahasa selain Indonesia dan Inggris.
- Terjemahan otomatis oleh mesin. Terjemahan diisi manual oleh admin.

## 6. Struktur Informasi

Alamat halaman memakai awalan bahasa, misalnya `/id/produk` dan `/en/products`.

1. **Home**
2. **Produk**
   - Wearpack/Coverall FRC
   - Seragam Kantor
   - Detail produk (satu halaman per produk)
3. **Standar dan Bahan** (sertifikasi, jenis kain FRC, perawatan)
4. **Klien Kami** (daftar customer)
5. **Tentang Kami**
6. **Minta Penawaran** (form RFQ)
7. **Kontak**
8. **Admin** (`/admin`, tidak tampil di menu publik dan tidak diindeks Google)
   - Login
   - Daftar produk
   - Tambah/ubah produk
   - Kelola kategori

Pengalih bahasa (ID | EN) tampil di header setiap halaman. Halaman "Untitled page" dihapus atau diisi.

## 7. Kebutuhan Fungsional

Prioritas: **P0** wajib untuk rilis, **P1** penting, **P2** nanti.

### 7.1 Home

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-01 | Hero berisi proposisi nilai, foto produk, dan dua tombol: "Minta Penawaran" dan "Chat WhatsApp" | P0 |
| F-02 | Ringkasan keunggulan (bahan FRC, ukuran hingga 5XL, produksi custom, pengerjaan di Riau) | P0 |
| F-03 | Ringkasan kategori produk dengan tautan ke katalog | P0 |
| F-04 | Strip logo klien | P1 |
| F-05 | Alur pemesanan singkat (konsultasi, sampel, produksi, pengiriman) | P1 |

### 7.2 Katalog dan Detail Produk (sisi publik)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-10 | Daftar produk dengan foto, nama, deskripsi singkat, dan filter kategori; data diambil dari database yang diisi lewat halaman admin | P0 |
| F-11 | Halaman detail berisi galeri foto, jenis bahan, gramasi, warna, fitur (reflektif, saku, ritsleting, dll.), tabel ukuran S sampai 5XL | P0 |
| F-12 | Informasi MOQ, estimasi lead time, dan opsi kustomisasi (logo bordir, sablon, nama) | P0 |
| F-13 | Tombol "Minta Penawaran" yang membawa nama produk ke form | P0 |
| F-14 | Hanya produk berstatus *published* yang tampil ke publik | P0 |
| F-15 | Unduh katalog/brosur PDF | P1 |
| F-16 | Panduan ukuran dan cara mengukur | P1 |

### 7.3 Standar dan Bahan

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-20 | Penjelasan apa itu FRC, perbedaannya dengan kain biasa, dan standar yang dipenuhi | P0 |
| F-21 | Tampilan sertifikat atau hasil uji bahan, bila tersedia | P1 |
| F-22 | Panduan perawatan dan masa pakai | P2 |

### 7.4 Permintaan Penawaran (RFQ) dan Kontak

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-30 | Form berisi: nama, perusahaan, email, nomor WhatsApp, produk, perkiraan jumlah, ukuran/rincian, tenggat, catatan, dan unggah lampiran (desain/logo) | P0 |
| F-31 | Notifikasi email ke tim RJL saat ada RFQ baru, dan email konfirmasi ke pengirim (dalam bahasa yang dipilih pengunjung) | P0 |
| F-32 | Tombol WhatsApp melayang (floating) dengan pesan otomatis yang terisi nama produk | P0 |
| F-33 | Perlindungan spam (captcha atau honeypot) | P0 |
| F-34 | Peta lokasi dan jam operasional | P1 |

### 7.5 Klien dan Tentang Kami

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-40 | Halaman klien dengan logo dan nama perusahaan (dengan izin klien) | P0 |
| F-41 | Profil perusahaan, tahun berdiri, kapasitas produksi, dan foto workshop | P0 |
| F-42 | Testimoni atau studi kasus singkat | P2 |

### 7.6 Halaman Admin Katalog

Cakupan admin dibatasi pada pengelolaan katalog produk dan kategorinya.

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-50 | Login admin dengan email dan kata sandi; semua halaman `/admin` dan API admin hanya bisa diakses setelah login | P0 |
| F-51 | Daftar produk berisi foto kecil, nama, kategori, status, dan tanggal ubah; ada pencarian dan filter status/kategori | P0 |
| F-52 | Tambah dan ubah produk dengan kolom: nama (ID dan EN), slug, kategori, deskripsi (ID dan EN), bahan, gramasi, warna, ukuran tersedia, fitur, MOQ, lead time, opsi kustomisasi, status (draft/published), tandai produk unggulan | P0 |
| F-53 | Unggah beberapa foto per produk, atur urutan, tentukan foto utama; otomatis dikompres dan diubah ukurannya | P0 |
| F-54 | Hapus produk dengan konfirmasi; opsi arsipkan/sembunyikan sebagai pengganti hapus permanen | P0 |
| F-55 | Pratinjau produk sebelum dipublikasikan, termasuk pratinjau versi ID dan EN | P1 |
| F-56 | Kelola kategori (tambah, ubah nama dalam ID dan EN, urutan tampil) | P1 |
| F-57 | Indikator kelengkapan terjemahan; produk tidak bisa dipublikasikan bila terjemahan Inggris kosong (bisa dinonaktifkan oleh admin dengan peringatan) | P1 |
| F-58 | Perubahan di admin langsung terlihat di situs publik (revalidasi cache otomatis) | P0 |
| F-59 | Tampilan admin nyaman dipakai di ponsel | P1 |
| F-60 | Daftar akun admin lebih dari satu orang dan ubah kata sandi | P2 |
| F-61 | Riwayat perubahan (siapa mengubah apa dan kapan) | P2 |

### 7.7 Multi Bahasa (Indonesia dan Inggris)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-70 | Dua bahasa: Indonesia (default) dan Inggris, dengan awalan alamat `/id` dan `/en` | P0 |
| F-71 | Pengalih bahasa di header; saat pindah bahasa, pengunjung tetap berada di halaman yang setara | P0 |
| F-72 | Semua teks antarmuka (menu, tombol, label form, pesan error, footer) tersedia dalam dua bahasa lewat file terjemahan | P0 |
| F-73 | Konten produk dan kategori disimpan per bahasa di database dan diisi lewat admin | P0 |
| F-74 | Bahasa awal ditentukan dari bahasa browser pengunjung, tetapi pilihan manual selalu menang dan diingat (cookie) | P1 |
| F-75 | Tag `hreflang`, judul/meta, dan sitemap tersedia untuk setiap bahasa | P0 |
| F-76 | Format angka, tanggal, dan satuan mengikuti bahasa yang dipilih | P1 |
| F-77 | Bila terjemahan suatu konten belum ada, tampilkan versi Indonesia sebagai cadangan, bukan halaman kosong | P0 |
| F-78 | Email konfirmasi RFQ dikirim sesuai bahasa yang dipakai pengunjung saat mengirim form | P1 |
| F-79 | Teks halaman statis (Home, Tentang Kami, Standar dan Bahan) dalam dua bahasa disimpan di file terjemahan, diubah oleh developer | P0 |

## 8. Kebutuhan Non-Fungsional

- **Performa:** halaman utama termuat di bawah 3 detik pada jaringan 4G; gambar dikompres, memakai `next/image` dan lazy loading.
- **Responsif:** mobile-first, karena mayoritas pengunjung diperkirakan membuka dari ponsel.
- **SEO:** judul dan meta unik per halaman dan per bahasa, `hreflang`, sitemap per bahasa, data terstruktur produk, URL bersih, dan kata kunci lokal (Duri, Riau, Pekanbaru). Halaman dirender di server (SSR/SSG). Halaman `/admin` memakai `noindex`.
- **Keamanan umum:** HTTPS, validasi input di server, batas ukuran dan tipe file unggahan, perlindungan spam, kunci API disimpan di environment variable.
- **Keamanan admin:** kata sandi disimpan dalam bentuk hash, sesi memakai cookie `httpOnly`, pembatasan percobaan login, semua operasi tulis dicek ulang di server (bukan hanya disembunyikan di tampilan), dan unggahan hanya menerima gambar dengan tipe dan ukuran yang diizinkan.
- **Aksesibilitas:** kontras warna memadai, teks alternatif pada gambar (per bahasa), navigasi keyboard dasar.
- **Privasi:** data RFQ hanya dipakai untuk menindaklanjuti penawaran, dan halaman kebijakan privasi singkat tersedia dalam dua bahasa.
- **Keterpeliharaan:** kode rapi dan terdokumentasi (TypeScript), konten dipisahkan dari komponen UI, dan data di database dapat dicadangkan.
- **Analitik:** pelacakan kunjungan per bahasa, klik WhatsApp, pengiriman form, dan produk paling banyak dilihat.

## 9. Arah Desain

- Kesan profesional, industrial, dan terpercaya; warna dasar gelap/netral dengan aksen oranye safety atau kuning.
- Foto produk asli dan foto workshop diutamakan dibanding gambar stok.
- Tombol ajakan bertindak (RFQ dan WhatsApp) selalu terlihat di setiap halaman.
- Tipografi tegas dan mudah dibaca, tabel spesifikasi jelas.
- Tata letak harus tetap rapi saat teks Inggris lebih panjang atau lebih pendek dari teks Indonesia.
- Halaman admin berfokus pada kemudahan: tabel produk yang bersih, form bertab per bahasa (ID | EN), dan unggah foto dengan seret-lepas.

## 10. Arsitektur dan Stack Teknis

Keputusan: membangun dengan **React melalui Next.js**, bukan React polos, supaya halaman bisa dirender di server dan ramah SEO. Karena katalog kini dikelola lewat halaman admin buatan sendiri, data produk disimpan di database, bukan di file JSON atau CMS pihak ketiga.

| Kebutuhan | Pilihan | Alasan |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | React dengan render di server, bagus untuk SEO |
| Styling | Tailwind CSS | Cepat membuat tampilan responsif |
| Multi bahasa | `next-intl` | Routing `/id` dan `/en`, file terjemahan, dan dukungan `hreflang` |
| Database | PostgreSQL (Supabase atau Neon) | Menyimpan produk, kategori, dan akun admin |
| ORM | Prisma atau Drizzle | Akses data yang aman dan bertipe |
| Autentikasi admin | Auth.js (kredensial) atau Supabase Auth | Login dan sesi admin |
| Penyimpanan foto | Supabase Storage atau Cloudinary | Hosting serverless tidak menyimpan file permanen; Cloudinary juga mengoptimalkan gambar |
| Form dan validasi | React Hook Form + Zod | Validasi sama di sisi klien dan server |
| Form RFQ | API route Next.js + layanan email (mis. Resend) | Notifikasi ke tim RJL dan konfirmasi ke pengirim |
| Anti-spam | Cloudflare Turnstile atau reCAPTCHA | Gratis dan ringan |
| WhatsApp | Tautan `wa.me` dengan pesan otomatis | Tidak butuh backend |
| Analitik | Google Analytics atau Plausible | Lacak klik WhatsApp dan submit form |
| Hosting | Vercel, deploy otomatis dari GitHub | Paket gratis tersedia, mendukung domain sendiri |
| Domain dan email | `.com` atau `.co.id` + email domain (mis. `sales@namadomain.com`) | Lebih kredibel untuk B2B |
| Editor | VS Code | Alat pengembangan |

### Model data (ringkas)

- **Category:** id, slug, nama_id, nama_en, urutan.
- **Product:** id, slug, category_id, nama_id, nama_en, deskripsi_id, deskripsi_en, bahan, gramasi, warna, ukuran (daftar), fitur_id, fitur_en, moq, lead_time, kustomisasi_id, kustomisasi_en, status (draft/published), unggulan, dibuat, diubah.
- **ProductImage:** id, product_id, url, alt_id, alt_en, urutan, utama.
- **AdminUser:** id, email, password_hash, peran, dibuat.
- **RFQ (opsional di fase berikutnya):** id, data form, bahasa, dibuat.

### Langkah awal pengembangan

1. Install Node.js (versi LTS) dan VS Code.
2. Buat project: `npx create-next-app@latest rjl-konveksi` (pilih TypeScript, Tailwind, App Router).
3. Pasang `next-intl`, Prisma, dan Auth.js, lalu hubungkan ke database.
4. Buat halaman publik (Home, Produk, RFQ, dan lainnya) dengan routing `/id` dan `/en`.
5. Buat halaman `/admin` untuk login dan CRUD produk.
6. Jalankan `npm run dev`, lalu buka `localhost:3000`.
7. Simpan kode di GitHub, sambungkan ke Vercel, isi environment variable, dan pasang domain.

### Pertimbangan

- Admin dibuat sendiri, sehingga ada biaya pengembangan dan perawatan tambahan dibanding memakai CMS siap pakai (mis. Sanity). Alternatifnya, CMS siap pakai bisa dipertimbangkan bila anggaran atau waktu terbatas, tetapi keputusan saat ini adalah admin buatan sendiri khusus katalog.
- Teks halaman statis (Home, Tentang Kami, dan sejenisnya) tidak dikelola lewat admin, sehingga perubahannya butuh developer.
- Lebih banyak bagian yang bergerak (database, autentikasi, penyimpanan foto), sehingga perlu pencadangan dan pemantauan dasar.

## 11. Alur Pengguna Utama

### Pembeli

1. Purchasing mencari "wearpack FRC" di Google dan membuka halaman produk (dalam bahasa yang sesuai).
2. Membaca spesifikasi bahan, tabel ukuran, MOQ, dan lead time.
3. Mengecek halaman klien untuk menilai kredibilitas.
4. Mengisi form RFQ atau menekan tombol WhatsApp.
5. Tim RJL menerima notifikasi, menghubungi pemohon, lalu mengirim penawaran.

### Admin

1. Admin membuka `/admin` dan login.
2. Memilih "Tambah produk", mengisi data dalam tab Indonesia dan Inggris.
3. Mengunggah foto dan mengatur urutannya.
4. Menyimpan sebagai draft, melihat pratinjau, lalu mengubah status menjadi published.
5. Produk tampil di situs publik dalam kedua bahasa.

## 12. Rencana Rilis

| Fase | Cakupan | Estimasi |
|---|---|---|
| Fase 0 | Kumpulkan konten: foto produk, spesifikasi bahan, sertifikat, daftar klien, harga/MOQ/lead time, serta terjemahan Inggris | 1 sampai 2 minggu |
| Fase 1 | Fondasi: setup project, database, routing multi bahasa, autentikasi admin, dan model data | 2 minggu |
| Fase 2 (MVP) | Halaman publik dua bahasa, katalog dari database, halaman admin katalog (CRUD, foto, draft/published), RFQ, WhatsApp, SEO dasar, analitik, deploy | 4 sampai 6 minggu |
| Fase 3 | Pratinjau, kelola kategori, banyak akun admin, riwayat perubahan, brosur PDF, panduan ukuran, halaman standar dan bahan lengkap | 3 sampai 4 minggu |
| Fase 4 | Testimoni/studi kasus, blog edukasi keselamatan kerja, penyimpanan RFQ di database | Menyusul |

Perkiraan total sampai MVP: sekitar 7 sampai 10 minggu, di luar pengumpulan konten.

## 13. Risiko dan Ketergantungan

| Risiko | Mitigasi |
|---|---|
| Konten (foto, spesifikasi, sertifikat) terlambat disiapkan | Mulai Fase 0 lebih awal, tetapkan penanggung jawab konten |
| Kualitas terjemahan Inggris rendah atau terlambat | Tetapkan penerjemah atau peninjau, gunakan bahasa Indonesia sebagai cadangan, dan beri indikator kelengkapan di admin |
| Klaim standar FRC tanpa bukti sertifikat | Hanya cantumkan klaim yang bisa dibuktikan dengan dokumen |
| Logo klien dipakai tanpa izin | Minta persetujuan tertulis sebelum menampilkan |
| Banyak RFQ spam | Captcha dan validasi form di server |
| Celah keamanan di halaman admin | Autentikasi, cek hak akses di server, batasan unggah, pembatasan login, dan pembaruan dependensi berkala |
| Kehilangan data katalog | Cadangan database otomatis dan ekspor berkala |
| Scope melebar (admin diminta mengelola semua konten) | Batasi admin MVP pada katalog saja, dan catat permintaan lain untuk fase berikutnya |
| Waktu dan biaya pengembangan membengkak | Batasi MVP pada fitur P0 dan rilis bertahap |
| Admin salah mengisi data | Validasi form, status draft, dan pratinjau sebelum publish |

## 14. Pertanyaan Terbuka

1. Standar atau sertifikasi apa yang benar-benar dimiliki bahan FRC RJL?
2. Berapa MOQ, kisaran harga, dan lead time produksi yang boleh ditampilkan?
3. Apakah harga ditampilkan terbuka atau hanya lewat penawaran?
4. Siapa yang akan menjawab RFQ dan seberapa cepat target responnya?
5. Apakah domain dan email perusahaan sudah ada?
6. Siapa yang menerjemahkan konten ke bahasa Inggris, dan siapa yang mengisinya di admin?
7. Berapa orang yang akan memakai halaman admin, dan apakah perlu peran berbeda (misalnya editor dan pemilik)?
8. Apakah bahasa lain di luar Indonesia dan Inggris dibutuhkan nanti?
9. Siapa yang akan mengembangkan dan merawat situs (sendiri atau freelancer)?
10. Berapa anggaran dan target tanggal rilis?
