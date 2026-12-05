# DESIGN.md: KosinAja Core Offer Landing Page

## Design Read
Reading this as: core SaaS subscription landing page for Indonesian boarding-house owners and managers (pemilik dan pengelola kos), in a warm architectural property-ledger language, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

## Dial
Dial: ENERGY 2 / RHYTHM 3 / MOTION 1

- **ENERGY 2 (Balanced):** Tegas, terpercaya, dan membumi layaknya pembukuan properti rumah kos yang tertata rapi, tanpa hiasan visual berlebihan.
- **RHYTHM 3 (Varied):** Setiap bagian memiliki susunan tata letak berbeda sesuai bobot kontennya (split hero dengan simulasi layar kontrol utama, pemilih jumlah kamar + tabel skema paket horizontal, etalase profil properti asimetris, lembar spesimen kontrak sewa 2 lajur, blok utama laporan kas mingguan/bulanan/tahunan + 2 kartu pendukung, akordeon tanya jawab, dan tiket aktivasi WhatsApp).
- **MOTION 1 (Calm):** Hanya perubahan status tombol pada hover, fokus keyboard, dan interaksi panel tanpa animasi berulang.

## Identitas & Motif Khas (Identity Motif)
- **Motif Utama:** *Buku Induk Rumah Kos & Plakat Status Pintu Kamar*. Menggunakan penanda status pintu kamar nyata (`Terisi`, `Kosong`, `Dalam Perbaikan`), spesimen kontrak berbatas tegas, serta tabel buku kas properti.
- **Logo:** Wordmark teks murni `KosinAja` tanpa ikon generik.

## Palet Warna (Terverifikasi WCAG AA pada Mode Siang & Malam)

### Mode Siang (Default)
- **Kanvas Utama (`--bg-canvas`):** `#FAF6F0` (Krem Pasir Hangat)
- **Permukaan Kartu (`--bg-surface`):** `#FFFFFF` dan `#F2EAE0` (Plester Hangat)
- **Teks Utama (`--text-primary`):** `#1F1A17` (rasio 16.01:1 di atas `#FAF6F0`)
- **Teks Sekunder (`--text-secondary`):** `#4F433B` (rasio 8.87:1 di atas `#FAF6F0`, 8.02:1 di atas `#F2EAE0`)
- **Warna Inti Brand (`--brand-green`):** `#1E4635` (Hijau Teduh Halaman Kos, rasio 9.84:1 di atas `#FAF6F0`; teks putih di atas `#1E4635` rasio 10.59:1) dengan latar `#E6F0EB`
- **Satu Aksen Sengaja (`--accent-cta`):** `#B84324` (Terakota Genteng Kos, teks putih `#FFFFFF` rasio 5.43:1; hover `#99351A` rasio 7.30:1), khusus pada tombol konversi berlangganan utama
- **Garis Batas Kontrol (`--border-strong`):** `#78695B` (rasio 4.91:1 di atas `#FAF6F0`, di atas ambang 3:1 non-teks)

### Mode Malam
- **Kanvas Utama (`--bg-canvas`):** `#171412`
- **Permukaan Kartu (`--bg-surface`):** `#221D1A` dan `#2C2521`
- **Teks Utama (`--text-primary`):** `#F5EFE8` (rasio 16.06:1 di atas `#171412`)
- **Teks Sekunder (`--text-secondary`):** `#CFC3B6` (rasio 9.64:1 di atas `#221D1A`)
- **Warna Inti Brand (`--brand-green`):** `#8CD1AF` (rasio 9.42:1 di atas `#221D1A`)
- **Satu Aksen Sengaja (`--accent-cta`):** `#E86F4B` dengan teks gelap `#171412` (rasio 5.94:1)
- **Garis Batas Kontrol (`--border-strong`):** `#9E8E80` (rasio 5.27:1 di atas `#221D1A`)

## Tipografi & Skala Responsif
- **Tajuk (`Fraunces`):** Serif humanis yang memberi wibawa kepemilikan properti dan kejelasan hierarki antarbagian.
- **Isi & Tabel (`Plus Jakarta Sans`):** Sans-serif berdaya baca tinggi dengan `font-variant-numeric: tabular-nums` agar tarif paket, nomor kamar, dan angka laporan kas sejajar lurus.
- **Ukuran Fluid:** Menggunakan `clamp()` dan 3 titik perubahan tata letak (`<640px`, `640px-1023px`, `>=1024px`).

## Alasan Satu Baris untuk Setiap Keputusan Utama (R-31)
- **Warna:** Krem pasir, hijau halaman, dan terakota genteng mencerminkan arsitektur rumah kos Indonesia sekaligus menjaga keselarasan identitas di seluruh halaman KosinAja.
- **Tata Letak:** Disusun mengikuti urutan pertimbangan pemilik kos saat memilih platform utama: mencoba layar kontrol, mencocokkan paket jumlah kamar, memeriksa fitur profil & kamar, meninjau alur kontrak digital, melihat rekap laporan keuangan, lalu mengaktifkan akun.
- **Tipografi:** `Fraunces` membedakan judul utama secara berkarakter sementara `Plus Jakarta Sans` menjaga keterbacaan tabel skema paket dan rincian operasional.
- **Spasi:** Variasi kepadatan antarbagian membedakan area bacaan, tabel skema tarif, dan panel simulasi interaktif sesuai dial RHYTHM 3.
- **Radius Sudut:** Tiga radius berbeda (`6px` untuk plakat status dan tombol, `12px` untuk kartu operasional, `16px` untuk panel utama) menjaga kejelasan fungsi tiap komponen.
- **Bayangan:** Bayangan lembut dibatasi pada panel simulasi dashboard dan kartu penutup utama sebagai penanda lapisan fokus.
- **Ikon:** Hanya memakai SVG fungsional yang mewakili arti sebenarnya (matahari/bulan untuk mode tampilan, bangunan rumah untuk properti kos, dan garis menu navigasi seluler).
