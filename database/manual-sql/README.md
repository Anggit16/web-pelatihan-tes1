# SQL Manual Database

Simpan skrip SQL perubahan skema yang telah diminta di folder ini. Sertakan komentar singkat tentang tujuan, prasyarat, dan cara rollback bila memungkinkan. Skrip hanya disiapkan untuk ditinjau; jangan menjalankannya otomatis. Jangan menambahkan file migration Laravel.

Untuk database katalog pelatihan baru, buat database `fresh_consultant`, jalankan `2026-12-08_create_trainings_table.sql`, lalu jalankan `2026-12-08_seed_current_trainings.sql` satu kali sebelum data admin diubah.

Untuk menyiapkan pendaftaran, jalankan `2026-12-09_create_registrations_table.sql` setelah tabel pelatihan dibuat. Opsional, jalankan `2026-12-10_seed_sample_registrations.sql` untuk menambahkan tiga contoh pendaftaran ke halaman admin. Skrip contoh ini memakai alamat `example.com`, tidak mengirim email, dan aman dijalankan ulang. Jalankan manual; skrip tidak diterapkan otomatis.
