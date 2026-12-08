# Konteks Pengembangan — Fresh Consultant React

Catatan hidup untuk pengembang berikutnya. Perbarui dokumen ini bersama setiap perubahan fitur. Panduan menjalankan aplikasi ada di [README.md](README.md), dan aturan visual ada di [antislop.md](antislop.md).

## Identitas dan runtime

- Aplikasi company profile dan portal K3 ini menggunakan React 18, Vite 7.3.8, React Router 6, Tailwind CSS, Framer Motion, dan Lucide React.
- Vite menyajikan SPA dari `index.html` dan `src/main.jsx`. Tidak ada backend server di project ini.
- Konten awal berada di `src/data/`. `DataContext` menyimpan pelatihan, artikel, aktivitas, dan pendaftaran di `localStorage`.
- Aset gambar runtime berada di `public/images/`.

## Rute

- Publik: `/`, `/tentang-kami`, `/pelatihan`, `/pelatihan/:slug`, `/pendaftaran`, `/artikel`, `/artikel/:slug`, `/aktivitas`, `/kontak`.
- Admin demo: `/admin/login`, `/admin`, `/admin/pendaftaran`, `/admin/pelatihan`, `/admin/artikel`, `/admin/aktivitas`.
- `src/App.jsx` mengatur provider dan routing; halaman publik memakai `components/Layout.jsx`.

## Struktur sumber

- `src/pages/` berisi halaman publik.
- `src/pages/admin/` berisi dashboard dan editor admin.
- `src/components/` dan `src/components/admin/` berisi komponen bersama.
- `src/context/DataContext.jsx` mengelola data dan CRUD lokal.
- `src/context/AdminAuthContext.jsx` mengelola sesi demo browser.
- `src/context/ToastContext.jsx` mengelola notifikasi.
- `src/data/` berisi data awal perusahaan, pelatihan, artikel, dan aktivitas.
- `src/utils/validation.js` berisi validasi bersama.

## Batasan penting

- CRUD admin dan kiriman formulir hanya mengubah state/localStorage browser ini; data tidak disimpan ke server dan tidak dibagikan ke perangkat lain.
- Autentikasi admin pada `AdminAuthContext` hanya simulasi sisi klien: akun demo `admin@freshconsultant.co.id` / `FreshK3#2026`, serta fallback untuk alamat `@freshconsultant.co.id` dengan sandi minimal enam karakter. Kredensial/aturan berada di source code dan bukan keamanan produksi.
- Form kontak tidak memiliki backend email pada versi React ini.
- Aset desain/brand dan klaim akreditasi perlu diverifikasi sebelum publikasi.
- Tidak ada migrasi database. Jangan menambahkan migrasi.

## Menambah atau mengubah fitur

- Jaga kontrak data dan key localStorage pada `DataContext` tetap konsisten dengan halaman admin dan publik.
- Untuk rute baru, perbarui `src/App.jsx` dan navigasi terkait.
- Untuk perubahan UI, baca `antislop.md` dan gunakan token Tailwind yang didefinisikan dalam `tailwind.config.js` serta `src/index.css`.
- Catat fitur dan perubahan perilaku di bagian riwayat berikut.

## Riwayat

- Project dipulihkan ke aplikasi React/Vite dari folder sumber lama; file runtime yang bukan bagian dari aplikasi React telah dibersihkan.
- Sumber data awal tetap lokal; tidak ada backend atau database server yang ditambahkan.
- Vite 7.3.8 tercatat di lockfile sebagai versi runtime pengembangan untuk script Vite.
