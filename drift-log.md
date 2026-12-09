# Database Drift Log

Catat setiap perubahan atau penambahan tabel/kolom database di sini beserta tanggal, alasan, file SQL manual terkait, dan status penerapan.

## Riwayat

- 2026-12-08 — Menambahkan rancangan tabel `trainings` untuk katalog publik dan CRUD admin. SQL skema: `database/manual-sql/2026-12-08_create_trainings_table.sql`; data katalog awal: `database/manual-sql/2026-12-08_seed_current_trainings.sql`. Kolom baru: `id`, `slug`, `title`, `short_title`, `type`, `type_label`, `category`, `certification`, `method`, `location`, `date_range`, `duration`, `price`, `quota`, `image`, `summary`, `description`, `modules`, `requirements`, `facilities`, `training_methods`, `schedules`, `created_at`, `updated_at`. Status: disiapkan untuk ditinjau; belum diterapkan ke database.
- 2026-12-09 — Menambahkan rancangan tabel `registrations` untuk pendaftaran publik, input manual admin, status, dan pelacakan pengiriman email status. SQL: `database/manual-sql/2026-12-09_create_registrations_table.sql`. Kolom baru: `id`, `source`, `training_title`, `applicant_name`, `pic_position`, `company_name`, `email`, `phone`, `participants`, `method`, `city_location`, `preferred_date`, `notes`, `status`, `status_email_sent_at`, `created_at`, `updated_at`. Status: disiapkan untuk ditinjau; belum diterapkan ke database.
