# Aturan Pengembangan Proyek

Aturan ini berlaku untuk aplikasi React Fresh Consultant di repository ini. Instruksi pengguna yang lebih baru dan spesifik memiliki prioritas.

## Sebelum mulai

- Pada setiap tugas baru, cari dan baca `codebase-memory.md` terlebih dahulu. Jika tidak ada, periksa codebase dan jangan mengarang isi memory.
- Untuk perubahan UI, baca `antislop.md` sebelum mengubah komponen, CSS, layout, atau interaksi.
- Baca implementasi yang ada sebelum mengubahnya; ikuti struktur React, Vite, React Router, Tailwind, dan komponen yang telah digunakan.

## Aturan proyek

- Project ini menggunakan React 18 + Vite untuk Fresh Consultant. Pertahankan stack ini kecuali pengguna meminta perubahan secara eksplisit.
- Data project saat ini disimpan di browser melalui localStorage/sessionStorage; jangan mendokumentasikan backend atau persistensi server yang belum tersedia.
- Jangan membuat migrasi database atau skrip migrasi.
- Setiap perubahan atau penambahan fitur harus dicatat pada `context.md` di root agar dokumentasi tetap sesuai dengan implementasi.
- Jangan push ke GitHub, membuat repository, atau melakukan tindakan remote sebelum pengguna memerintahkannya secara eksplisit.
- Jangan menambahkan dependensi atau mengubah arsitektur di luar kebutuhan tugas.

## Frontend

- Pertahankan palet, tipografi, dan aturan layout pada `antislop.md`.
- Gunakan komponen dan utilitas yang sudah ada; jaga tampilan responsif dan aksesibel.
- Jangan menambahkan konten placeholder, klaim perusahaan yang tidak terverifikasi, atau kontrol UI yang tidak berfungsi.
