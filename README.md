# Fresh Consultant — Aplikasi React

Aplikasi React untuk company profile dan portal pelatihan serta sertifikasi K3 Fresh Consultant (PT Fresh Galang Mandiri). Aplikasi menyediakan halaman publik dan panel admin demo.

## Kebutuhan

- Node.js 20.19+ atau 22.12+ (Node.js 24 juga didukung Vite 7).
- npm.

## Menjalankan secara lokal

1. Buka terminal di folder project.
2. Pasang dependency: `npm install`.
3. Jalankan server pengembangan: `npm run dev`.
4. Buka alamat lokal yang ditampilkan Vite di terminal, biasanya `http://localhost:5173`.

Di Windows PowerShell, gunakan `npm.cmd` jika kebijakan eksekusi memblokir `npm.ps1` (contoh: `npm.cmd install`, lalu `npm.cmd run dev`).

Untuk membuat bundle produksi jalankan `npm run build`. Untuk melihat hasil build secara lokal jalankan `npm run preview`.

## Rute

- `/` — Beranda
- `/tentang-kami` — Tentang Kami
- `/pelatihan` dan `/pelatihan/:slug` — Katalog dan detail pelatihan
- `/pendaftaran` — Wizard kebutuhan pelatihan
- `/artikel` dan `/artikel/:slug` — Artikel
- `/aktivitas` — Galeri aktivitas
- `/kontak` — Informasi dan formulir kontak
- `/admin/login` dan `/admin/*` — Panel admin demo

## Struktur

```text
src/
  components/       Komponen publik, navigasi, footer, dan komponen admin
  context/          State data, sesi demo, dan toast
  data/             Data contoh pelatihan, artikel, aktivitas, dan perusahaan
  pages/            Halaman publik dan admin
  utils/            Validasi bersama
  App.jsx           Routing aplikasi
  main.jsx          Bootstrap React
  index.css         Tailwind directives dan token CSS
public/images/      Foto lokal
```

## Batasan demo

- Data awal berada di source dan perubahan disimpan di `localStorage` browser. Tidak ada database atau backend API.
- Login admin adalah simulasi sisi klien. Akun demo: `admin@freshconsultant.co.id` dengan kata sandi `FreshK3#2026`. Kode juga menerima email lain yang berakhiran `@freshconsultant.co.id` dengan kata sandi minimal enam karakter. Aturan dan sesi berada di `src/context/AdminAuthContext.jsx`; mekanisme ini **tidak aman untuk produksi**.
- Kiriman formulir tidak tersimpan di server dan form kontak tidak mengirim email.
- Data browser disimpan terpisah pada key `fc_trainings_v1`, `fc_registrations_v1`, `fc_articles_v1`, `fc_activities_v1`, dan `fc_admin_session_v1`. Menghapus data situs di browser akan menghapus perubahan demo lokal.
- Verifikasi identitas perusahaan, kontak, foto, dan klaim sertifikasi sebelum dipublikasikan.

Pedoman visual ada di [antislop.md](antislop.md), aturan kerja di [AGENTS.md](AGENTS.md), dan peta implementasi di [codebase-memory.md](codebase-memory.md).
