# Aturan Pengembangan Proyek

Aturan ini berlaku untuk aplikasi React Fresh Consultant dan backend Laravel di repository ini. Instruksi pengguna yang lebih baru dan spesifik memiliki prioritas.

## Sebelum mulai

- Pada setiap tugas baru, cari dan baca `codebase-memory.md` terlebih dahulu. Jika tidak ada, periksa codebase dan jangan mengarang isi memory.
- Untuk perubahan UI, baca `antislop.md` sebelum mengubah komponen, CSS, layout, atau interaksi.
- Baca implementasi yang ada sebelum mengubahnya; ikuti struktur React, Vite, React Router, Tailwind, dan komponen yang telah digunakan. Backend Laravel berada di `backend/`.

## Aturan proyek

- Frontend menggunakan React 18 + Vite dan backend disiapkan dengan Laravel 12 di `backend/`. Jangan menjalankan server/backend kecuali pengguna memerintahkannya secara eksplisit.
- Data selain yang telah diintegrasikan ke API Laravel tetap menggunakan localStorage/sessionStorage; jangan mengklaim data tersebut sudah tersimpan di server.
- Jangan pernah membuat file migration atau menjalankan perintah migrasi database.
- Jika fitur membutuhkan tabel atau kolom database baru, buat SQL manual yang dapat ditinjau di `database/manual-sql/`; jangan menerapkannya otomatis ke database.
- Catat setiap perubahan/penambahan tabel atau kolom database di `drift-log.md`, termasuk tanggal, objek, alasan, dan nama file SQL terkait.
- Arsitektur controller backend wajib dua lapis: View memanggil controller utama; controller utama memanggil controller API; controller API mengembalikan response array/JSON; controller utama meneruskan hasil API ke View. Jangan membuat View memanggil controller API secara langsung.
- Setiap perubahan atau penambahan fitur harus dicatat pada `context.md` di root agar dokumentasi tetap sesuai dengan implementasi.
- Jangan push ke GitHub, membuat repository, atau melakukan tindakan remote sebelum pengguna memerintahkannya secara eksplisit.
- Jangan menambahkan dependensi atau mengubah arsitektur di luar kebutuhan tugas.

## Frontend

- Pertahankan palet, tipografi, dan aturan layout pada `antislop.md`.
- Gunakan komponen dan utilitas yang sudah ada; jaga tampilan responsif dan aksesibel.
- Jangan menambahkan konten placeholder, klaim perusahaan yang tidak terverifikasi, atau kontrol UI yang tidak berfungsi.

## Backend Laravel

- Kode backend berada di `backend/` dan menggunakan Laravel 12.
- Persiapan/install dependensi tidak berarti backend boleh dijalankan. Jangan menjalankan `artisan serve`, server PHP, worker, atau endpoint backend tanpa perintah pengguna.
- Ikuti arsitektur dua lapis controller yang ditentukan di atas untuk route berbasis View; API tetap mengembalikan array/JSON kepada controller utama.
- Semua perubahan skema dibuat sebagai SQL manual di `database/manual-sql/` dan dicatat di `drift-log.md`; jangan membuat atau menjalankan migration.
