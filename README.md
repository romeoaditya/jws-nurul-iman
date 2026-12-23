# JWS Kiosk — Masjid Jami Nurul Iman

Aplikasi **Jadwal Waktu Sholat (JWS) Kiosk** berbasis **React + Vite + Tailwind CSS** untuk layar TV/display masjid.

## Fitur Utama

- **Jadwal Sholat Otomatis (Kota Depok / ID `1225`)**: Mengambil jadwal dari API `api.myquran.com` dengan cache `localStorage`, sinkronisasi jam presisi per detik, serta fitur **Koreksi Jadwal (`±10` menit)**.
- **Background Dinamis per Waktu Sholat**: Crossfade otomatis antar 6 latar belakang lokal (`shubuh.png`, `syuruq.png`, `zuhur.png`, `ashar.png`, `magrib.png`, `isya.png`).
- **4 Halaman Rotasi Otomatis**:
  1. **JWS**: Jam utama, countdown jadwal berikutnya, info pengingat, dan 6 kartu waktu sholat (menyorot waktu sholat yang sedang berlangsung).
  2. **Petugas Sholat Jum'at**: Imam, Khotib, Muadzin, dan Bilal.
  3. **Laporan Kas Masjid**: Uang Masuk, Digunakan, Sisa, dan Keterangan.
  4. **Galeri Kegiatan**: Slideshow foto full-screen (hingga 8 slot) dengan upload langsung & kompresi otomatis (`WebP` maks `1920px`).
- **Overlay Fase Sholat & Jum'at**: Hitung mundur otomatis untuk fase Menuju Sholat, Adzan, Iqomah, serta Tausiyah, Adzan, dan Khutbah Jum'at, lengkap dengan tombol test manual.
- **Panel Pengaturan Mobile-Friendly**: Mudah diatur dari HP maupun desktop (klik nama masjid di TopBar atau tekan tombol `S`), dengan proteksi password untuk mengubah nama masjid dan dukungan sinkronisasi lintas tab/Firebase RTDB.

## Menjalankan Proyek

```bash
# Install dependencies
npm install

# Jalankan mode development
npm run dev

# Build untuk produksi
npm run build
```

## Pintasan Keyboard

- `S` — Buka Pengaturan
- `1` / `2` / `3` / `4` — Pindah halaman manual (JWS / Jum'at / Kas / Galeri)
- `Esc` — Tutup modal Pengaturan / Verifikasi Password

## Struktur Singkat

- `index.html` — Entry point Vite yang memuat React (`src/main.jsx`) dan Google Fonts
- `public/images/` — Aset gambar lokal (`backgrounds/`, `icons/`, `gallery/`)
- `src/components/kiosk/` — Komponen utama layar kiosk (`TopBar`, `ClockWidget`, `MarqueeBar`, `BackgroundLayer`, `PhaseOverlay`)
- `src/components/pages/` — 4 halaman display (`PrayerPage`, `JumatPage`, `AnnouncementPage`, `GalleryPage`)
- `src/components/settings/` — Modal & form pengaturan responsif
- `src/hooks/` & `src/utils/` — Clock sync, fetch jadwal sholat, kompresi gambar, normalisasi config, dan Firebase sync
