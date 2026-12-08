# Codebase Memory — Fresh Consultant React

Baca `AGENTS.md` dan dokumen ini pada awal tugas. Sebelum mengubah tampilan, baca `antislop.md`. Jika dokumen dan kode tidak cocok, ikuti implementasi setelah memeriksanya dan perbarui dokumentasi.

## Project identity

- Deliverable adalah aplikasi React 18/Vite 7 untuk profil perusahaan Fresh Consultant (PT Fresh Galang Mandiri) dan portal pelatihan K3.
- Versi Vite yang dikunci di `package-lock.json` saat ini adalah 7.3.8; `package.json` menyatakan rentang `^7.3.8`.
- Gunakan Node.js 20.19+ atau 22.12+ (Node.js 24 juga kompatibel) dan npm.
- Gunakan `npm run dev` untuk pengembangan lokal dan `npm run build` untuk bundle produksi.
- Tidak ada backend. Data contoh serta perubahan form/admin tersimpan hanya di localStorage browser.

## Runtime flow

1. Vite memuat `index.html` dan `src/main.jsx`.
2. `src/App.jsx` memasang BrowserRouter dan provider toast, autentikasi demo, serta data.
3. Route admin menggunakan `ProtectedAdminRoute`; route publik dibungkus `Layout`.
4. Komponen memakai data awal dari `src/data` dan CRUD context dari `src/context/DataContext.jsx`.
5. Tailwind directives dan CSS token dasar ada di `src/index.css`; konfigurasi warna, font, dan shadow ada di `tailwind.config.js`.

## Key files

- `src/App.jsx`: daftar rute publik/admin.
- `src/main.jsx`: bootstrap React.
- `src/context/DataContext.jsx`: state dan persistensi localStorage untuk empat kumpulan data.
- `src/context/AdminAuthContext.jsx`: autentikasi demo lokal (tidak aman untuk produksi).
- `src/context/ToastContext.jsx`: toast global.
- `src/data/trainings.js`, `articles.js`, `activities.js`, `company.js`: konten awal.
- `src/pages/`: beranda, katalog, detail, pendaftaran, artikel, aktivitas, kontak, tentang.
- `src/pages/admin/`: login dan pengelolaan data demo.
- `src/components/`: navbar, footer, pencarian, kartu, layout, dan komponen bersama.
- `public/images/`: foto hero/pelatihan.
- `package.json`: script Vite dan dependency React, router, motion, ikon, serta Tailwind.

## Behavior and constraints

- Rute publik: `/`, `/tentang-kami`, `/pelatihan`, `/pelatihan/:slug`, `/pendaftaran`, `/artikel`, `/artikel/:slug`, `/aktivitas`, `/kontak`.
- Rute admin: `/admin/login`, `/admin`, `/admin/pendaftaran`, `/admin/pelatihan`, `/admin/artikel`, `/admin/aktivitas`.
- DataContext menggunakan key `fc_trainings_v1`, `fc_registrations_v1`, `fc_articles_v1`, `fc_activities_v1`.
- AdminAuthContext memakai `fc_admin_session_v1` di localStorage atau sessionStorage; demo login adalah `admin@freshconsultant.co.id` / `FreshK3#2026`, dengan fallback sisi klien untuk email domain perusahaan dan sandi minimal enam karakter.
- Jangan menyajikan login demo sisi klien sebagai keamanan nyata. Jangan menambahkan klaim persistensi server yang belum ada.
- Jangan membuat migrasi. Jangan push atau buat repository sebelum diperintah.
- Catat perubahan fitur di `context.md`.

## Setup saat ini

- `package-lock.json` mengunci Vite 7.3.8; script `dev`, `build`, dan `preview` tersedia di `package.json`.
