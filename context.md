# Konteks Pengembangan — Fresh Consultant React

Catatan hidup untuk pengembang berikutnya. Perbarui dokumen ini bersama setiap perubahan fitur. Panduan menjalankan aplikasi ada di [README.md](README.md), dan aturan visual ada di [antislop.md](antislop.md).

## Identitas dan runtime

- Aplikasi company profile dan portal K3 ini menggunakan React 18, Vite 7.3.8, React Router 6, Tailwind CSS, Framer Motion, dan Lucide React.
- Vite menyajikan SPA dari `index.html` dan `src/main.jsx`. Backend Laravel 12 berada di `backend/`, sudah diintegrasikan untuk katalog, autentikasi admin, dan pendaftaran, tetapi belum dijalankan.
- Konten awal pelatihan berada di `src/data/`; katalog memakai API MySQL saat tersedia dengan localStorage sebagai cadangan. Artikel dan aktivitas tetap lokal. Pendaftaran hanya memakai API MySQL dan tidak memiliki data contoh atau cache localStorage.
- Aset gambar runtime berada di `public/images/`.

## Rute

- Publik: `/`, `/tentang-kami`, `/pelatihan`, `/pelatihan/:slug`, `/pendaftaran`, `/artikel`, `/artikel/:slug`, `/aktivitas`, `/kontak`.
- Admin: `/admin/login`, `/admin`, `/admin/pendaftaran`, `/admin/pelatihan`, `/admin/artikel`, `/admin/aktivitas`.
- `src/App.jsx` mengatur provider dan routing; halaman publik memakai `components/Layout.jsx`.

## Struktur sumber

- `src/pages/` berisi halaman publik.
- `src/pages/admin/` berisi dashboard dan editor admin.
- `src/components/` dan `src/components/admin/` berisi komponen bersama.
- `src/context/DataContext.jsx` mengelola data katalog, pendaftaran API, dan CRUD lokal artikel/aktivitas.
- `src/context/AdminAuthContext.jsx` mengelola sesi demo browser.
- `src/context/ToastContext.jsx` mengelola notifikasi.
- `src/data/` berisi data awal perusahaan, pelatihan, artikel, dan aktivitas.
- `src/utils/validation.js` berisi validasi bersama.

## Batasan penting

- CRUD pelatihan disimpan di MySQL melalui API Laravel setelah tabel manual diterapkan; fallback localStorage digunakan ketika backend tidak tersedia. Pendaftaran publik dan input manual admin hanya disimpan melalui API MySQL, tanpa dummy maupun fallback localStorage. Artikel, aktivitas, dan formulir kontak masih lokal.
- Login admin memakai sesi Laravel, CSRF, serta hash sandi pada konfigurasi environment backend. Jika API tidak tersedia, ada fallback login lokal demo untuk pengembangan saja; fallback ini bukan keamanan produksi.
- Form kontak tidak memiliki backend email pada versi React ini.
- Aset desain/brand dan klaim akreditasi perlu diverifikasi sebelum publikasi.
- Tidak ada migrasi database. Jangan menambahkan migrasi.
- Backend tidak boleh dijalankan tanpa perintah pengguna. SQL skema pelatihan dan pendaftaran telah disiapkan di `database/manual-sql/` dan belum diterapkan; jangan membuat atau menjalankan migration.
- Controller backend mengikuti dua lapis: View memanggil controller utama, controller utama memanggil controller API yang mengembalikan array/JSON, lalu controller utama meneruskan respons itu ke View.

## Menambah atau mengubah fitur

- Jaga kontrak data dan key localStorage katalog pada `DataContext` tetap konsisten dengan halaman admin dan publik. Pendaftaran harus selalu memakai API MySQL dan tidak boleh disimpan di localStorage.
- Admin pelatihan membaca/menyimpan ke API Laravel saat tersedia, lalu katalog dan halaman detail publik memakai data yang sama. Fallback `fc_trainings_v1` dipakai saat API offline; daftar kosong tetap tersimpan setelah reload.
- Untuk rute baru, perbarui `src/App.jsx` dan navigasi terkait.
- Untuk perubahan UI, baca `antislop.md` dan gunakan token Tailwind yang didefinisikan dalam `tailwind.config.js` serta `src/index.css`.
- Catat fitur dan perubahan perilaku di bagian riwayat berikut.

## Riwayat

- Project dipulihkan ke aplikasi React/Vite dari folder sumber lama; file runtime yang bukan bagian dari aplikasi React telah dibersihkan.
- Konten artikel dan aktivitas tetap lokal; backend Laravel melayani katalog pelatihan, autentikasi admin, dan pendaftaran.
- Vite 7.3.8 tercatat di lockfile sebagai versi runtime pengembangan untuk script Vite.
- Laravel 12 di `backend/` terhubung ke katalog pelatihan, autentikasi admin, dan pendaftaran; server/backend tidak dijalankan.
- CRUD pelatihan admin diperkuat: array kosong dari localStorage dipertahankan setelah penghapusan terakhir, perubahan tersinkron antartab, dan slug halaman detail dibuat unik serta diperbarui bila judul kartu berubah.
- CRUD pelatihan kini terhubung ke Laravel 12: API publik membaca katalog, endpoint tulis dilindungi sesi admin dan CSRF, data disimpan ke MySQL, dan Vite mem-proxy `/api`. Endpoint belum dijalankan; SQL skema serta seed katalog menunggu penerapan manual.
- Pendaftaran publik dan input manual admin terhubung ke tabel MySQL `registrations`; seed pendaftaran dummy dan key localStorage lama dihapus. Perubahan status diterima/ditolak mengirim email ke pendaftar melalui SMTP Gmail dan menyediakan aksi kirim ulang jika pengiriman gagal. SQL belum diterapkan dan SMTP App Password belum dikonfigurasi.
- Email login admin dan pengirim SMTP diubah ke `bocahterhormat628@gmail.com`.
- Disiapkan SQL manual opsional untuk menambahkan tiga contoh pendaftaran yang terhubung ke tiga program katalog. Nilai pendaftar fiktif menggunakan `example.com`; skrip tidak dijalankan otomatis dan dapat dijalankan ulang tanpa menduplikasi ID yang sama.
