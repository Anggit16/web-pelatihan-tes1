# Fresh Consultant — Aplikasi React

Aplikasi React untuk company profile dan portal pelatihan serta sertifikasi K3 Fresh Consultant (PT Fresh Galang Mandiri), dengan backend Laravel 12 terpisah di `backend/`. Frontend menyediakan halaman publik dan panel admin.

## Kebutuhan

- Node.js 20.19+ atau 22.12+ (Node.js 24 juga didukung Vite 7).
- npm.

## Menjalankan secara lokal

Untuk CRUD pelatihan tersimpan di MySQL dan terlihat oleh semua pengunjung, jalankan MySQL, backend Laravel, dan frontend Vite. Jangan jalankan migration; tabel dibuat dari SQL manual.

1. Buka Laragon dan nyalakan **MySQL**. Buat database `fresh_consultant` lewat pengelola database Laragon.
2. Pilih database tersebut dan jalankan berkas SQL berikut satu kali:
   - `database/manual-sql/2026-12-08_create_trainings_table.sql`
   - `database/manual-sql/2026-12-08_seed_current_trainings.sql`
   - `database/manual-sql/2026-12-09_create_registrations_table.sql`
   - Opsional: `database/manual-sql/2026-12-10_seed_sample_registrations.sql` untuk tiga data contoh pendaftaran.
3. Pastikan `backend/.env` memakai koneksi MySQL database itu. Workspace ini sudah dikonfigurasi untuk `127.0.0.1:3306`, database `fresh_consultant`, user `root`, dan sandi kosong. Sesuaikan jika pengaturan Laragon Anda berbeda.
4. Buka **Terminal 1** (PowerShell) untuk Laravel:

   ```powershell
   Set-Location "D:\MY PROJECT\tahap tes PT Arena Wisata Mandiri\tes1-wordpress-opc\backend"
   php artisan serve --host=127.0.0.1 --port=8000
   ```

5. Buka **Terminal 2** (PowerShell) untuk React/Vite:

   ```powershell
   Set-Location "D:\MY PROJECT\tahap tes PT Arena Wisata Mandiri\tes1-wordpress-opc"
   npm.cmd run dev
   ```

   Jika dependency frontend belum terpasang, jalankan `npm.cmd install` satu kali dari root project sebelum `npm.cmd run dev`.
6. Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

Untuk membuka admin, masuk ke `http://localhost:5173/admin/login`. Email admin lokal adalah `bocahterhormat628@gmail.com`; sandi mengikuti hash di `backend/.env`. Jangan gunakan sandi demo di server publik.

Jika hanya ingin melihat frontend tanpa API, jalankan `npm.cmd run dev` dari root. Aplikasi memakai cache/localStorage untuk mode tersebut; perubahan lokal tidak dibagikan ke pengunjung lain.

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

- Data katalog pelatihan dikelola melalui API MySQL saat backend tersedia; localStorage menjadi cadangan mode offline. Pendaftaran publik dan manual admin tersimpan melalui API MySQL tanpa dummy/localStorage. Data artikel, aktivitas, dan formulir kontak masih lokal.
- Saat backend tidak tersedia, login admin memakai fallback lokal untuk pengembangan saja. Ketika backend tersedia, login diverifikasi oleh sesi Laravel dan hash sandi dari environment; fallback lokal **tidak aman untuk produksi**.
- Pendaftaran publik dan input manual admin tersimpan di server setelah tabel SQL disiapkan dan backend berjalan; form kontak belum mengirim email.
- Cache browser menggunakan key `fc_trainings_v1`, `fc_articles_v1`, `fc_activities_v1`, dan `fc_admin_session_v1`. Pendaftaran tersimpan di MySQL; key pendaftaran lokal lama dibersihkan saat aplikasi dibuka. Menghapus data situs tidak menghapus data server.
- Verifikasi identitas perusahaan, kontak, foto, dan klaim sertifikasi sebelum dipublikasikan.

## Backend Laravel 12 (belum dijalankan)

- Backend Laravel 12 berada di `backend/` dan menyediakan API untuk katalog, pendaftaran, serta autentikasi admin. Backend belum dijalankan.
- API tulis memakai sesi admin Laravel dan CSRF. Atur `ADMIN_EMAIL` dan `ADMIN_PASSWORD_HASH` di `backend/.env`; buat hash dengan `php -r "echo password_hash('kata-sandi-anda', PASSWORD_BCRYPT), PHP_EOL;"`. Jangan memakai kata sandi demo pada server publik.
- Email status pendaftaran memakai SMTP Gmail dari `bocahterhormat628@gmail.com`. Isi `MAIL_PASSWORD` di `backend/.env` dengan App Password Gmail. Tanpa kredensial SMTP, status tetap tersimpan tetapi email gagal dikirim; admin dapat mengirim ulang setelah konfigurasi diperbaiki.
- Vite mem-proxy path `/api` ke `http://127.0.0.1:8000`; ubah `BACKEND_URL` bila alamat backend lokal berbeda.
- Dependensi Composer sudah dipasang. Instalasi awal scaffold membuat dan menjalankan migration SQLite bawaan secara otomatis; file migration dan database hasil scaffold sudah dibersihkan, dan hook migration otomatis pada konfigurasi Composer sudah dihapus.
- Buat database MySQL `fresh_consultant`, lalu jalankan SQL manual untuk tabel pelatihan, seed pelatihan (hanya satu kali pada tabel baru yang kosong), dan tabel pendaftaran. Skrip belum diterapkan otomatis. SQL pendaftaran tidak membuat data dummy.
- Jangan jalankan backend sampai ada instruksi pengguna. Jangan membuat atau menjalankan migration. Perubahan skema berikutnya harus disiapkan sebagai SQL manual di `database/manual-sql/` dan dicatat di `drift-log.md`.
- Ikuti aturan controller dua lapis di `AGENTS.md`.

Pedoman visual ada di [antislop.md](antislop.md), aturan kerja di [AGENTS.md](AGENTS.md), dan peta implementasi di [codebase-memory.md](codebase-memory.md).
