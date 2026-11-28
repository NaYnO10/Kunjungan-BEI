# Digital Documentation of Industrial Visit – Bursa Efek Indonesia

Website dokumentasi digital kunjungan industri ke Bursa Efek Indonesia (SMK Negeri 2 Jakarta, 2026).
Dibuat dengan HTML5, CSS3, dan JavaScript murni — tanpa backend, tanpa database.

## Cara Membuka

Cukup buka file `index.html` dengan browser (klik dua kali), atau jalankan lewat local server
jika ingin hasil yang lebih stabil.

## Struktur Folder

```
industrial-visit-bei/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── hero-bei.jpg
│   │   ├── foto-01.jpg ... foto-10.jpg
│   └── videos/
│       └── vlog-kunjungan.mp4
└── README.md
```

## Cara Mengganti Isi Website

### 1. Mengganti Foto

Siapkan 10 foto dokumentasi Anda, lalu ganti file di folder `assets/images/`:

- Beri nama foto persis: `foto-01.jpg`, `foto-02.jpg`, ... sampai `foto-10.jpg`
- Ukuran yang disarankan: minimal 1200 x 900 piksel (rasio 4:3)
- Tidak perlu mengubah kode HTML apa pun — galeri otomatis menampilkan foto baru.

Untuk mengganti caption (keterangan) tiap foto, buka `index.html` dan cari bagian
`GALERI FOTO`, lalu ubah teks di dalam `<span class="foto-cap">...</span>`
serta atribut `data-caption="..."` pada figure tersebut.

### 2. Mengganti Foto Hero (Latar Depan)

Ganti file `assets/images/hero-bei.jpg` dengan foto latar yang Anda inginkan
(usulan foto gedung BEI atau foto kelompok). Ukuran disarankan: 1920 x 1080 piksel.
Jika file belum diganti, latar akan menampilkan gradasi navy-gold yang tetap tampil rapi.

### 3. Mengganti Video

- Format file: `.mp4` (gunakan H.264 agar kompatibel di semua browser)
- Ganti file `assets/videos/vlog-kunjungan.mp4` dengan video vlog Anda
- Nama file harus persis `vlog-kunjungan.mp4` — atau edit alamatnya di `index.html`
  pada baris `<source src="assets/videos/vlog-kunjungan.mp4" ...>`

Selama file video belum ada, halaman menampilkan tulisan
"Video dokumentasi akan segera ditambahkan". Begitu file diletakkan, video langsung
dapat diputar otomatis (dengan kontrol play, pause, volume, dan fullscreen bawaan HTML5).

### 4. Mengganti Nama, Kelas, dan Sekolah

Buka `index.html`, cari tulisan `[Nama Siswa]` dan `[Kelas]`
(bagian "IDENTITAS (EDIT DI SINI)"), lalu ganti dengan nama dan kelas Anda.
Nama sekolah sudah terisi: SMK Negeri 2 Jakarta.

### 5. Mengedit Konten Timeline / Kesimpulan

Seluruh teks kegiatan dan refleksi ada di `index.html` — cari bagian
`RANGKAIAN KEGIATAN` dan `KESIMPULAN & REFLEKSI`. Cukup ubah paragrafnya;
ikon dan kartu tidak perlu diubah.

## Fitur

- Landing page hero dengan tombol "Jelajahi Dokumentasi"
- Profil BEI (sejarah, pengertian, fungsi, pasar modal & saham, peran ekonomi)
- Timeline interaktif 8 tahap kegiatan
- Galeri 10 slot foto dengan hover effect + lightbox (navigasi panah & keyboard)
- Video vlog HTML5 dengan placeholder
- Kesimpulan & refleksi + kartu identitas siswa
- Sticky navbar, active navigation, hamburger menu responsif, smooth scrolling,
  scroll reveal, back to top
- Tombol mode terang/gelap yang menyimpan pilihan tema di browser
