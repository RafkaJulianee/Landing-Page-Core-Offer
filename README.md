# Landing Page Core Offer KosinAja: Sistem Website Manajemen Kos

Halaman arahan (*landing page*) untuk penawaran utama (*Core Offer*) bagi pemilik dan pengelola kos:
**Sistem Website Manajemen Kos Terpadu (Paket Starter Rp49.000/bulan, Pro Mitra Rp129.000/bulan, dan Enterprise Rp299.000/bulan).**

## Struktur Berkas

- `index.html`: Struktur semantik halaman, konten materi lengkap, serta pratinjau simulasi layar kontrol pengelola kos.
- `style.css`: Sistem gaya bertema arsitektur hunian kos untuk Mode Siang dan Malam dengan 3 rentang tata letak responsif.
- `script.js`: Logika pengalih tema, menu seluler, simulasi status kamar (`Kosong`, `Terisi`, `Dalam Perbaikan`), kontrak sewa digital, periode laporan keuangan (`Mingguan`, `Bulanan`, `Tahunan`), serta pemilih paket sesuai jumlah kamar.
- `DESIGN.md`: Dokumentasi arah desain, rasio kontras WCAG AA, dan alasan keputusan visual.

## Ringkasan Materi Halaman

1. **Pilihan Paket Berlangganan Sesuai Skala Kos**
   - Pemilih jumlah kamar interaktif yang disinkronkan dengan tabel skema paket resmi:
     - **Paket Starter (Hingga 15 Kamar, Rp49.000/bulan):** Dashboard Terpadu, Pengelolaan Profil & Kamar, Penagihan Manual & Otomatis.
     - **Paket Pro Mitra (Hingga 50 Kamar, Rp129.000/bulan):** Semua Fitur Dasar + Kontrak Digital, Sistem Keluhan Penghuni, Laporan Keuangan Bulanan.
     - **Paket Enterprise (Tanpa Batas Kamar, Rp299.000/bulan):** Seluruh Fitur Lengkap + Prioritas Layanan Bantuan & Rekap Transaksi Cetak Langsung.
   - Penjelasan aktivasi instan pasca-verifikasi pembayaran dan akses website gratis bagi seluruh penghuni kos.

2. **Pengelolaan Profil Kos, Data Kamar, Fasilitas, dan Peraturan**
   - Tampilan informasi bangunan di halaman utama website, pembaruan tiga status ketersediaan unit, rincian fasilitas gedung maupun kamar, serta tata tertib tertulis.

3. **Pengelolaan Pengajuan Sewa, Data Penghuni, dan Kontrak Digital**
   - Alur pemeriksaan pengajuan, persetujuan penuh yang mengaktifkan akun penghuni otomatis, dan penerbitan kontrak sewa digital resmi.

4. **Pengelolaan Tagihan, Verifikasi Pembayaran, Keluhan, dan Laporan Keuangan**
   - Rekapitulasi pemasukan dan pengeluaran berdasarkan periode mingguan, bulanan, atau tahunan yang siap diunduh/dicetak, disertai pengingat tagihan berkala dan penanganan keluhan berfoto.

## Nomor WhatsApp Konsultasi & Aktivasi

Seluruh tombol konsultasi dan aktivasi mengarah langsung ke WhatsApp `085871444639` (`https://wa.me/6285871444639`). Untuk mengganti nomor tujuan, sesuaikan tautan pada `index.html` serta konstanta `WA_NUMBER` di `script.js`:

```javascript
const WA_NUMBER = "6285871444639";
```
