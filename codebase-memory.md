# Codebase Memory — Fresh Consultant React

Baca `AGENTS.md` dan dokumen ini pada awal tugas. Sebelum mengubah tampilan, baca `antislop.md`. Jika dokumen dan kode tidak cocok, ikuti implementasi setelah memeriksanya dan perbarui dokumentasi.

## Project identity

- Deliverable adalah aplikasi React 18/Vite 7 untuk profil perusahaan Fresh Consultant (PT Fresh Galang Mandiri) dan portal pelatihan K3, dengan backend Laravel 12 di `backend/`.
- Versi Vite yang dikunci di `package-lock.json` saat ini adalah 7.3.8; `package.json` menyatakan rentang `^7.3.8`.
- Gunakan Node.js 20.19+ atau 22.12+ (Node.js 24 juga kompatibel) dan npm.
- Gunakan `npm run dev` untuk pengembangan lokal dan `npm run build` untuk bundle produksi.
- Backend Laravel berada di `backend/`, terintegrasi untuk katalog/pengelolaan pelatihan, autentikasi admin, dan pendaftaran, tetapi belum dijalankan. Data pelatihan memakai MySQL saat API aktif dengan localStorage sebagai cadangan; pendaftaran hanya memakai MySQL tanpa data dummy/fallback lokal. Artikel dan aktivitas tetap lokal.

## Runtime flow

1. Vite memuat `index.html` dan `src/main.jsx`.
2. `src/App.jsx` memasang BrowserRouter dan provider toast, autentikasi demo, serta data.
3. Route admin menggunakan `ProtectedAdminRoute`; route publik dibungkus `Layout`.
4. Komponen memakai data awal dari `src/data` dan CRUD context dari `src/context/DataContext.jsx`.
5. Tailwind directives dan CSS token dasar ada di `src/index.css`; konfigurasi warna, font, dan shadow ada di `tailwind.config.js`.

## Key files

- `src/App.jsx`: daftar rute publik/admin.
- `src/main.jsx`: bootstrap React.
- `src/context/DataContext.jsx`: state katalog pelatihan dari API Laravel dengan fallback localStorage, pendaftaran dari API MySQL, serta persistensi lokal untuk artikel dan aktivitas.
- CRUD pelatihan admin berada di `src/pages/admin/AdminTrainingsPage.jsx`; katalog dan detail publik membaca data pelatihan yang sama melalui `DataContext`. API MySQL adalah sumber utama saat tersedia; key `fc_trainings_v1` menjadi fallback lokal.
- `src/context/AdminAuthContext.jsx`: autentikasi sesi Laravel; login demo lokal hanya menjadi fallback saat backend tidak tersedia dan bukan autentikasi produksi.
- `src/context/ToastContext.jsx`: toast global.
- `src/data/trainings.js`, `articles.js`, `activities.js`, `company.js`: konten awal.
- `src/pages/`: beranda, katalog, detail, pendaftaran, artikel, aktivitas, kontak, tentang.
- `src/pages/admin/`: login dan pengelolaan data admin.
- `src/components/`: navbar, footer, pencarian, kartu, layout, dan komponen bersama.
- `public/images/`: foto hero/pelatihan.
- `package.json`: script Vite dan dependency React, router, motion, ikon, serta Tailwind.
- `backend/`: aplikasi Laravel 12 (framework `v12.75.0` terkunci di `backend/composer.lock`); API katalog terhubung ke React, backend belum dijalankan.
- `backend/app/Http/Controllers/TrainingController.php`: controller utama katalog pelatihan; mendelegasikan ke `Api/TrainingApiController.php` yang memberi respons JSON.
- `backend/app/Http/Controllers/AdminController.php` dan `Api/AdminApiController.php`: login admin berbasis sesi Laravel dengan hash sandi dari environment.
- `backend/app/Http/Controllers/RegistrationController.php` dan `AdminController.php`: controller utama meneruskan operasi pendaftaran ke `Api/RegistrationApiController.php`; API mengembalikan JSON untuk React.
- `backend/app/Mail/RegistrationStatusMail.php` dan `backend/resources/views/emails/registration-status.blade.php`: template email keputusan pendaftaran; SMTP memakai akun admin yang dikonfigurasi lewat `.env`.
- `src/lib/api.js`: klien fetch same-origin dengan sesi cookie dan CSRF; `vite.config.js` mem-proxy `/api` ke backend lokal.
- `database/manual-sql/`: tempat berkas SQL manual jika perubahan skema diminta; `drift-log.md` mencatat perubahan tabel/kolom.
- `database/manual-sql/2026-12-08_create_trainings_table.sql`: skema manual tabel pelatihan; `2026-12-08_seed_current_trainings.sql` mengisi 16 program awal. Keduanya belum diterapkan.
- `database/manual-sql/2026-12-09_create_registrations_table.sql`: skema manual pendaftaran; belum diterapkan.
- `database/manual-sql/2026-12-10_seed_sample_registrations.sql`: tiga data contoh pendaftaran terkait program training; opsional, idempotent, belum diterapkan.

## Behavior and constraints

- Rute publik: `/`, `/tentang-kami`, `/pelatihan`, `/pelatihan/:slug`, `/pendaftaran`, `/artikel`, `/artikel/:slug`, `/aktivitas`, `/kontak`.
- Rute admin: `/admin/login`, `/admin`, `/admin/pendaftaran`, `/admin/pelatihan`, `/admin/artikel`, `/admin/aktivitas`.
- DataContext menggunakan key `fc_trainings_v1`, `fc_articles_v1`, dan `fc_activities_v1`; pendaftaran dikelola hanya melalui API MySQL dan key pendaftaran lokal lama (`fc_registrations_v1`) dibersihkan saat aplikasi dibuka.
- Pendaftaran publik dan manual admin masuk ke tabel `registrations`; perubahan status final mengirim email SMTP dari `bocahterhormat628@gmail.com`. Isi `MAIL_PASSWORD` dengan App Password Gmail sebelum mengandalkan pengiriman email; jika kirim gagal, status tetap tersimpan dan admin dapat mencoba ulang.
- AdminAuthContext memakai `fc_admin_session_v1` sebagai penanda sesi UI; autentikasi backend menggunakan sesi Laravel, CSRF, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD_HASH`. Fallback lokal hanya berlaku saat API tidak tersedia dan bukan keamanan produksi.
- Jangan menyajikan fallback login sisi klien sebagai keamanan nyata. Jelaskan batasan server untuk data yang belum diintegrasikan.
- Jangan membuat migrasi. Jangan push atau buat repository sebelum diperintah.
- Jangan menjalankan backend tanpa perintah pengguna. Jika perubahan skema diminta, gunakan SQL manual di `database/manual-sql/` dan catat drift di `drift-log.md`; jangan membuat atau menjalankan migration.
- Controller backend menggunakan dua lapis: View -> controller utama -> controller API (array/JSON) -> controller utama -> View.
- React memanggil endpoint pada controller utama; controller utama mendelegasikan ke controller API dan meneruskan JSON untuk digunakan View React.
- Endpoint baca pelatihan bersifat publik; tambah/edit/hapus memerlukan sesi admin Laravel dan token CSRF.
- Scaffold bawaan Laravel tidak boleh memperkenalkan migration. Hook migration scaffold telah dihapus dari `backend/composer.json`; direktori migration dan SQLite hasil scaffold juga telah dibersihkan.
- Catat perubahan fitur di `context.md`.

## Setup saat ini

- `package-lock.json` mengunci Vite 7.3.8; script `dev`, `build`, dan `preview` tersedia di `package.json`.
